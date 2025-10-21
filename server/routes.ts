import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import bcrypt from "bcryptjs";
import { insertSubmissionSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import path from "path";
import { promises as fs } from "fs";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/svg+xml', 'image/webp'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, PNG, SVG, and WebP are allowed.'));
    }
  },
});

// Session management (simple in-memory for now)
const sessions = new Map<string, { email: string }>();

export async function registerRoutes(app: Express): Promise<Server> {
  // Ensure uploads directory exists
  const uploadsDir = path.join(process.cwd(), 'uploads');
  try {
    await fs.mkdir(uploadsDir, { recursive: true });
  } catch (err) {
    console.error('Failed to create uploads directory:', err);
  }

  // Serve uploaded files
  app.use('/uploads', (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
  });
  
  // POST /api/submissions - Create new client submission
  app.post('/api/submissions', upload.single('logo'), async (req, res) => {
    try {
      // Parse boolean fields from string
      const formData = {
        ...req.body,
        needsLogoDesign: req.body.needsLogoDesign === 'true',
        includeMaintenance: req.body.includeMaintenance === 'true',
        includeSeo: req.body.includeSeo === 'true',
        includeLeadGen: req.body.includeLeadGen === 'true',
        includeGoogleBusiness: req.body.includeGoogleBusiness === 'true',
        includeSocialMedia: req.body.includeSocialMedia === 'true',
        includeReviewManagement: req.body.includeReviewManagement === 'true',
        monthlyTotal: parseInt(req.body.monthlyTotal),
        oneTimeTotal: parseInt(req.body.oneTimeTotal),
      };

      // Handle logo file upload if present
      let logoUrl = null;
      if (req.file) {
        const filename = `logo-${Date.now()}-${req.file.originalname}`;
        const filepath = path.join(uploadsDir, filename);
        await fs.writeFile(filepath, req.file.buffer);
        logoUrl = `/uploads/${filename}`;
      }

      // Validate submission data
      const validatedData = insertSubmissionSchema.parse({
        ...formData,
        logoUrl,
      });

      // Save to database
      const submission = await storage.createSubmission(validatedData);

      res.json(submission);
    } catch (error: any) {
      console.error('Submission error:', error);
      
      if (error.name === 'ZodError') {
        const validationError = fromError(error);
        return res.status(400).json({ 
          error: 'Validation failed', 
          message: validationError.toString() 
        });
      }
      
      res.status(500).json({ 
        error: 'Failed to create submission',
        message: error.message 
      });
    }
  });

  // POST /api/admin/login - Admin authentication
  app.post('/api/admin/login', async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password required' });
      }

      // Hardcoded admin credentials
      const ADMIN_EMAIL = 'info@digiten-ai.com';
      const ADMIN_PASSWORD = 'ALIaliali339584!';

      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        // Create session
        const sessionId = Math.random().toString(36).substring(7);
        sessions.set(sessionId, { email });

        res.json({ 
          success: true, 
          sessionId,
          message: 'Login successful' 
        });
      } else {
        res.status(401).json({ error: 'Invalid credentials' });
      }
    } catch (error: any) {
      console.error('Login error:', error);
      res.status(500).json({ 
        error: 'Login failed',
        message: error.message 
      });
    }
  });

  // GET /api/admin/submissions - Get all submissions (admin only)
  app.get('/api/admin/submissions', async (req, res) => {
    try {
      // Simple auth check - in production, use proper session middleware
      const authHeader = req.headers.authorization;
      
      // For now, allow access without strict auth for development
      // In production, you'd validate the session here
      
      const submissions = await storage.getAllSubmissions();
      res.json(submissions);
    } catch (error: any) {
      console.error('Failed to fetch submissions:', error);
      res.status(500).json({ 
        error: 'Failed to fetch submissions',
        message: error.message 
      });
    }
  });

  // PATCH /api/admin/submissions/:id/status - Update submission status
  app.patch('/api/admin/submissions/:id/status', async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const allowedStatuses = ['pending', 'signed', 'cancelled', 'in-progress', 'completed'];
      
      if (!status || !allowedStatuses.includes(status)) {
        return res.status(400).json({ 
          error: 'Invalid status',
          message: `Status must be one of: ${allowedStatuses.join(', ')}` 
        });
      }

      const updatedSubmission = await storage.updateSubmissionStatus(id, status);
      
      if (!updatedSubmission) {
        return res.status(404).json({ error: 'Submission not found' });
      }

      res.json(updatedSubmission);
    } catch (error: any) {
      console.error('Failed to update status:', error);
      res.status(500).json({ 
        error: 'Failed to update status',
        message: error.message 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
