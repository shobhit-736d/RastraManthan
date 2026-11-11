const crypto = require('crypto');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { subscribeSchema } = require('../validators/newsletterValidator');
const emailService = require('../services/emailService');

/**
 * @desc Public: Subscribe to newsletter
 * @route POST /api/v1/newsletter/subscribe
 */
exports.subscribe = async (req, res, next) => {
  try {
    const validatedData = subscribeSchema.parse(req.body);

    const existing = await NewsletterSubscriber.findOne({ email: validatedData.email });
    if (existing) {
      if (existing.isActive) {
        return res.status(200).json({
          success: true,
          message: 'You are already subscribed to RastraManthan briefings.',
        });
      } else {
        // Re-activate
        existing.isActive = true;
        existing.unsubscribedAt = null;
        await existing.save();

        emailService.sendNewsletterWelcome(existing.email, existing.unsubscribeToken, existing.languagePreference);

        return res.status(200).json({
          success: true,
          message: 'Your subscription has been successfully re-activated.',
        });
      }
    }

    const unsubscribeToken = crypto.randomBytes(32).toString('hex');

    const subscriber = await NewsletterSubscriber.create({
      email: validatedData.email,
      languagePreference: validatedData.languagePreference || 'both',
      unsubscribeToken,
      isActive: true,
    });

    emailService.sendNewsletterWelcome(subscriber.email, subscriber.unsubscribeToken, subscriber.languagePreference);

    const confirmationMsg = emailService.isEmailEnabled()
      ? 'Thank you for subscribing to RastraManthan! Please check your email for confirmation.'
      : 'Thank you for subscribing to RastraManthan! Your subscription has been recorded.';

    res.status(201).json({
      success: true,
      message: confirmationMsg,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Public: Unsubscribe from newsletter
 * @route POST /api/v1/newsletter/unsubscribe
 */
exports.unsubscribe = async (req, res, next) => {
  try {
    const { token, email } = req.body;

    const query = token ? { unsubscribeToken: token } : { email };
    const subscriber = await NewsletterSubscriber.findOne(query);

    if (!subscriber) {
      return res.status(404).json({ success: false, message: 'Subscriber record not found.' });
    }

    subscriber.isActive = false;
    subscriber.unsubscribedAt = new Date();
    await subscriber.save();

    res.status(200).json({
      success: true,
      message: 'You have been successfully unsubscribed from RastraManthan briefings.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all subscribers
 * @route GET /api/v1/admin/newsletter
 */
exports.getSubscribers = async (req, res, next) => {
  try {
    const { page = 1, limit = 50, status } = req.query;
    const query = {};

    if (status === 'active') query.isActive = true;
    if (status === 'unsubscribed') query.isActive = false;

    const skip = (Number(page) - 1) * Number(limit);

    const [subscribers, total, activeCount] = await Promise.all([
      NewsletterSubscriber.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
      NewsletterSubscriber.countDocuments(query),
      NewsletterSubscriber.countDocuments({ isActive: true }),
    ]);

    res.status(200).json({
      success: true,
      subscribers,
      total,
      activeCount,
      totalPages: Math.ceil(total / Number(limit)),
    });
  } catch (error) {
    next(error);
  }
};

