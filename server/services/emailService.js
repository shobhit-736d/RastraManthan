const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = null;
    this.init();
  }

  init() {
    if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASSWORD) {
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
    } else {
      console.log('[EmailService] SMTP credentials not provided. Emails will be logged to stdout in development mode.');
    }
  }

  async sendMail({ to, subject, html, text }) {
    const from = process.env.EMAIL_FROM || '"राष्ट्र मंथन (RastraManthan)" <contact@rastramanthan.com>';
    if (this.transporter) {
      try {
        const info = await this.transporter.sendMail({
          from,
          to,
          subject,
          text,
          html,
        });
        console.log(`[EmailService] Email sent to ${to}: ${info.messageId}`);
        return info;
      } catch (err) {
        console.error(`[EmailService Error] Failed to send email to ${to}: ${err.message}`);
      }
    } else {
      console.log(`[Email Mock Sent] TO: ${to} | SUBJECT: ${subject}`);
      return { mock: true, to, subject };
    }
  }

  async sendNewsletterWelcome(email, unsubscribeToken, language = 'both') {
    const siteUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const unsubUrl = `${siteUrl}/newsletter/unsubscribe?token=${unsubscribeToken}`;
    const subject = language === 'hi' 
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
}

module.exports = new EmailService();

