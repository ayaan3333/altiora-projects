const { z } = require('zod');

// Allowed project statuses
const StatusEnum = z.enum(['Planned', 'Ongoing', 'Completed']);

/**
 * Schema for creating a new project.
 * Used on POST /api/projects
 */
const createProjectSchema = z.object({
  name: z.string().min(2, 'Project name must be at least 2 characters').max(200),
  client: z.string().min(2, 'Client name is required').max(200),
  location: z.string().min(2, 'Location is required').max(200),
  sector: z.string().min(2, 'Sector is required').max(100),
  description: z.string().min(10, 'Description must be at least 10 characters').max(5000),
  status: StatusEnum,
});

/**
 * Schema for updating an existing project.
 * All fields are optional — only provided fields are validated.
 */
const updateProjectSchema = z.object({
  name: z.string().min(2).max(200).optional(),
  client: z.string().min(2).max(200).optional(),
  location: z.string().min(2).max(200).optional(),
  sector: z.string().min(2).max(100).optional(),
  description: z.string().min(10).max(5000).optional(),
  status: StatusEnum.optional(),
});

module.exports = { createProjectSchema, updateProjectSchema };
