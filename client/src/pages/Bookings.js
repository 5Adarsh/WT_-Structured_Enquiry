import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { isManager } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await bookingAPI.getAll();
      setBookings(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to fetch bookings. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await bookingAPI.update(id, { status: newStatus });
      setSuccess('Booking status updated successfully!');
      fetchBookings();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to update booking. Please try again.'
      );
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await bookingAPI.delete(id);
        setSuccess('Booking deleted successfully!');
        setBookings(bookings.filter((booking) => booking._id !== id));
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError(
          err.response?.data?.error || 'Failed to delete booking. Please try again.'
        );
        setTimeout(() => setError(''), 3000);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          {isManager() ? 'All Bookings' : 'My Bookings'}
        </h1>

        {/* Success/Error Messages */}
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No bookings found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-lg shadow-md p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {booking.property?.title || 'Property'}
                    </h3>
                    <p className="text-gray-600 mb-1">
                      <strong>Location:</strong> {booking.property?.location}
                    </p>
                    <p className="text-gray-600 mb-1">
                      <strong>Price:</strong> ${booking.property?.price?.toLocaleString()}
                    </p>
                    {isManager() && (
                      <p className="text-gray-600 mb-1">
                        <strong>Client:</strong> {booking.user?.name} ({booking.user?.email})
                      </p>
                    )}
                    <p className="text-gray-600 mb-1">
                      <strong>Booking Date:</strong>{' '}
                      {new Date(booking.bookingDate).toLocaleDateString()}
                    </p>
                    {booking.message && (
                      <p className="text-gray-600 mt-2">
                        <strong>Message:</strong> {booking.message}
                      </p>
                    )}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                      booking.status
                    )}`}
                  >
                    {booking.status}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <button
                    onClick={() => navigate(`/property/${booking.property?._id}`)}
                    className="text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    View Property →
                  </button>
                  <div className="flex space-x-2">
                    {isManager() && booking.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'confirmed')}
                          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(booking._id, 'cancelled')}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleDelete(booking._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Bookings;
