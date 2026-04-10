const prisma = require('../config/db');
const { admin } = require('../config/firebase');

// Utility to upload a single file to Firebase Storage
const uploadImageToFirebase = async (file) => {
  const bucket = admin.storage().bucket();
  const filename = `projects/${Date.now()}_${file.originalname.replace(/[^a-zA-Z0-9.]/g, '')}`;
  const fileRef = bucket.file(filename);

  return new Promise((resolve, reject) => {
    const stream = fileRef.createWriteStream({
      metadata: { contentType: file.mimetype },
    });

    stream.on('error', (err) => reject(err));
    stream.on('finish', () => {
      const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${bucket.name}/o/${encodeURIComponent(filename)}?alt=media`;
      resolve(publicUrl);
    });

    stream.end(file.buffer);
  });
};

const projectController = {
  // ── Public ────────────────────────────────────────────────────────────────

  getAll: async (req, res) => {
    try {
      const projects = await prisma.project.findMany({
        orderBy: { createdAt: 'desc' },
      });
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch projects', details: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const project = await prisma.project.findUnique({ where: { id } });
      if (!project) return res.status(404).json({ error: 'Project not found' });
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch project', details: error.message });
    }
  },

  // ── Admin-only ────────────────────────────────────────────────────────────

  create: async (req, res) => {
    try {
      const { name, client, location, sector, description, status } = req.validated;
      let images = [];

      if (req.files && req.files.length > 0) {
        const uploadPromises = req.files.map((file) => uploadImageToFirebase(file));
        images = await Promise.all(uploadPromises);
      }

      const project = await prisma.project.create({
        data: { name, client, location, sector, description, status, images },
      });
      res.status(201).json(project);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create project', details: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = { ...req.validated };

      if (req.files && req.files.length > 0) {
        const existing = await prisma.project.findUnique({ where: { id } });
        if (existing) {
          const uploadPromises = req.files.map((file) => uploadImageToFirebase(file));
          const newImageUrls = await Promise.all(uploadPromises);
          updateData.images = [...existing.images, ...newImageUrls];
        }
      }

      const project = await prisma.project.update({
        where: { id },
        data: updateData,
      });
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update project', details: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      const { id } = req.params;
      await prisma.project.delete({ where: { id } });
      res.json({ message: 'Project deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete project', details: error.message });
    }
  },
};

module.exports = projectController;
