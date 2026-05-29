const express = require('express');
const router = express.Router();
const {
  getUsers,
  updateUserProfile,
  changePassword,
  deleteUser
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, admin, getUsers);

router.put('/profile', protect, updateUserProfile);
router.put('/password', protect, changePassword);

router.route('/:id')
  .delete(protect, admin, deleteUser);

module.exports = router;
