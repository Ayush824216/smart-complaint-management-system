import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ComplaintAnalysis = () => {
  const [complaints, setComplaints] = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState('');
  const [analysis, setAnalysis] = useState('');

  const token = localStorage.getItem('token');

  // Fetch complaints
  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/complaints',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComplaints(response.data.complaints);
    } catch (error) {
      console.error(error);
    }
  };

  // Analyze complaint
  const analyzeComplaint = async () => {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/ai/analyze',
        {
          complaintId: selectedComplaint,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAnalysis(response.data.analysis);

    } catch (error) {
      setAnalysis('Failed to analyze complaint');
    }
  };

  return (
    <div className="container">
      <h2>AI Complaint Analysis</h2>

      <select
        value={selectedComplaint}
        onChange={(e) =>
          setSelectedComplaint(e.target.value)
        }
      >
        <option value="">
          Select Complaint
        </option>

        {complaints.map((complaint) => (
          <option
            key={complaint._id}
            value={complaint._id}
          >
            {complaint.title} - {complaint.location}
          </option>
        ))}
      </select>

      <button onClick={analyzeComplaint}>
        Analyze Complaint
      </button>

      {analysis && (
        <div className="card">
          <h3>AI Analysis Result</h3>

          <pre>{analysis}</pre>
        </div>
      )}
    </div>
  );
};

export default ComplaintAnalysis;