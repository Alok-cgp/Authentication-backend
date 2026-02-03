const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middlewares/authMiddleware');
const validate = require('../middlewares/validateMiddleware');

router.use(protect); // All task routes are protected

router
  .route('/')
  .get(getTasks)
  .post(
    [
      check('title', 'Title is required').not().isEmpty(),
      check('description', 'Description is required').not().isEmpty(),
      validate,
    ],
    createTask
  );

router.route('/:id').get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
