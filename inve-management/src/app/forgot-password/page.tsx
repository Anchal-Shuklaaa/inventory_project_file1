

'use client';

import { useState } from 'react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const res = await fetch('http://https://inventory-project-backend-kryx.onrender.com/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage('A reset code has been sent to your email via Brevo.');
      } else {
        const safeError =
          typeof data?.error === 'string'
            ? data.error
            : data.message || 'Email not found or something went wrong.';
        setError(safeError);
      }
    } catch (err) {
      setError('Server error. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">Forgot Password</h2>
        <p className="text-gray-500 mb-6 text-center">
          Enter your email and we'll send you a code to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Enter your registered email"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-300 to-orange-400 text-white font-semibold py-3 rounded-lg hover:from-orange-400 hover:to-orange-500 transition"
          >
            Send Reset Code
          </button>
        </form>

        {message && (
          <p className="text-green-600 mt-4 text-center">{message}</p>
        )}

        {error && (
          <p className="text-red-600 mt-4 text-center">{error}</p>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
