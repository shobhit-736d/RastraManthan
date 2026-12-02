const nodemailer = require('nodemailer');

/**
 * Base Abstract Email Provider Interface
 */
class BaseEmailProvider {
  async send({ from, to, subject, text, html }) {
    throw new Error('send() must be implemented by provider');
  }
}

/**
 * Disabled Email Provider:
 * Active when EMAIL_ENABLED=false or unconfigured.
 * Does NOT pretend an email has been sent.
 * Accurately records skipped delivery and returns explicit status.
 */
class DisabledEmailProvider extends BaseEmailProvider {
  constructor() {
    super();
    this.name = 'disabled';
  }

  async send({ to, subject }) {
    console.log(
      `[EmailService] Email delivery disabled (EMAIL_ENABLED=false). Skipped delivery to <${to}> for subject: "${subject}".`
    );
    return {
      sent: false,
      provider: 'disabled',
      reason: 'EMAIL_DISABLED',
      recordedAt: new Date().toISOString(),
    };
  }
}

/**
 * Standard SMTP Provider (Optional)
 */
class SmtpEmailProvider extends BaseEmailProvider {
  constructor() {
    super();
    this.name = 'smtp';
    this.transporter = null;
    this.init();
  }

  init() {
    try {
      this.transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: Number(process.env.EMAIL_PORT) === 465,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASSWORD,
        },
      });
      console.log('[EmailService] SMTP transporter initialized.');
    } catch (err) {
      console.error('[EmailService] Failed to initialize SMTP transporter:', err.message);
      this.transporter = null;
    }
  }

  async send({ from, to, subject, text, html }) {
    if (!this.transporter) {
      return {
        sent: false,
        provider: 'smtp',
        reason: 'TRANSPORTER_UNAVAILABLE',
      };
    }
    const info = await this.transporter.sendMail({ from, to, subject, text, html });
    console.log(`[EmailService] SMTP sent email to ${to}: ${info.messageId}`);
    return {
      sent: true,
      provider: 'smtp',
      messageId: info.messageId,
    };
  }
}

/**
 * Resend API Provider Adapter (Pluggable for future integration)
 */
class ResendEmailProvider extends BaseEmailProvider {
  constructor(apiKey) {
    super();
    this.name = 'resend';
    this.apiKey = apiKey;
    console.log('[EmailService] Resend provider configured.');
  }

  async send({ from, to, subject, text, html }) {
    // Modular adapter ready for Resend HTTP API
    console.log(`[EmailService] Resend dispatch requested for ${to}`);
    return {
      sent: false,
      provider: 'resend',
      reason: 'RESEND_INTEGRATION_READY',
    };
  }
}

/**
 * Gmail API Provider Adapter (Pluggable for future integration)
 */
class GmailApiEmailProvider extends BaseEmailProvider {
  constructor() {
    super();
    this.name = 'gmail_api';
    console.log('[EmailService] Gmail API provider configured.');
  }

  async send({ from, to, subject, text, html }) {
    // Modular adapter ready for Google Workspace / Gmail API
    console.log(`[EmailService] Gmail API dispatch requested for ${to}`);
    return {
      sent: false,
      provider: 'gmail_api',
      reason: 'GMAIL_API_INTEGRATION_READY',
    };
  }
}

/**
 * Modular Email Service
 */
class EmailService {
  constructor() {
    this.provider = null;
    this.reloadProvider();
  }

  /**
   * Evaluates environment and selects active provider
   */
  reloadProvider() {
    const isEnabled = this.isEmailEnabled();

    if (!isEnabled) {
      this.provider = new DisabledEmailProvider();
      return;
    }

    // Future-ready provider selection
    if (process.env.RESEND_API_KEY) {
      this.provider = new ResendEmailProvider(process.env.RESEND_API_KEY);
    } else if (process.env.GMAIL_API_ENABLED === 'true') {
      this.provider = new GmailApiEmailProvider();
    } else if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
      this.provider = new SmtpEmailProvider();
    } else {
      // Email enabled in flag but no provider configured
      console.warn(
        '[EmailService Warning] EMAIL_ENABLED is true, but no provider (Resend, Gmail API, or SMTP) was configured. Using disabled provider.'
      );
      this.provider = new DisabledEmailProvider();
    }
  }

  /**
   * Helper to check whether real email delivery is activated
   */
  isEmailEnabled() {
    return process.env.EMAIL_ENABLED === 'true' || process.env.EMAIL_ENABLED === '1';
  }

  /**
   * Get configured admin contact email
   */
  getAdminEmail() {
    return process.env.ADMIN_EMAIL || process.env.CONTACT_EMAIL || 'shobhit.yadav.dev@gmail.com';
  }

  /**
   * Get configured public contact email
   */
  getContactEmail() {
    return process.env.CONTACT_EMAIL || process.env.ADMIN_EMAIL || 'shobhit.yadav.dev@gmail.com';
  }

  /**
   * Send mail safely - never throws, never crashes
   */
  async sendMail({ to, subject, html, text }) {
    const from =
      process.env.EMAIL_FROM ||
      `"राष्ट्र मंथन (RastraManthan)" <${this.getContactEmail()}>`;

    try {
      if (!this.provider) {
        this.reloadProvider();
      }
      return await this.provider.send({ from, to, subject, html, text });
    } catch (err) {
      console.error(`[EmailService Error] Failed to process email to ${to}: ${err.message}`);
      return {
        sent: false,
        error: err.message,
      };
    }
  }

  /**
   * Welcome email for newsletter
   */
  async sendNewsletterWelcome(email, unsubscribeToken, language = 'both') {
    if (!this.isEmailEnabled()) {
      return this.sendMail({
        to: email,
        subject: 'Newsletter Subscription (Skipped - Email Disabled)',
      });
    }

    const siteUrl = String(
      process.env.CLIENT_URL ||
        (process.env.NODE_ENV === 'production'
          ? 'https://rastramanthan.onrender.com'
          : 'http://localhost:5173')
    )
      .trim()
      .replace(/\/+$/, '');
    const unsubUrl = `${siteUrl}/newsletter/unsubscribe?token=${unsubscribeToken}`;
    const subject =
      language === 'hi'
        ? 'राष्ट्र मंथन न्यूज़लेटर में आपका स्वागत है'
        : 'Welcome to RastraManthan News Briefing';

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #E6E4DF; background: #FAF9F6;">
        <div style="background-color: #B82025; color: #FFFFFF; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">राष्ट्र मंथन | RastraManthan</h1>
          <p style="margin: 5px 0 0; font-size: 14px; opacity: 0.9;">देश की बात, निष्पक्ष अंदाज़।</p>
        </div>
        <div style="padding: 24px; color: #171717; line-height: 1.6;">
          <h2 style="color: #B82025;">सदस्यता की पुष्टि / Subscription Confirmed</h2>
          <p>नमस्ते / Hello,</p>
          <p>राष्ट्र मंथन न्यूज़लेटर की सदस्यता लेने के लिए धन्यवाद। अब आपको भारत और विश्व के महत्वपूर्ण समाचार, संपादकीय विश्लेषण और जमीनी रिपोर्ट्स सीधे आपके इनबॉक्स में प्राप्त होंगी।</p>
          <p>Thank you for subscribing to RastraManthan. You will now receive critical national updates, investigative reporting, and editorial analyses directly in your inbox.</p>
        </div>
        <div style="border-top: 1px solid #E6E4DF; padding: 16px; font-size: 12px; color: #62666D; text-align: center;">
          <p>© ${new Date().getFullYear()} राष्ट्र मंथन (RastraManthan) Media Network. सर्वाधिकार सुरक्षित।</p>
          <p><a href="${unsubUrl}" style="color: #B82025; text-decoration: underline;">सदस्यता रद्द करें / Unsubscribe</a></p>
        </div>
      </div>
    `;

    return this.sendMail({ to: email, subject, html });
  }

  /**
   * Alert admin when a contact form submission is saved in MongoDB
   */
  async notifyAdminOnContactMessage(contactDoc) {
    if (!this.isEmailEnabled()) {
      return { sent: false, reason: 'EMAIL_DISABLED' };
    }

    const adminEmail = this.getAdminEmail();
    const subject = `[Contact Inquiry] ${contactDoc.subject} - from ${contactDoc.name}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; padding: 20px;">
        <h2 style="color: #B82025;">New Contact Message Received</h2>
        <p><strong>Name:</strong> ${contactDoc.name}</p>
        <p><strong>Email:</strong> ${contactDoc.email}</p>
        <p><strong>Subject:</strong> ${contactDoc.subject}</p>
        <p><strong>Time:</strong> ${new Date(contactDoc.createdAt).toLocaleString('en-IN')}</p>
        <hr style="border: 1px solid #E6E4DF;" />
        <p><strong>Message:</strong></p>
        <div style="white-space: pre-wrap; background: #FAF9F6; padding: 15px; border-left: 4px solid #B82025;">${contactDoc.message}</div>
      </div>
    `;

    return this.sendMail({ to: adminEmail, subject, html });
  }
}

module.exports = new EmailService();
