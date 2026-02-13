import * as fs from 'fs';
import { diskStorage } from 'multer';
import * as path from 'path';
import { extname } from 'path';

const BASE_UPLOAD_PATH = process.env.UPLOAD_PATH || 'D:/NEURONLink/PatientDocuments';

export const multerConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      const now = new Date();
      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');

      const uploadPath = path.join(BASE_UPLOAD_PATH, String(year), `${month}${day}`);

      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
      const patientId = req.body.Patient_ID || 'unknown';
      const now = new Date();
      const timestamp = now.getTime();
      const randomSuffix = Math.round(Math.random() * 1e6)
        .toString()
        .padStart(6, '0');
      const ext = extname(file.originalname);
      const baseName = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9]/g, '_')
        .slice(0, 30);

      const fileName = `Patient${patientId}_${timestamp}_${randomSuffix}_${baseName}${ext}`;

      cb(null, fileName);
    },
  }),

  fileFilter: (req, file, cb) => {
    const allowedMimes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedodocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('File type not allowed'), false);
    }
  },

  limits: {
    fileSize: 50 * 1024 * 1024,
  },
};

export const getRelativePath = (absolutePath: string): string => {
  return absolutePath.replace(BASE_UPLOAD_PATH, '').replace(/\\/g, '/');
};

export const getAbsolutePath = (relativePath: string): string => {
  return path.join(BASE_UPLOAD_PATH, relativePath);
};
