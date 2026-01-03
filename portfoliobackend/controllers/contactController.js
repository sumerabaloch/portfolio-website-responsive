const Contact = require('../models/Contact');

// PUBLIC – Contact form
exports.submitContact = async (req, res, next) => {
  try {
    const contact = await Contact.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Message saved successfully',
      data: contact
    });
  } catch (error) {
    next(error);
  }
};

// ADMIN – get all messages
exports.getAllContacts = async (req, res, next) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (error) {
    next(error);
  }
};

// ADMIN – mark as read
exports.markAsRead = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true, status: 'read' },
      { new: true }
    );
    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

// ADMIN – delete
exports.deleteContact = async (req, res, next) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Contact deleted' });
  } catch (error) {
    next(error);
  }
};