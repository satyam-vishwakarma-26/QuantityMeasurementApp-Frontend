import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/dashboard/Navbar';
import TypeGrid from '../components/dashboard/TypeGrid';
import ActionTabs from '../components/dashboard/ActionTabs';
import InputPanel from '../components/dashboard/InputPanel';
import HistoryPanel from '../components/dashboard/HistoryPanel';
import { useAuth } from '../context/AuthContext';

export default function DashboardPage() {
  const [measureType, setMeasureType] = useState('length');
  const [action, setAction] = useState('comparison');
  const [showHistory, setShowHistory] = useState(false);
  const { session } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we should show history after login
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('showHistory') === 'true' && session) {
      setShowHistory(true);
      // Remove the parameter
      const newUrl = window.location.pathname;
      window.history.replaceState({}, document.title, newUrl);
    }
  }, [location, session]);

  // Reset action to comparison if temperature is selected and current action is arithmetic
  const handleMeasureTypeChange = (type) => {
    setMeasureType(type);
    if (type === 'temperature' && action === 'arithmetic') {
      setAction('comparison');
    }
  };

  function handleViewHistory() {
    if (!session) {
      navigate('/login?requireLogin=true');
    } else {
      setShowHistory(true);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 font-sans">
      <Navbar />

      <main className="max-w-[960px] mx-auto px-6 py-8 md:py-10 flex flex-col gap-8">
        {/* Modern Toggle Switch */}
        <div className="flex justify-end">
          <div className="relative inline-flex rounded-xl bg-white/70 backdrop-blur-sm shadow-sm border border-slate-200/80 p-1">
            <button
              onClick={() => setShowHistory(false)}
              className={`
                relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${!showHistory 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                }
              `}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-6 3v-3m-6 3h18M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z" />
              </svg>
              <span>Calculator</span>
            </button>
            <button
              onClick={handleViewHistory}
              className={`
                relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                ${showHistory 
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50'
                }
              `}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>History</span>
              {!session && (
                <span className="ml-2 text-[11px] font-medium bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                  Login required
                </span>
              )}
            </button>
          </div>
        </div>

        {!showHistory ? (
          <div className="space-y-6">
            {/* Measurement Type Section */}
            <section className="group">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-indigo-600" />
                <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Measurement Type
                </h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="p-5 md:p-6">
                  <TypeGrid selected={measureType} onSelect={handleMeasureTypeChange} />
                </div>
              </div>
            </section>

            {/* Action Selection Section */}
            <section className="group">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-indigo-600" />
                <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Operation
                </h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="p-5 md:p-6">
                  <ActionTabs 
                    selected={action} 
                    onSelect={setAction} 
                    measureType={measureType} 
                  />
                </div>
              </div>
            </section>

            {/* Input Panel Section */}
            <section className="group">
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-indigo-600" />
                <h2 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Values & Calculation
                </h2>
              </div>
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                <div className="p-5 md:p-6">
                  <InputPanel measureType={measureType} action={action} />
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="animate-fadeIn">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-6 py-4">
                <div className="flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h2 className="font-semibold text-slate-700">Calculation History</h2>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <HistoryPanel />
              </div>
            </div>
          </div>
        )}
      </main>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out forwards;
        }
      `}</style>
    </div>
  );
}