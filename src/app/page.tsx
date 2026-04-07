'use client';

import { useState, useEffect } from 'react';
import DoctorLogin from '@/components/DoctorLogin';
import DietForm from '@/components/DietForm';
import DietDisplay from '@/components/DietDisplay';
import { LogOut, Stethoscope } from 'lucide-react';

export default function Home() {
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState<string>('');
  const [isClient, setIsClient] = useState(false);
  const [dietPlan, setDietPlan] = useState<string | null>(null);

  // Load session on startup
  useEffect(() => {
    setIsClient(true);
    const storedId = localStorage.getItem('doctor_id');
    const storedName = localStorage.getItem('doctor_name');
    if (storedId) {
      setDoctorId(parseInt(storedId));
      if (storedName) setDoctorName(storedName);
    }
  }, []);

  const handleLogin = (id: number, username: string) => {
    setDoctorId(id);
    setDoctorName(username);
    localStorage.setItem('doctor_id', id.toString());
    localStorage.setItem('doctor_name', username);
  };

  const handleLogout = () => {
    setDoctorId(null);
    setDoctorName('');
    setDietPlan(null);
    localStorage.removeItem('doctor_id');
    localStorage.removeItem('doctor_name');
  };

  const handleDietGenerated = (planText: string) => {
    setDietPlan(planText);
  };

  if (!isClient) return <div className="min-h-screen bg-green-50/50" />; // hydration sync

  if (!doctorId) {
    return <DoctorLogin onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-green-50/50">
      {/* Top Navbar */}
      <nav className="bg-white border-b border-green-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700">
              <Stethoscope size={18} />
            </div>
            <h1 className="text-xl font-bold text-green-900 tracking-tight">Ayursutra</h1>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 hidden md:block">
              Dr. {doctorName}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg transition"
            >
              <LogOut size={16} />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-6 py-10">
        {!dietPlan ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <DietForm doctorId={doctorId} onDietGenerated={handleDietGenerated} />
          </div>
        ) : (
          <DietDisplay dietText={dietPlan} onReset={() => setDietPlan(null)} />
        )}
      </main>
    </div>
  );
}
