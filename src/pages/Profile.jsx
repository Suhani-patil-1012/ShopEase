import { useState } from "react";
import { User, Mail, Phone, MapPin, Save } from "lucide-react";
import { Link } from "react-router-dom";

function Profile({ currentUser, onUpdateProfile }) {
  const [formData, setFormData] = useState({
    name: currentUser?.name || "",
    email: currentUser?.email || "",
    phone: currentUser?.phone || "",
    address: currentUser?.address || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile(formData);
    alert("Profile updated successfully!");
  };

  if (!currentUser) {
    return (
      <div className="profile-login">
        <h2>Please sign in to view your profile.</h2>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <span>YOUR ACCOUNT</span>
        <h1>My Profile</h1>
        <p>Manage your personal information and account details.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          <User size={35} />
        </div>

        <h2>{currentUser.name}</h2>
        <p>{currentUser.email}</p>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="profile-field">
            <label><User size={16} /> Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-field">
            <label><Mail size={16} /> Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-field">
            <label><Phone size={16} /> Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          <div className="profile-field">
            <label><MapPin size={16} /> Delivery Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your delivery address"
              rows="3"
            />
          </div>

          <button type="submit" className="profile-save">
            <Save size={17} />
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;