const express = require('express');

const {
  addComplaint,
  getComplaints,
  updateComplaintStatus,
  deleteComplaint,
  searchComplaintByLocation,
} = require('../controllers/complaintController');

const { protect } = require('../middleware/authMiddleware');

const router = express.Router();


// Add Complaint
router.post('/', protect, addComplaint);


// Get All Complaints
router.get('/', protect, getComplaints);


// Search Complaint by Location
router.get('/search', protect, searchComplaintByLocation);


// Update Complaint Status
router.put('/:id', protect, updateComplaintStatus);


// Delete Complaint
router.delete('/:id', protect, deleteComplaint);


module.exports = router;