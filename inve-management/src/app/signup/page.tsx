
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FaGoogle, FaApple, FaFacebookF } from 'react-icons/fa';

const SignupPage = () => {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://https://inventory-project-backend-kryx.onrender.com/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      alert('Signup successful!');
      router.push('/dashboard');
    } catch (error) {
      alert('Signup failed');
    }
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-white px-4">
      <div className="relative z-10 flex flex-col md:flex-row bg-white shadow-2xl rounded-3xl overflow-hidden max-w-5xl w-full">
        {/* Left Form */}
        <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center md:text-left">Create Account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-400"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-400"
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:border-orange-400"
              required
            />
            <button
              type="submit"
              className="w-full bg-orange-200 text-black font-semibold py-3 rounded-xl hover:bg-orange-300 transition"
            >
              Sign Up
            </button>
          </form>

          <div className="text-center mt-6 text-gray-400">or sign up with</div>

          <div className="flex justify-center mt-3 space-x-4">
            <button className="bg-white border p-3 rounded-full shadow text-gray-700 hover:bg-gray-100">
              <FaGoogle size={20} />
            </button>
            <button className="bg-white border p-3 rounded-full shadow text-gray-700 hover:bg-gray-100">
              <FaFacebookF size={20} />
            </button>
            <button className="bg-white border p-3 rounded-full shadow text-gray-700 hover:bg-gray-100">
              <FaApple size={20} />
            </button>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-orange-500 hover:underline">
              Login
            </Link>
          </p>
        </div>

        {/* Right Illustration */}
        <div className="hidden md:flex w-1/2 bg-orange-100 items-center justify-center p-6">
          <img
            src="/Programming-rafiki (1).png"
            alt="Signup Illustration"
            className="w-3/4 h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
