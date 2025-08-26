import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MyEvents.css'; 

const MyEvents = () => {
  const [events, setEvents] = useState([]);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchMyEvents = async () => {
      try {
        const token = localStorage.getItem('token'); // Get token from localStorage
        if (!token) {
          setError('No authentication token found. Please log in.');
          return;
        }

        // Fetch the registered events with Authorization header
        const response = await axios.get('http://localhost:5000/api/events/myevents', {
          headers: {
            Authorization: `Bearer ${token}`, // Pass the token in the Authorization header
          },
        });
        console.log(response);
        

        if (response.status === 200) {
          if(response.data.events.length === 0) {
            setMessage('No events found for this user.');
            setEvents([]); // Clear events if none found
            setError(''); // Clear error message
          }
          else if(response.data.events.length > 0) {
            setMessage('');
            console.log(response.data.events);
            setEvents(response.data.events); // Store the events in state
            setError(''); // Clear error message

          }
        } else {
          setMessage('');
          setError(`Error: ${response.status} - ${response.statusText}`);
        }
      } catch (err) {
        setError('An error occurred while fetching your events.');
        setMessage('');
        console.error(err);
      }
    };

    fetchMyEvents();
  }, []);

  // Helper function to truncate text
  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (error) return <p className="error-message">{error}</p>;
  if (events.length === 0) return <p className='success-message white'>{message}</p>;
  
  return (
    <div className="my-events-container">
      <h1 className='rcenter'>My Registered Events</h1>
      
      <div className="event-list">
        {/* Map through the events and display them */}
        {events.map((event) => (
          <div key={event._id} className="event-card">
            <div className="event-image-container">
              <img src={event.image} alt={event.title} className="event-image" />
            </div>
            <div className="event-content">
              <h1>{truncateText(event.title, 40)}</h1>
              <p>{truncateText(event.description, 80)}</p>
              
              <div className="event-details">
                <div className="event-detail-item">
                  <strong>Date:</strong> {new Date(event.date).toLocaleDateString()}
                </div>
                <div className="event-detail-item">
                  <strong>Time:</strong> {event.time}
                </div>
                <div className="event-detail-item">
                  <strong>Venue:</strong> {truncateText(event.location, 25)}
                </div>
                {event.clubName && (
                  <div className="event-detail-item">
                    <strong>Club:</strong> {truncateText(event.clubName, 20)}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyEvents;
