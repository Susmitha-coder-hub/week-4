const express = require('express');
const router = express.Router();

const {
  createApplication,
  getMyApplications,
  updateApplication,
  deleteApplication,
  changeApplicationStage,
} = require('../controllers/jobApplicationController');

const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { validateJobApplication } = require('../middlewares/validationMiddleware');

// 🔐 All routes require authentication
router.use(authMiddleware);

/**
 * 👤 Candidate only
 */
router.post(
  '/',
  roleMiddleware('candidate'),
  validateJobApplication, // <-- added validation
  createApplication
);

router.put(
  '/:id',
  roleMiddleware('candidate'),
  validateJobApplication, // <-- added validation
  updateApplication
);

router.delete(
  '/:id',
  roleMiddleware('candidate'),
  deleteApplication
);

/**
 * 🧑‍💼 Recruiter only
 */
router.get(
  '/',
  roleMiddleware('recruiter'),
  getMyApplications
);

router.patch(
  '/:id/stage',
  roleMiddleware('recruiter'),
  changeApplicationStage
);

module.exports = router;
