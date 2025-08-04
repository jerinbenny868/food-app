// import express from 'express'
// import { addFood } from '../controllers/foodController.js'
// import multer from 'multer'


// const foodRouter = express.Router();

// //image storage engine
// const storage = multer.diskStorage({
//     destination: "uploads",
//     filename: (req, file, cb) => {
//         return cb(null, `${Date.now()}${file.originalname}`)
//     }
// })

// const upload = multer({ storage: storage })

// foodRouter.post('/add', upload.single("image"), addFood);


// export default foodRouter;



import express from 'express';
import multer from 'multer';
import { addFood } from '../controllers/foodController.js';
import path from 'path';
import fs from 'fs';

// Get the current directory path using import.meta.url
const __dirname = path.dirname(new URL(import.meta.url).pathname);

// Ensure 'uploads' folder exists, otherwise create it
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir);
}

// Multer storage engine
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadsDir);  // Ensure it's saving in the 'uploads' directory
    },
    filename: (req, file, cb) => {
        // Generate a unique filename to avoid conflicts
        cb(null, `${Date.now()}_${file.originalname}`);
    }
});

// File filter to allow only images (JPG, JPEG, PNG)
const fileFilter = (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (allowedMimes.includes(file.mimetype)) {
        cb(null, true); // Accept the file
    } else {
        cb(new Error('Invalid file type. Only JPG, PNG, and JPEG are allowed.'), false); // Reject the file
    }
};

// Initialize multer with file size limit (e.g., 10MB) and file filter
const upload = multer({
    storage: storage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB size limit
    fileFilter: fileFilter
});

// Route to add food with image upload
const foodRouter = express.Router();
foodRouter.post('/add', upload.single('image'), addFood);

// Error handling for multer errors
foodRouter.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        // Multer error (file too large, etc.)
        return res.status(400).json({ success: false, message: err.message });
    } else if (err) {
        // Generic error
        return res.status(400).json({ success: false, message: err.message });
    }
    next();
});

export default foodRouter;
