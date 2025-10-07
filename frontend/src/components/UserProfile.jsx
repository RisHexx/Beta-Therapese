import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const UserProfile = () => {
  const { user, updateUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    location: '',
    phone: '',
    dateOfBirth: '',
    emergencyContact: '',
    preferredTherapyType: '',
    goals: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        location: user.location || '',
        phone: user.phone || '',
        dateOfBirth: user.dateOfBirth ? user.dateOfBirth.split('T')[0] : '',
        emergencyContact: user.emergencyContact || '',
        preferredTherapyType: user.preferredTherapyType || '',
        goals: user.goals || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear messages when user starts typing
    if (error) setError('');
    if (success) setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await axios.put('/api/auth/profile', formData);
      
      if (res.data.success) {
        // Update user context with new data
        await updateUser(res.data.user);
        setSuccess('Profile updated successfully!');
        
        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-section">
      <div className="profile-header">
        <h3>My Profile</h3>
        <p className="muted">Update your personal information and preferences</p>
      </div>

      {success && (
        <div className="alert alert--success" style={{ marginBottom: '20px' }}>
          {success}
        </div>
      )}

      {error && (
        <div className="alert alert--error" style={{ marginBottom: '20px' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-grid">
          <div className="form__group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
            />
          </div>

          <div className="form__group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Your email address"
            />
          </div>

          <div className="form__group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Your phone number"
            />
          </div>

          <div className="form__group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="City, State/Country"
            />
          </div>

          <div className="form__group">
            <label>Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <div className="form__group">
            <label>Emergency Contact</label>
            <input
              type="text"
              name="emergencyContact"
              value={formData.emergencyContact}
              onChange={handleChange}
              placeholder="Emergency contact name and phone"
            />
          </div>

          <div className="form__group">
            <label>Preferred Therapy Type</label>
            <select
              name="preferredTherapyType"
              value={formData.preferredTherapyType}
              onChange={handleChange}
            >
              <option value="">Select preferred therapy type</option>
              <option value="cognitive-behavioral">Cognitive Behavioral Therapy (CBT)</option>
              <option value="psychodynamic">Psychodynamic Therapy</option>
              <option value="humanistic">Humanistic Therapy</option>
              <option value="family">Family Therapy</option>
              <option value="group">Group Therapy</option>
              <option value="art">Art Therapy</option>
              <option value="music">Music Therapy</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="form__group">
          <label>Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows="3"
            placeholder="Tell us a bit about yourself..."
          />
        </div>

        <div className="form__group">
          <label>Therapy Goals</label>
          <textarea
            name="goals"
            value={formData.goals}
            onChange={handleChange}
            rows="3"
            placeholder="What would you like to achieve through therapy?"
          />
        </div>

        <div className="form-actions">
          <button 
            type="submit" 
            className="btn btn--primary"
            disabled={loading}
          >
            {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserProfile;