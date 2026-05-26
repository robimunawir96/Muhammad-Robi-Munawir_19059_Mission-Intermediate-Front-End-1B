'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import AuthForm from '../../components/AuthForm/AuthForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { Globe, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Register() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register attempt:', formData);
    // Simulate register
    if (formData.email) {
      localStorage.setItem('userEmail', formData.email);
    }
    router.push('/home');
  };

  return (
    <>
      <Navbar />
      <AuthForm 
        title="Sign Up" 
        footerText="Already have an account?" 
        footerLinkText="Sign in."
        footerLinkHref="/login"
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Input 
            type="text" 
            name="name" 
            placeholder="Full Name" 
            value={formData.name} 
            onChange={handleChange}
            required 
          />
          <Input 
            type="email" 
            name="email" 
            placeholder="Email Address" 
            value={formData.email} 
            onChange={handleChange}
            required 
          />
          <Input 
            type="tel" 
            name="phone" 
            placeholder="Phone Number" 
            value={formData.phone} 
            onChange={handleChange}
            required 
          />
          <Input 
            type="password" 
            name="password" 
            placeholder="Create Password" 
            value={formData.password} 
            onChange={handleChange}
            required 
          />
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Sign Up
          </Button>
        </form>

        <div className="auth-sso">
          <div className="auth-divider">OR</div>
          <Button variant="secondary" fullWidth icon={Globe}>
            Sign up with Github
          </Button>
          <Button variant="secondary" fullWidth icon={Mail}>
            Sign up with Google
          </Button>
        </div>
      </AuthForm>
    </>
  );
}
