import React, { useState } from 'react';

const AuthModal = ({ type, close, switchModal, onAuthSuccess }) => {

  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    
   
    const loginName = type === 'signup' ? formData.displayName : formData.email.split('@')[0];
    
    if (loginName) {
      onAuthSuccess(loginName);
    } else {
      alert("Please enter your details");
    }
  };

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={close}>×</button>
        <div className="modal-header">
          <span className="modal-logo">🌸</span>
          <h2>{type === 'signin' ? 'Welcome back' : 'Join the nest'}</h2>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          {type === 'signup' && (
            <div className="form-group">
              <label>Display name</label>
              <input 
                name="displayName"
                type="text" 
                placeholder="What should we call you?" 
                value={formData.displayName}
                onChange={handleChange}
              />
            </div>
          )}
          <div className="form-group">
            <label>Email</label>
            <input 
              name="email"
              type="email" 
              placeholder="you@example.com" 
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              name="password"
              type="password" 
              placeholder="Your password" 
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          
          <button className="btn-primary full-width" type="submit">
            {type === 'signin' ? 'Sign in' : 'Create my nest'}
          </button>
        </form>
       
      </div>
    </div>
  );
};

export default AuthModal;