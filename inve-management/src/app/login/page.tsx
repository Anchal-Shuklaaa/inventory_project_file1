
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const LoginPage = () => {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      router.push('/dashboard');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://https://inventory-project-backend-kryx.onrender.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert('Login successful!');
      router.push('/dashboard');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-white px-4">
      <div className="flex flex-col md:flex-row bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-5xl transform transition-transform duration-300 hover:scale-105">
        
        {/* Left Side (Form) */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center md:text-left">
            Welcome Back!
          </h2>
          <p className="text-gray-500 mb-6 text-center md:text-left">
            Securely access your account and manage your inventory with ease.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-300 to-orange-400 text-white font-semibold py-3 rounded-lg hover:from-orange-400 hover:to-orange-500 transition"
            >
              Login
            </button>

            <p className="text-center text-sm text-gray-500">
              Forgot your password?{' '}
              <Link href="/forgot-password" className="text-orange-500 hover:underline font-medium">
                Click here
              </Link>
            </p>
          </form>
        </div>

        {/* Right Side (Image) */}
        <div className="w-full md:w-1/2 bg-[#fdba74] flex items-center justify-center p-8">
          <img
            src="/inv-mange.png"
            alt="Login Illustration"
            className="w-3/4 md:w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
