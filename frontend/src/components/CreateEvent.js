import React, { useState } from 'react';
import axios from 'axios';
import './CreateEvent.css';
import art from './assets/art.png';
import coding from './assets/coding.jpg';
import music from './assets/music.jpg';
import Sport from './assets/sports.jpg';
import cultural from './assets/cultural.jpg';

const images = [
  art,coding,music,Sport,cultural
];

const CreateEvent = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [clubName, setClubName] = useState('');
  const [eventType, setEventType] = useState('Individual');
  const [numParticipants, setNumParticipants] = useState(1);
  const [department, setDepartment] = useState('');
  const [rules, setRules] = useState('');
  const [image, setImage] = useState(images[0]); // Default selected image
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/events/create', {
        title,
        description,
        date,
        time,
        location,
        clubName,
        eventType,
        numParticipants,
        department,
        rules,
        image
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      window.location.href = '/';
    } catch (err) {
      setError(err.response.data.error);
    }
  };

  return (
    <div className="create-event-container">
      <form onSubmit={handleSubmit}>
        <h2>CREATE EVENT</h2>
        {error && <p className="error-message">{error}</p>}
        
        <div className="form-section">
          <h3>Basic Information</h3>
          
          <div className="input-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter event title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              placeholder="Enter event description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="department">Department</label>
            <input
              id="department"
              type="text"
              placeholder="Enter department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Event Details</h3>
          
          <div className="input-row">
            <div className="input-group">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="time">Time</label>
              <input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              placeholder="Enter event location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="clubName">Club Name</label>
            <input
              id="clubName"
              type="text"
              placeholder="Enter club name"
              value={clubName}
              onChange={(e) => setClubName(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Event Type & Participants</h3>
          
          <div className="input-group">
            <label htmlFor="eventType">Event Type</label>
            <select 
              id="eventType"
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
            >
              <option value="Individual">Individual Event</option>
              <option value="Group">Group Event</option>
            </select>
          </div>

          {eventType === 'Group' && (
            <div className="input-group">
              <label htmlFor="numParticipants">Number of Participants</label>
              <input
                id="numParticipants"
                type="number"
                value={numParticipants}
                onChange={(e) => setNumParticipants(e.target.value)}
                placeholder="Enter number of participants"
                min="2"
                required
              />
            </div>
          )}
        </div>

        <div className="form-section">
          <h3>Rules & Guidelines</h3>
          
          <div className="input-group">
            <label htmlFor="rules">Rules/Guidelines</label>
            <textarea
              id="rules"
              placeholder="Enter event rules and guidelines"
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Event Image</h3>
          <p className="section-description">Select an image for your event:</p>
          <div className="image-selection">
            {images.map((img, index) => (
              <div key={index} className="image-option">
                <img 
                  src={img} 
                  alt={`Event Option ${index + 1}`} 
                  className={`image-thumbnail ${image === img ? 'selected' : ''}`} 
                  onClick={() => setImage(img)} 
                />
              </div>
            ))}
          </div>
        </div>

        <button type="submit">Create Event</button>
      </form>
    </div>
  );
};

export default CreateEvent;
