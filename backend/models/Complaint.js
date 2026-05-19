const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },

    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
    },

    title: {
      type: String,
      required: [true, 'Complaint title is required'],
      trim: true,
    },

    description: {
      type: String,
      required: [true, 'Complaint description is required'],
      trim: true,
    },

    category: {
      type: String,
      required: [true, 'Complaint category is required'],
      trim: true,
    },

    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },

    status: {
      type: String,
      default: 'Pending',
      enum: ['Pending', 'In Progress', 'Resolved'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', complaintSchema);