import React, { useState, useEffect, useContext } from 'react';
import { consultationAPI } from '../config/api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon, ExclamationIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function AdminConsultations() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editStatus, setEditStatus] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [filter, setFilter] = useState('all');

  // Redirect non-admins
  useEffect(() => {
    if (user && user.role !== 'admin') {
      navigate('/consultations');
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchConsultations();
  }, []);

  const fetchConsultations = async () => {
    try {
      setLoading(true);
      const data = await consultationAPI.getAllConsultations();
      setConsultations(Array.isArray(data.consultations) ? data.consultations : []);
    } catch (error) {
      console.error('Error fetching consultations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (consultationId, status, adminNotes) => {
    try {
      await consultationAPI.updateConsultationStatus(consultationId, status, adminNotes);
      setEditingId(null);
      fetchConsultations();
    } catch (error) {
      console.error('Error updating consultation:', error);
    }
  };

  const handleDelete = async (consultationId) => {
    if (window.confirm('Are you sure you want to delete this consultation?')) {
      try {
        await consultationAPI.deleteConsultation(consultationId);
        fetchConsultations();
      } catch (error) {
        console.error('Error deleting consultation:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredConsultations =
    filter === 'all'
      ? consultations
      : consultations.filter((c) => c.status === filter);

  const stats = {
    total: consultations.length,
    pending: consultations.filter((c) => c.status === 'pending').length,
    confirmed: consultations.filter((c) => c.status === 'confirmed').length,
    completed: consultations.filter((c) => c.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-white mb-2">📋 Consultation Management</h1>
        <p className="text-gray-400 mb-8">Manage customer consultation bookings</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-900 rounded-lg shadow border border-zinc-800 p-6">
            <p className="text-gray-400 text-sm">Total Consultations</p>
            <p className="text-3xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="bg-yellow-900 rounded-lg shadow border border-yellow-700 p-6">
            <p className="text-gray-400 text-sm">Pending</p>
            <p className="text-3xl font-bold text-yellow-400">{stats.pending}</p>
          </div>
          <div className="bg-blue-900 rounded-lg shadow border border-blue-700 p-6">
            <p className="text-gray-400 text-sm">Confirmed</p>
            <p className="text-3xl font-bold text-blue-400">{stats.confirmed}</p>
          </div>
          <div className="bg-green-900 rounded-lg shadow border border-green-700 p-6">
            <p className="text-gray-400 text-sm">Completed</p>
            <p className="text-3xl font-bold text-green-400">{stats.completed}</p>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[
            { value: 'all', label: 'All' },
            { value: 'pending', label: 'Pending' },
            { value: 'confirmed', label: 'Confirmed' },
            { value: 'completed', label: 'Completed' },
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 py-2 rounded transition ${
                filter === btn.value
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-zinc-900 text-gray-300 border border-zinc-800 hover:border-zinc-700'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Consultations Table */}
        {loading ? (
          <div className="text-gray-300 text-center py-8">Loading consultations...</div>
        ) : filteredConsultations.length === 0 ? (
          <div className="text-gray-300 text-center py-8">No consultations found</div>
        ) : (
          <div className="bg-zinc-900 rounded-lg shadow overflow-hidden border border-zinc-800">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black border-b border-zinc-800">
                  <tr>
                    <th className="text-left px-6 py-3 font-semibold text-gray-200">Name</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-200">Email</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-200">Type</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-200">Date & Time</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-200">Status</th>
                    <th className="text-left px-6 py-3 font-semibold text-gray-200">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredConsultations.map((consultation) => (
                    <tr key={consultation._id} className="border-b border-zinc-800 hover:bg-zinc-900 transition">
                      <td className="px-6 py-4 text-gray-200 font-semibold">{consultation.name}</td>
                      <td className="px-6 py-4 text-gray-400 text-sm">{consultation.email}</td>
                      <td className="px-6 py-4 text-gray-300 text-sm">
                        {consultation.consultationType.charAt(0).toUpperCase() + consultation.consultationType.slice(1)}
                      </td>
                      <td className="px-6 py-4 text-gray-400 text-sm">
                        {consultation.date} at {consultation.time}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(consultation.status)}`}>
                          {consultation.status.charAt(0).toUpperCase() + consultation.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {editingId === consultation._id ? (
                          <div className="flex flex-col gap-2">
                            <select
                              value={editStatus}
                              onChange={(e) => setEditStatus(e.target.value)}
                              className="text-sm border border-zinc-700 bg-black text-white rounded px-2 py-1"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                            <input
                              type="text"
                              placeholder="Admin notes"
                              value={editNotes}
                              onChange={(e) => setEditNotes(e.target.value)}
                              className="text-sm border border-zinc-700 bg-black text-white rounded px-2 py-1"
                            />
                            <div className="flex gap-1">
                              <button
                                onClick={() => handleUpdateStatus(consultation._id, editStatus, editNotes)}
                                className="flex-1 px-2 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="flex-1 px-2 py-1 text-sm bg-gray-600 text-white rounded hover:bg-gray-700"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setEditingId(consultation._id);
                                setEditStatus(consultation.status);
                                setEditNotes(consultation.adminNotes || '');
                              }}
                              className="px-3 py-1 text-sm bg-amber-600 text-white rounded hover:bg-amber-700"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(consultation._id)}
                              className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Expand details for selected consultation */}
        {consultations.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-semibold text-white mb-4">Consultation Details</h2>
            <div className="space-y-4">
              {filteredConsultations.map((consultation) => (
                <div key={consultation._id} className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm">Name</p>
                      <p className="text-white font-semibold">{consultation.name}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Email</p>
                      <p className="text-white font-semibold">{consultation.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Phone</p>
                      <p className="text-white font-semibold">{consultation.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Type</p>
                      <p className="text-white font-semibold">
                        {consultation.consultationType.charAt(0).toUpperCase() + consultation.consultationType.slice(1)}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Date & Time</p>
                      <p className="text-white font-semibold">
                        {consultation.date} at {consultation.time}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Booked On</p>
                      <p className="text-white font-semibold">
                        {new Date(consultation.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {consultation.message && (
                    <div className="mt-4">
                      <p className="text-gray-400 text-sm">Message</p>
                      <p className="text-gray-200 mt-1">{consultation.message}</p>
                    </div>
                  )}
                  {consultation.adminNotes && (
                    <div className="mt-4">
                      <p className="text-gray-400 text-sm">Admin Notes</p>
                      <p className="text-gray-200 mt-1">{consultation.adminNotes}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
