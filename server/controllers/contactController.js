const ContactMessage = require('../models/ContactMessage');
const { contactMessageSchema, contactStatusSchema } = require('../validators/contactValidator');
const emailService = require('../services/emailService');
const { logAudit } = require('../services/auditService');

/**
 * @desc Public: Submit a contact message (Saved in MongoDB)
 * @route POST /api/v1/contact
 */
exports.submitContactMessage = async (req, res, next) => {
  try {
    const validatedData = contactMessageSchema.parse(req.body);

    const contactDoc = await ContactMessage.create({
      name: validatedData.name,
      email: validatedData.email,
      subject: validatedData.subject,
      message: validatedData.message,
      ip: req.ip || req.connection?.remoteAddress || '',
      userAgent: req.get('user-agent') || '',
      status: 'unread',
    });

    // Notify admin if email delivery is explicitly enabled
    if (emailService.isEmailEnabled()) {
      emailService.notifyAdminOnContactMessage(contactDoc).catch((err) => {
        console.error('[Contact Notify Error]', err.message);
      });
    }

    res.status(201).json({
      success: true,
      message: 'Your inquiry has been received and saved by our editorial desk.',
      id: contactDoc._id,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get all contact messages
 * @route GET /api/v1/admin/contact-messages
 */
exports.getContactMessages = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, status, search } = req.query;
    const query = {};

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const [messages, total, unreadCount] = await Promise.all([
      ContactMessage.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
      ContactMessage.countDocuments(query),
      ContactMessage.countDocuments({ status: 'unread' }),
    ]);

    res.status(200).json({
      success: true,
      messages,
      total,
      unreadCount,
      totalPages: Math.ceil(total / Number(limit)),
      currentPage: Number(page),
      adminContactEmail: emailService.getAdminEmail(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Get single contact message by ID
 * @route GET /api/v1/admin/contact-messages/:id
 */
exports.getContactMessageById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const message = await ContactMessage.findById(id);

    if (!message) {
      return res.status(404).json({ success: false, message: 'Contact message not found' });
    }

    // Automatically mark unread message as read when opened by editor
    if (message.status === 'unread') {
      message.status = 'read';
      await message.save();
    }

    res.status(200).json({
      success: true,
      message,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Update status / add notes
 * @route PUT /api/v1/admin/contact-messages/:id
 */
exports.updateContactMessageStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const validatedData = contactStatusSchema.parse(req.body);

    const updated = await ContactMessage.findByIdAndUpdate(
      id,
      {
        status: validatedData.status,
        ...(validatedData.adminNotes !== undefined && { adminNotes: validatedData.adminNotes }),
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Contact message not found' });
    }

    await logAudit({
      user: req.user,
      action: 'CONTACT_MESSAGE_UPDATED',
      resource: 'ContactMessage',
      resourceId: updated._id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Status updated successfully',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc Admin: Delete contact message
 * @route DELETE /api/v1/admin/contact-messages/:id
 */
exports.deleteContactMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await ContactMessage.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Contact message not found' });
    }

    await logAudit({
      user: req.user,
      action: 'CONTACT_MESSAGE_DELETED',
      resource: 'ContactMessage',
      resourceId: id,
      req,
    });

    res.status(200).json({
      success: true,
      message: 'Contact message deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

