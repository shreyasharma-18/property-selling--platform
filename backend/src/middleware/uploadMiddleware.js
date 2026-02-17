const multer = require('multer');
const AppError = require('../utils/AppError');

const multerStorage = multer.memoryStorage();

const multerFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image')) {
    cb(null, true);
  } else {
    cb(new AppError('Not an image! Please upload only images.', 400), false);
  }
};

const upload = multer({
  storage: multerStorage,
  fileFilter: multerFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

exports.uploadSingleImage = upload.single('image');
exports.uploadMultipleImages = upload.array('images', 10);

exports.processImages = (req, res, next) => {
  if (!req.files && !req.file) return next();
  
  // In production, upload to cloudinary here
  // For development, we'll just pass the buffer
  next();
};