import React, { useState, useEffect, useContext } from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { consultationAPI } from '../config/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Consultations() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', consultationType: 'design', date: '', time: '', message: '' });
  const [bookings, setBookings] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Redirect admins to admin page
  useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin-consultations');
    }
  }, [user, navigate]);

  useEffect(() => {
    const saved = localStorage.getItem('vc_consultations');
    if (saved) setBookings(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('vc_consultations', JSON.stringify(bookings));
  }, [bookings]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      // Try to submit to backend if user is logged in
      if (user) {
        await consultationAPI.bookConsultation({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          consultationType: formData.consultationType,
          date: formData.date,
          time: formData.time,
          message: formData.message,
        });
      }
      
      // Also save locally for offline support
      setBookings([...bookings, { ...formData, id: Date.now(), bookedDate: new Date().toLocaleDateString() }]);
      setFormData({ name: '', email: '', phone: '', consultationType: 'design', date: '', time: '', message: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error booking consultation:', error);
      // Still save locally even if backend fails
      setBookings([...bookings, { ...formData, id: Date.now(), bookedDate: new Date().toLocaleDateString() }]);
      setFormData({ name: '', email: '', phone: '', consultationType: 'design', date: '', time: '', message: '' });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } finally {
      setLoading(false);
    }
  };

  const services = [
    { id: 'design', title: 'Design Consultation', desc: 'Expert design guidance for custom pieces' },
    { id: 'styling', title: 'Virtual Styling', desc: 'Personal styling session for your collection' },
    { id: 'custom', title: 'Custom Orders', desc: 'Discuss bespoke jewelry creation' }
  ];

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white mb-2 text-center">💎 Virtual Consultations</h1>
        <p className="text-gray-400 text-center mb-8">Book a personalized consultation with our jewelry experts</p>

        {submitted && (
          <div className="bg-green-900 border-l-4 border-green-500 p-4 mb-8 rounded">
            <div className="flex items-center">
              <CheckCircleIcon className="w-6 h-6 text-green-400 mr-3" />
              <div>
                <h3 className="font-semibold text-green-300">Booking Confirmed!</h3>
                <p className="text-green-200 text-sm">We'll contact you soon to confirm details.</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div key={service.id} className="bg-zinc-900 rounded-lg shadow-md border border-zinc-800 p-6 text-center hover:shadow-lg hover:border-amber-600 transition">
              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-gray-400 text-sm">{service.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-zinc-900 rounded-lg shadow-lg border border-zinc-800 p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-white">📅 Book Your Consultation</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Email</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Service Type</label>
                <select name="consultationType" value={formData.consultationType} onChange={handleChange} className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none">
                  <option value="design">Design Consultation</option>
                  <option value="styling">Virtual Styling</option>
                  <option value="custom">Custom Orders</option>
                </select>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Preferred Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required min={minDate} className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
              </div>
              <div>
                <label className="block text-gray-300 font-semibold mb-2">Preferred Time</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} required className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 focus:border-amber-600 focus:outline-none" />
              </div>
            </div>
            <div className="mb-6">
              <label className="block text-gray-300 font-semibold mb-2">Additional Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows="4" placeholder="Tell us about your interests..." className="w-full border border-zinc-700 bg-black text-white rounded px-4 py-2 placeholder-gray-600 focus:border-amber-600 focus:outline-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition">
              {loading ? 'Booking...' : '✓ Book Consultation'}
            </button>
          </form>
        </div>

        {bookings.length > 0 && (
          <div className="bg-zinc-900 rounded-lg shadow-lg border border-zinc-800 p-8">
            <h2 className="text-2xl font-semibold mb-6 text-white">📋 Your Bookings</h2>
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="border-l-4 border-amber-500 bg-black p-4 rounded">
                  <h3 className="font-semibold text-white">{booking.name} - {booking.consultationType.charAt(0).toUpperCase() + booking.consultationType.slice(1)}</h3>
                  <p className="text-sm text-gray-400">{booking.date} at {booking.time}</p>
                  <p className="text-sm text-gray-400">Booked on: {booking.bookedDate}</p>
                  {booking.message && <p className="text-gray-300 mt-2 text-sm">{booking.message}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
