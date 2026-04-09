'use client';

import { useState } from 'react';
import { Send, User, ChevronDown } from 'lucide-react';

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
    <div className="max-w-2xl animate-in fade-in duration-300">
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-gray-900 mb-1">New Patient Assessment</h2>
        <p className="text-gray-500 text-sm">Input patient metrics to generate an Ayurvedic diet plan via AI.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm border border-red-100 font-medium">
              {error}
            </div>
          )}

          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 pb-2 border-b border-gray-100">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="block text-[13px] font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:border-gray-400 focus:bg-white focus:ring-0 outline-none transition-all text-[13px]"
                    placeholder="John Doe"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[13px] font-medium text-gray-700">Age</label>
                    <input
                      type="number"
                      name="age"
                      min="1"
                      max="120"
                      required
                      value={formData.age}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:border-gray-400 focus:bg-white focus:ring-0 outline-none transition-all text-[13px]"
                      placeholder="35"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[13px] font-medium text-gray-700">Gender</label>
                    <div className="relative">
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:border-gray-400 focus:bg-white focus:ring-0 outline-none transition-all appearance-none text-[13px] cursor-pointer"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-900 pb-2 border-b border-gray-100">Ayurvedic Profile</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                
                <div className="space-y-1.5 md:col-span-1">
                  <label className="block text-[13px] font-medium text-gray-700">Dominant Dosha</label>
                  <div className="relative">
                    <select
                      name="dosha"
                      value={formData.dosha}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:border-gray-400 focus:bg-white focus:ring-0 outline-none transition-all appearance-none text-[13px] cursor-pointer"
                    >
                      <option value="Vata">Vata</option>
                      <option value="Pitta">Pitta</option>
                      <option value="Kapha">Kapha</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5 md:col-span-1">
                  <label className="block text-[13px] font-medium text-gray-700">Dietary Flow</label>
                  <div className="relative">
                    <select
                      name="diet_preference"
                      value={formData.diet_preference}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:border-gray-400 focus:bg-white focus:ring-0 outline-none transition-all appearance-none text-[13px] cursor-pointer"
                    >
                      <option value="Vegetarian">Vegetarian</option>
                      <option value="Non-Vegetarian">Non-Vegetarian</option>
                      <option value="Vegan">Vegan</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5 md:col-span-1">
                  <label className="block text-[13px] font-medium text-gray-700">Health Goal</label>
                  <div className="relative">
                    <select
                      name="health_goal"
                      value={formData.health_goal}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md focus:border-gray-400 focus:bg-white focus:ring-0 outline-none transition-all appearance-none text-[13px] cursor-pointer"
                    >
                      <option value="General Wellness">General Wellness</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Weight Gain">Weight Gain</option>
                      <option value="Better Digestion">Better Digestion</option>
                      <option value="Stress Relief">Stress Relief</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" />
                  </div>
                </div>

              </div>
            </div>

          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-md font-medium text-[13px] transition-colors disabled:opacity-50"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Processing logic...</span>
                </div>
              ) : (
                <>Generate Report</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
