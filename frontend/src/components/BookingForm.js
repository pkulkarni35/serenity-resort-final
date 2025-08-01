import React, { useState } from 'react';
import axios from 'axios';

const BookingForm = () => {
  const [name, setName] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [roomType, setRoomType] = useState('Deluxe Cottage');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/api/bookings/", {
        name: name,
        check_in: checkInDate,
        room_type: roomType
      });

      if (response.status === 201 || response.status === 200) {
        alert("Booking successful!");
        setName('');
        setCheckInDate('');
        setRoomType('Deluxe Cottage');
      } else {
        alert("Booking failed.");
      }
    } catch (error) {
      console.error("Booking failed", error);
      alert("Booking failed.");
    }
  };

  return (
    <div>
      <h2>Book Your Stay</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookingForm;
