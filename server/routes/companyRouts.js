import express from 'express';
import { registerCompany, loginCompany, getCompanyData, postJob, getCompanyJobApplications, getCompanyPostedJobs, changeJobApplicationStatus, changeJobVisiblity } from '../controllers/companyController.js';
import { upload } from '../config/multer.js';

const router = express.Router();

// Multer error handling middleware
const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      success: false,
      message: `Multer error: ${err.message}`
    });
  } else if (err) {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }
  next();
};

//Register a company 
router.post('/register', (req, res, next) => {
  upload.single('image')(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: `Upload error: ${err.message}`
      });
    }
    next();
  });
}, registerCompany);

//Company login
 router.post('/login', loginCompany)

 //get company details
 router.get('/company', getCompanyData)

 //post a new job
 router.post('/post-job', postJob)

 // Get applications Data
 router.get('/applicants', getCompanyJobApplications)

 // get company posted jobs
 router.get('/list-jobs', getCompanyPostedJobs)

 //change job application status
router.put('/change-status', changeJobApplicationStatus)

 //change job visiblity
router.put('/change-visiblity', changeJobVisiblity)

export default router;