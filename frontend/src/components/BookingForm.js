import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookingForm.css'; // ⬅️ Make sure this CSS file exists

const BookingForm = () => {
  const [name, setName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [roomType, setRoomType] = useState('Deluxe Cottage');
  const [activities, setActivities] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);

  const availableActivities = ['Hiking', 'Swimming', 'Spa', 'Kayaking'];

  const handleActivityChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setActivities([...activities, value]);
    } else {
      setActivities(activities.filter((act) => act !== value));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/bookings/", {
        name,
        check_in: checkInDate,
        room_type: roomType,
        activities: activities.join(', '),
      });

      if (response.status === 201 || response.status === 200) {
        alert("Booking successful!");
        setBookingDetails({
          name,
          check_in: checkInDate,
          room_type: roomType,
          activities: activities.join(', ')
        });
        setName('');
        setCheckInDate('');
        setRoomType('Deluxe Cottage');
        setActivities([]);
      } else {
        alert("Booking failed.");
      }
    } catch (error) {
      console.error("Booking failed", error);
      alert("Booking failed.");
    }
  };

  // Smooth scroll to summary
  useEffect(() => {
    if (bookingDetails) {
      setTimeout(() => {
        document
          .querySelector('.booking-summary')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [bookingDetails]);

  return (
    <div className="booking-container">
      <h2>Book Your Stay</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="date"
          value={checkInDate}
          onChange={(e) => setCheckInDate(e.target.value)}
          required
        />
        <select
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
        >
          <option>Deluxe Cottage</option>
          <option>Luxury Suite</option>
          <option>Hillside Villa</option>
        </select>

        <div className="activity-section">
          <label>Select Activities:</label>
          {availableActivities.map((activity, index) => (
            <div key={index} className="activity-option">
              <input
                type="checkbox"
                value={activity}
                checked={activities.includes(activity)}
                onChange={handleActivityChange}
              />
              {activity}
            </div>
          ))}
        </div>

        <button type="submit">Book Now</button>
      </form>

      {bookingDetails && (
        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <p><strong>Name:</strong> {bookingDetails.name}</p>
          <p><strong>Check-In:</strong> {bookingDetails.check_in}</p>
          <p><strong>Room:</strong> {bookingDetails.room_type}</p>
          <p><strong>Activities:</strong> {bookingDetails.activities}</p>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
