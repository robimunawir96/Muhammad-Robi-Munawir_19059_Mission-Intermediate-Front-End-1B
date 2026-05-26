'use client';

import React, { useState } from 'react';
import Navbar from '../../components/Navbar/Navbar';
import AuthForm from '../../components/AuthForm/AuthForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { Globe, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
    // Simulate login
    if (formData.email) {
      localStorage.setItem('userEmail', formData.email);
    }
    router.push('/home');
  };

  return (
    <>
      <Navbar />
      <AuthForm 
        title="Sign In" 
        footerText="New to Chill?" 
        footerLinkText="Sign up now."
        footerLinkHref="/register"
      >
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <Input 
            type="email" 
            name="email" 
            placeholder="Email or phone number" 
            value={formData.email} 
            onChange={handleChange}
            required 
          />
          <Input 
            type="password" 
            name="password" 
            placeholder="Password" 
            value={formData.password} 
            onChange={handleChange}
            required 
          />
          <Button type="submit" variant="primary" size="lg" fullWidth>
            Sign In
          </Button>
        </form>

        <div className="auth-sso">
          <div className="auth-divider">OR</div>
          <Button variant="secondary" fullWidth icon={Globe}>
            Continue with Github
          </Button>
          <Button variant="secondary" fullWidth icon={Mail}>
            Continue with Google
          </Button>
        </div>
      </AuthForm>
    </>
  );
}
