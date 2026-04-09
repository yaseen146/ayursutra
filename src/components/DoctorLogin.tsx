'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface DoctorLoginProps {
  onLogin: (doctorId: number, username: string) => void;
}

export default function DoctorLogin({ onLogin }: DoctorLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/doctor/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      onLogin(data.doctor.id, data.doctor.username);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex text-neutral-900 bg-[#fafafa]">
      
      {/* Visual left panel (optional polish) */}
      <div className="hidden lg:flex w-1/2 bg-black flex-col justify-between p-12 text-white">
        <div className="w-10 h-10 bg-white rounded-md flex items-center justify-center">
            <span className="text-black text-xl font-bold font-serif">A</span>
        </div>
        <div>
          <h1 className="text-4xl font-medium tracking-tight mb-4">The Ayurvedic Standard</h1>
          <p className="text-neutral-400 text-lg max-w-md">Access your clinical dashboard, manage assessments and utilize AI to generate personalized diet plans.</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-24">
        <div className="w-full max-w-sm mx-auto">
          
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center">
              <span className="text-white text-sm font-bold font-serif">A</span>
            </div>
            <span className="font-semibold tracking-tight text-xl">Ayursutra</span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight mb-1">Welcome back</h2>
          <p className="text-neutral-500 text-sm mb-8">Enter your credentials to access your portal</p>

          <form onSubmit={handleAuth} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-100 flex items-start gap-2">
                <span className="mt-0.5">•</span> <span>{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-neutral-700">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                placeholder="doctor@clinic.com"
              />
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-neutral-700">Password</label>
                <span className="text-xs text-neutral-400">New users auto-register</span>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading || !username || !password}
                className="flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white px-5 py-2.5 rounded-md font-medium text-sm transition-colors disabled:opacity-50 w-full h-10"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Continue <ArrowRight size={16} /></>
                )}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
