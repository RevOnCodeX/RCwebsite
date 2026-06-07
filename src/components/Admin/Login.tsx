import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';

// Whitelisted club emails
const ALLOWED_EMAILS = [
  'aakshaj07@gmail.com'
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, setPreviewMode } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (passcode !== 'RC2026') {
      return setError('Invalid Admin Passcode.');
    }

    if (!ALLOWED_EMAILS.includes(email)) {
      return setError('This email is not authorized as an admin. Contact club leads.');
    }

    try {
      setLoading(true);
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err: any) {
      if (err.message.includes('auth/invalid-credential') || err.message.includes('auth/user-not-found')) {
        setError('Incorrect email or password, or user does not exist in Firebase.');
      } else {
        setError(err.message);
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 rounded-xl p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center border-2 border-orange-500">
            <Lock className="text-orange-500" size={32} />
          </div>
        </div>
        <h2 className="text-3xl font-heading text-center text-white mb-2">Admin Portal</h2>
        <p className="text-center text-neutral-400 mb-8">Login required to manage site content.</p>

        {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-3 rounded mb-6 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Admin Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white focus:outline-none focus:border-orange-500" 
              placeholder="member@email.com"
            />
          </div>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Account Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white focus:outline-none focus:border-orange-500" 
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="block text-sm text-orange-400 mb-1 mt-6 border-t border-neutral-800 pt-4">Secret Passcode</label>
            <input 
              type="password" 
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full bg-neutral-950 border border-orange-500/50 rounded px-4 py-2 text-white focus:outline-none focus:border-orange-500" 
              placeholder="Enter club passcode"
            />
          </div>
          <button 
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white font-semibold py-3 rounded transition-colors mt-6"
          >
            {loading ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>
        <p className="text-center text-xs text-neutral-500 mt-6">
          Authorized personnel only. (Try admin@preview.com to preview UI without Firebase keys).
        </p>
      </div>
    </div>
  );
};

export default Login;
