import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);

  const token = localStorage.getItem('token');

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

  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/complaints/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchComplaints();
    } catch (error) {
      console.error(error);
    }
  };

  const deleteComplaint = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/complaints/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchComplaints();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="container">
      <h2>Complaint List</h2>

      {complaints.map((complaint) => (
        <div key={complaint._id} className="card">
          <h3>{complaint.title}</h3>

          <p>
            <strong>Name:</strong> {complaint.name}
          </p>

          <p>
            <strong>Category:</strong> {complaint.category}
          </p>

          <p>
            <strong>Location:</strong> {complaint.location}
          </p>

          <p>
            <strong>Status:</strong> {complaint.status}
          </p>

          <button
            onClick={() =>
              updateStatus(
                complaint._id,
                'Resolved'
              )
            }
          >
            Mark Resolved
          </button>

          <button
            onClick={() =>
              deleteComplaint(complaint._id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ComplaintList;