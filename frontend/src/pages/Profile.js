import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../store/slices/authSlice';
import { toast } from 'react-toastify';
import { FiUser, FiMail, FiLock, FiEdit2 } from 'react-icons/fi';
import './Profile.css';

const Profile = () => {
  const { userInfo } = useSelector(state => state.auth);
  const [formData, setFormData] = useState({
    name: userInfo?.name || '',
    email: userInfo?.email || '',
    password: '',
    confirmPassword: ''
  });
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password && formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    const updateData = { name: formData.name, email: formData.email };
    if (formData.password) updateData.password = formData.password;
    
    dispatch(updateProfile(updateData));
    toast.success('Profile updated successfully');
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1 className="profile-title">My Profile</h1>
          <p className="profile-subtitle">Manage your account information</p>
        </div>

        <div className="profile-content">
          <div className="profile-sidebar">
            <div className="profile-avatar">
              <div className="avatar-circle">
                <FiUser />
              </div>
              <h3>{userInfo?.name}</h3>
              <p>{userInfo?.email}</p>
              <span className="user-badge">{userInfo?.role === 'admin' ? 'Admin' : 'Customer'}</span>
            </div>
          </div>

          <div className="profile-main">
            <div className="profile-card">
              <div className="card-header">
                <h2><FiEdit2 /> Edit Profile</h2>
              </div>
              <form onSubmit={handleSubmit} className="profile-form">
                <div className="form-group">
                  <label><FiUser /> Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label><FiMail /> Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label><FiLock /> New Password (leave blank to keep current)</label>
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Enter new password"
                  />
                </div>

                <div className="form-group">
                  <label><FiLock /> Confirm New Password</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="Confirm new password"
                  />
                </div>

                <button type="submit" className="btn btn-update">UPDATE PROFILE</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
