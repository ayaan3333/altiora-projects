const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const contactController = {
  getAll: async (req, res) => {
    try {
      const contacts = await prisma.contact.findMany({
        orderBy: { createdAt: 'desc' },
      });
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch contacts', details: error.message });
    }
  },

  create: async (req, res) => {
    try {
      // req.validated contains the Zod-sanitized and trimmed body
      const { name, email, phone, subject, message } = req.validated;

      const newContact = await prisma.contact.create({
        data: { name, email, phone: phone || null, subject: subject || null, message },
      });

      res.status(201).json({ message: 'Message sent successfully!', contact: newContact });
    } catch (error) {
      res.status(500).json({ error: 'Failed to send message', details: error.message });
    }
  },
};

module.exports = contactController;
