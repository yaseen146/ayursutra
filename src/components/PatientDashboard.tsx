'use client';

import { useState, useEffect } from 'react';
import { Eye, Trash2, Calendar, Activity, ChevronDown, UserPlus, FileText, Share2, MoreVertical } from 'lucide-react';

interface Patient {
  id: number;
  name: string;
  age: number;
  gender: string;
  dosha: string;
  diet_preference: string;
  health_goal: string;
  DietPlans: { id: number; diet_text: string }[];
}

interface PatientDashboardProps {
  doctorId: number;
  onViewDiet: (dietText: string) => void;
  onAddPatient: () => void;
}

export default function PatientDashboard({ doctorId, onViewDiet, onAddPatient }: PatientDashboardProps) {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);

  useEffect(() => {
    fetchPatients();
  }, [doctorId]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/patients?doctorId=${doctorId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPatients(data.patients || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (patientId: number) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/patients?id=${patientId}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      
      setPatients(patients.filter(p => p.id !== patientId));
      setDeleteConfirmId(null);
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading && patients.length === 0) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-5 h-5 border-2 border-gray-200 border-t-gray-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Top Action Cards Row */}
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4 hover:border-gray-300 transition-colors cursor-pointer shadow-sm min-w-[240px]" onClick={onAddPatient}>
          <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center text-green-600">
             <UserPlus size={18} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 leading-tight">Create Assessment</h3>
            <p className="text-xs text-gray-500 mt-0.5">Generate new patient diet via AI</p>
          </div>
        </div>


      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm border border-red-100 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 block"></span> {error}
        </div>
      )}

      {/* Main List Layout */}
      <div className="space-y-6">
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 className="text-[15px] font-semibold text-gray-900">Patient Registry</h2>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50">
                  Newest <ChevronDown size={12} />
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 hover:text-gray-700 hover:border-gray-300 transition-colors bg-white !rounded-md">
                   <MoreVertical size={14} />
                </button>
              </div>
            </div>

            {/* List */}
            {patients.length === 0 ? (
               <div className="text-center py-16">
                 <p className="text-sm text-gray-500">No patients are registered yet.</p>
               </div>
            ) : (
              <div className="flex flex-col">
                {patients.map(patient => (
                  <div key={patient.id} className="flex items-center justify-between p-4 border-b border-gray-100 hover:bg-gray-50/50 transition-colors group relative">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-900">{patient.name}</span>
                        <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium hidden sm:inline-block">
                          {patient.health_goal}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{patient.dosha} Profile</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span className="text-[11px] text-gray-400 font-medium flex items-center gap-1">
                          <Calendar size={10} /> {patient.age} y/o {patient.gender}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {deleteConfirmId === patient.id && (
                        <div className="flex items-center gap-2 animate-in fade-in mr-2 bg-red-50 px-3 py-1 rounded border border-red-100">
                           <span className="text-xs text-red-600 font-medium scale-90">Delete permanently?</span>
                           <button onClick={() => handleDelete(patient.id)} className="text-[11px] bg-red-600 hover:bg-red-700 text-white px-2 py-0.5 rounded cursor-pointer">Yes</button>
                           <button onClick={() => setDeleteConfirmId(null)} className="text-[11px] text-gray-600 hover:text-black cursor-pointer">Cancel</button>
                        </div>
                      )}

                      <button 
                         onClick={() => setDeleteConfirmId(patient.id)}
                         className={`text-gray-400 hover:text-red-600 transition-opacity ${deleteConfirmId === patient.id ? 'hidden' : 'opacity-0 group-hover:opacity-100'}`}
                         title="Delete Patient"
                      >
                         <Trash2 size={16} />
                      </button>

                      <button 
                        onClick={() => onViewDiet(patient.DietPlans[patient.DietPlans.length - 1]?.diet_text || '')}
                        disabled={!patient.DietPlans?.length}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:text-gray-700 hover:border-gray-300 transition-colors bg-white opacity-40 group-hover:opacity-100 disabled:opacity-20 transition-all pointer-events-auto cursor-pointer text-gray-400"
                        title="View Diet Plan"
                      >
                        <Eye size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
      </div>
    </div>
  );
}
