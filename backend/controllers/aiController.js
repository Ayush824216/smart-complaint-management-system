const axios = require('axios');
const Complaint = require('../models/Complaint');


// @route   POST /api/ai/analyze
// @desc    Analyze complaint using AI
// @access  Protected

const analyzeComplaint = async (req, res) => {
  const { complaintId } = req.body;

  try {

    // Validate Complaint ID
    if (!complaintId) {
      return res.status(400).json({
        success: false,
        message: 'Complaint ID is required',
      });
    }

    // Find Complaint
    const complaint = await Complaint.findById(
      complaintId
    );

    if (!complaint) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found',
      });
    }

    // AI Prompt
    const prompt = `
You are an AI Complaint Management Assistant.

Analyze the complaint below and provide:

1. Complaint Priority (Low / Medium / High)

2. Responsible Department

3. Complaint Summary

4. Suggested Action

5. Auto-generated Response Message


Complaint Details:

Name: ${complaint.name}

Title: ${complaint.title}

Description: ${complaint.description}

Category: ${complaint.category}

Location: ${complaint.location}

Provide the response in clean professional format.
`;

    // OpenRouter API Call
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',

      {
        model: 'openai/gpt-3.5-turbo',

        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      },

      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,

          'Content-Type': 'application/json',

          'HTTP-Referer': 'http://localhost:3000',

          'X-Title':
            'Smart Complaint Management System',
        },
      }
    );

    // Extract AI Response
    const analysis =
      response.data.choices[0].message.content;

    // Send Response
    res.status(200).json({
      success: true,

      complaint: {
        id: complaint._id,
        title: complaint.title,
        category: complaint.category,
        location: complaint.location,
        status: complaint.status,
      },

      analysis,
    });

  } catch (error) {

    console.error(
      'AI Error:',
      error.response?.data || error.message
    );

    res.status(500).json({
      success: false,
      message: 'Failed to analyze complaint',
    });
  }
};

module.exports = { analyzeComplaint };