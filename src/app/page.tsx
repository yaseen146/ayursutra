'use client';

import { useState, useEffect } from 'react';
import DoctorLogin from '@/components/DoctorLogin';
import DietForm from '@/components/DietForm';
import DietDisplay from '@/components/DietDisplay';
import PatientDashboard from '@/components/PatientDashboard';
import { LayoutDashboard, Users, Plus, LogOut, Search, Bell, Settings, ArrowRightSquare, Users as Teams } from 'lucide-react';

export default function Home() {
  const [doctorId, setDoctorId] = useState<number | null>(null);
  const [doctorName, setDoctorName] = useState<string>('');
  const [isClient, setIsClient] = useState(false);
  const [dietPlan, setDietPlan] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'new_patient'>('dashboard');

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
    setActiveTab('dashboard');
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

  const handleViewDiet = (planText: string) => {
    setDietPlan(planText);
  };

  if (!isClient) return null;

  if (!doctorId) {
    return <DoctorLogin onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#fafafa]">
      
      {/* Sidebar based on UI Reference */}
      <aside className="hidden md:flex flex-col w-[250px] bg-white border-r border-gray-200 print:hidden h-full z-10 shrink-0">
        <div className="px-6 py-5 flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center text-purple-700 font-bold text-sm">
            a.
          </div>
          <span className="font-bold text-[15px] tracking-tight">ayursutra</span>
        </div>

        <div className="px-5 mb-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 text-gray-400" size={14} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-8 pr-3 py-2 text-xs bg-gray-50 border-none rounded-md focus:bg-white focus:ring-1 focus:ring-gray-200 outline-none transition-colors"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 space-y-6">
          
          <nav className="space-y-0.5">
            <button
              onClick={() => { setActiveTab('dashboard'); setDietPlan(null); }}
              className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors w-full text-left ${activeTab === 'dashboard' && !dietPlan ? 'bg-gray-100/70 text-gray-900 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 group'}`}
            >
              <LayoutDashboard size={16} className={activeTab === 'dashboard' && !dietPlan ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'} /> Dashboard
            </button>
            <button
              onClick={() => { setActiveTab('new_patient'); setDietPlan(null); }}
              className={`flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors w-full text-left ${activeTab === 'new_patient' && !dietPlan ? 'bg-gray-100/70 text-gray-900 font-semibold' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900 group'}`}
            >
              <Plus size={16} className={activeTab === 'new_patient' && !dietPlan ? 'text-gray-900' : 'text-gray-400 group-hover:text-gray-600'} /> New Patient
            </button>
          </nav>


        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 px-2">
               <div className="w-7 h-7 bg-gray-200 rounded-full flex items-center justify-center text-xs font-semibold overflow-hidden">
                 <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${doctorName}`} alt="avatar" />
               </div>
               <span className="text-sm font-medium text-gray-700 truncate w-24">Dr. {doctorName}</span>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              title="Logout"
            >
              <ArrowRightSquare size={16} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#fbfbfb]">
        
        {/* Top Header Row matching UI */}
        <header className="h-14 bg-white border-b border-gray-200 shrink-0 flex items-center justify-between px-4 md:px-8 print:hidden sticky top-0 z-20">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-800">
             <LayoutDashboard size={16} className="text-gray-500" />
             {activeTab === 'dashboard' ? 'Dashboard' : 'Generate Diet Request'}
          </div>
          
          <div className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity">
             <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
             <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">Gemini Active</span>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-[1200px] mx-auto pb-12">
            {dietPlan ? (
              <DietDisplay 
                dietText={dietPlan} 
                onReset={() => {
                  setDietPlan(null);
                  setActiveTab('dashboard'); 
                }} 
              />
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                {activeTab === 'dashboard' ? (
                  <PatientDashboard doctorId={doctorId} onViewDiet={handleViewDiet} onAddPatient={() => {setActiveTab('new_patient'); setDietPlan(null);}} />
                ) : (
                  <DietForm doctorId={doctorId} onDietGenerated={handleDietGenerated} />
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
