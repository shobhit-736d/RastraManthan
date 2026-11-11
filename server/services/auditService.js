const AuditLog = require('../models/AuditLog');

const logAudit = async ({ user, action, resource, resourceId, details, req }) => {
  try {
    const ipAddress = req?.ip || req?.headers?.['x-forwarded-for'] || req?.socket?.remoteAddress || '';
    const userAgent = req?.headers?.['user-agent'] || '';

    await AuditLog.create({
      user: user?._id || user,
      action,
      resource,
      resourceId: String(resourceId || ''),
      details: details || {},
      ipAddress,
      userAgent,
    });
  } catch (error) {
    console.error('[Audit Log Error] Failed to create audit entry:', error.message);
  }
};

module.exports = {
  logAudit,
};

