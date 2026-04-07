'use client';

import { useState } from 'react';
import { Send, Leaf, Activity, Scale, User } from 'lucide-react';

interface DietFormProps {
  doctorId: number;
  onDietGenerated: (dietPlanText: string) => void;
}

export default function DietForm({ doctorId, onDietGenerated }: DietFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    dosha: 'Vata',
    diet_preference: 'Vegetarian',
    health_goal: 'General Wellness',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/generate-diet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, doctor_id: doctorId, age: parseInt(formData.age) }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate diet');
      }

      onDietGenerated(data.diet_text);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-green-100 p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-green-900 flex items-center gap-2">
          <Leaf className="text-green-600" />
          Patient Details
        </h2>
        <p className="text-gray-500 mt-1">Enter patient profiles to generate a personalized Ayurvedic diet.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm border border-red-100">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User size={16} className="text-green-600" /> Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all"
              placeholder="e.g. Rahul Sharma"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Age</label>
            <input
              type="number"
              name="age"
              min="1"
              max="120"
              required
              value={formData.age}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all"
              placeholder="e.g. 35"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all appearance-none"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Scale size={16} className="text-green-600" /> Dominant Dosha
            </label>
            <select
              name="dosha"
              value={formData.dosha}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all appearance-none"
            >
              <option value="Vata">Vata (Air + Space)</option>
              <option value="Pitta">Pitta (Fire + Water)</option>
              <option value="Kapha">Kapha (Earth + Water)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700">Diet Preference</label>
            <select
              name="diet_preference"
              value={formData.diet_preference}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all appearance-none"
            >
              <option value="Vegetarian">Vegetarian</option>
              <option value="Non-Vegetarian">Non-Vegetarian</option>
              <option value="Vegan">Vegan</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Activity size={16} className="text-green-600" /> Health Goal
            </label>
            <select
              name="health_goal"
              value={formData.health_goal}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:bg-white outline-none transition-all appearance-none"
            >
              <option value="General Wellness">General Wellness</option>
              <option value="Weight Loss">Weight Loss</option>
              <option value="Weight Gain">Weight Gain</option>
              <option value="Better Digestion">Better Digestion</option>
              <option value="Stress Relief">Stress Relief</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 mt-6 bg-green-700 hover:bg-green-800 text-white rounded-xl font-medium tracking-wide flex items-center justify-center gap-3 transition-all shadow-[0_4px_20px_0_rgba(21,128,61,0.3)] hover:shadow-[0_6px_25px_rgba(21,128,61,0.4)] hover:-translate-y-0.5 disabled:opacity-75 disabled:pointer-events-none"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing Ayurvedic Profile...</span>
            </>
          ) : (
            <>
              <span>Generate AI Diet Plan</span>
              <Send size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
