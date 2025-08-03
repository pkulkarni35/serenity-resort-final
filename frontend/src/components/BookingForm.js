import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './BookingForm.css';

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
      const response = await axios.post('http://127.0.0.1:8000/api/bookings/', {
        name,
        date: checkInDate,
        accommodation: roomType,
        activities,
      });

      if (response.status === 200 || response.status === 201) {
        alert('Booking successful!');
        setBookingDetails({
          name,
          date: checkInDate,
          accommodation: roomType,
          activities,
        });
        setName('');
        setCheckInDate('');
        setRoomType('Deluxe Cottage');
        setActivities([]);
      } else {
        alert('Booking failed.');
      }
    } catch (error) {
      console.error('Booking failed', error);
      alert('Booking failed. Try again later.');
    }
  };

  const loadRazorpayScript = () => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  };

  const handlePayment = async () => {
    try {
      const orderResponse = await axios.post('http://localhost:8000/api/create-order/');
      const options = {
        key: 'rn3L2Gt4a8Lz65xsLvpS1Mrt', // Replace with your real Razorpay key
        amount: orderResponse.data.amount,
        currency: orderResponse.data.currency,
        order_id: orderResponse.data.id,
        name: 'Serenity Resort Booking',
        description: 'Resort stay payment',
        handler: async function (response) {
          alert('Payment successful! Payment ID: ' + response.razorpay_payment_id);

          try {
            await axios.post('http://localhost:8000/api/bookings/', {
              name: bookingDetails.name,
              date: bookingDetails.date,
              accommodation: bookingDetails.accommodation,
              activities: bookingDetails.activities,
              payment_id: response.razorpay_payment_id,
            });
            alert('Booking & Payment successfully saved!');
          } catch (err) {
            alert('Payment succeeded, but booking failed to save.');
            console.error(err);
          }
        },
        theme: {
          color: '#3399cc',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Order creation failed', error);
      alert('Oops! Something went wrong. Payment Failed');
    }
  };

  useEffect(() => {
    if (bookingDetails) {
      loadRazorpayScript();
      setTimeout(() => {
        document.querySelector('.booking-summary')?.scrollIntoView({ behavior: 'smooth' });
      }, 200);
    }
  }, [bookingDetails]);

  return (
    <div className="booking-container">
      <h2>Book Your Stay at Serenity Resort</h2>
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
        <select value={roomType} onChange={(e) => setRoomType(e.target.value)}>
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

        <button type="submit">Submit Booking</button>
      </form>

      {bookingDetails && (
        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <p><strong>Name:</strong> {bookingDetails.name}</p>
          <p><strong>Check-In:</strong> {bookingDetails.date}</p>
          <p><strong>Room:</strong> {bookingDetails.accommodation}</p>
          <p><strong>Activities:</strong> {bookingDetails.activities.join(', ')}</p>
          <button className="pay-now-btn" onClick={handlePayment}>
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingForm;
