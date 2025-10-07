import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';

const TherapistProfile = () => {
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
    specialization: '',
    licenseNumber: '',
    experience: 0,
    education: '',
    certifications: '',
    languages: '',
    sessionRate: '',
    availability: '',
    approach: '',
    insuranceAccepted: false
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        bio: user.bio || '',
        location: user.location || '',
        phone: user.phone || '',
        specialization: user.specialization || '',
        licenseNumber: user.licenseNumber || '',
        experience: user.experience || 0,
        education: user.education || '',
        certifications: user.certifications || '',
        languages: user.languages || '',
        sessionRate: user.sessionRate || '',
        availability: user.availability || '',
        approach: user.approach || '',
        insuranceAccepted: user.insuranceAccepted || false
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value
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
        <p className="muted">Update your professional information and preferences</p>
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
        <div className="form-section">
          <h4>Basic Information</h4>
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
          </div>
        </div>

        <div className="form-section">
          <h4>Professional Information</h4>
          <div className="form-grid">
            <div className="form__group">
              <label>Specialization *</label>
              <input
                type="text"
                name="specialization"
                value={formData.specialization}
                onChange={handleChange}
                required
                placeholder="e.g., Anxiety, Depression, Family Therapy"
              />
            </div>

            <div className="form__group">
              <label>License Number *</label>
              <input
                type="text"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                required
                placeholder="Your professional license number"
              />
            </div>

            <div className="form__group">
              <label>Years of Experience *</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                required
                min="0"
                placeholder="Years of experience"
              />
            </div>

            <div className="form__group">
              <label>Session Rate (per hour)</label>
              <input
                type="text"
                name="sessionRate"
                value={formData.sessionRate}
                onChange={handleChange}
                placeholder="e.g., $100-150"
              />
            </div>

            <div className="form__group">
              <label>Languages Spoken</label>
              <input
                type="text"
                name="languages"
                value={formData.languages}
                onChange={handleChange}
                placeholder="e.g., English, Spanish, French"
              />
            </div>

            <div className="form__group">
              <label>Availability</label>
              <input
                type="text"
                name="availability"
                value={formData.availability}
                onChange={handleChange}
                placeholder="e.g., Mon-Fri 9AM-5PM"
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h4>Additional Information</h4>
          
          <div className="form__group">
            <label>Education & Qualifications</label>
            <textarea
              name="education"
              value={formData.education}
              onChange={handleChange}
              rows="3"
              placeholder="Your educational background and degrees..."
            />
          </div>

          <div className="form__group">
            <label>Certifications</label>
            <textarea
              name="certifications"
              value={formData.certifications}
              onChange={handleChange}
              rows="2"
              placeholder="Professional certifications and training..."
            />
          </div>

          <div className="form__group">
            <label>Professional Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              placeholder="Tell clients about your approach, experience, and what makes you unique..."
            />
          </div>

          <div className="form__group">
            <label>Therapeutic Approach</label>
            <textarea
              name="approach"
              value={formData.approach}
              onChange={handleChange}
              rows="3"
              placeholder="Describe your therapeutic approach and methodologies..."
            />
          </div>

          <div className="form__group">
            <div className="checkbox-label">
              <input
                type="checkbox"
                name="insuranceAccepted"
                checked={formData.insuranceAccepted}
                onChange={handleChange}
              />
              <span>I accept insurance</span>
            </div>
          </div>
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

export default TherapistProfile;