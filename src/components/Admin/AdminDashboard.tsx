import React, { useState } from 'react';
import { useAuth } from './AuthContext';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogOut, Upload, Calendar, FileText, Database } from 'lucide-react';
import { ref, uploadBytes } from 'firebase/storage';
import { collection, addDoc } from 'firebase/firestore';
import { storage, db } from '../../firebase';
import { AboutEditor } from './AboutEditor';
import { TeamEditor } from './TeamEditor';
import { CertEditor } from './CertEditor';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { currentUser, previewMode } = useAuth();
  if (!currentUser && !previewMode) {
    return <Navigate to="/admin/login" />;
  }
  return <>{children}</>;
};

const AdminDashboard = () => {
  const { logout, currentUser, previewMode } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('events');

  // Event State
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventLocation, setEventLocation] = useState('VIT Chennai');
  const [eventDesc, setEventDesc] = useState('');
  const [eventImage, setEventImage] = useState('');
  const [eventSaving, setEventSaving] = useState(false);
  const [eventMsg, setEventMsg] = useState('');

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setEventSaving(true);
    setEventMsg('');
    try {
      await addDoc(collection(db, 'events'), {
        title: eventTitle,
        date: eventDate,
        time: eventTime,
        location: eventLocation,
        description: eventDesc,
        image: eventImage || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80',
        seats: 'Upcoming',
        slidesLink: '',
        createdAt: new Date().getTime()
      });
      setEventMsg('Successfully added event!');
      setEventTitle('');
      setEventDesc('');
      setEventImage('');
      setEventTime('');
      setEventDate('');
    } catch (err: any) {
      setEventMsg(`Error saving event: ${err.message}`);
    }
    setEventSaving(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-neutral-900 border-r border-neutral-800 p-4">
        <h2 className="text-2xl font-heading text-orange-400 mb-8 px-2 mt-4">ERC Admin</h2>
        
        <nav className="space-y-2">
          <button 
            onClick={() => setActiveTab('events')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'events' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'text-neutral-400 hover:bg-neutral-800'}`}
          >
            <Calendar size={20} /> Events
          </button>
          <button 
            onClick={() => setActiveTab('certs')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'certs' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'text-neutral-400 hover:bg-neutral-800'}`}
          >
            <Upload size={20} /> Certificates
          </button>
          <button 
            onClick={() => setActiveTab('content')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === 'content' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'text-neutral-400 hover:bg-neutral-800'}`}
          >
            <FileText size={20} /> Site Content
          </button>
        </nav>

        <div className="mt-auto absolute bottom-4 w-56">
          <div className="px-4 py-2 mb-2 bg-neutral-800 rounded text-xs text-neutral-400 truncate">
            {previewMode ? "Preview Mode Active" : currentUser?.email}
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-8">
        {previewMode && (
          <div className="bg-yellow-500/20 border border-yellow-500/50 text-yellow-500 px-4 py-2 rounded mb-6 text-sm">
            <strong>Preview Mode:</strong> You are viewing the UI. Data saving is disabled until you add your Firebase keys in <code>src/firebase.ts</code>.
          </div>
        )}

        <h1 className="text-3xl font-heading mb-6">
          {activeTab === 'events' && 'Manage Events'}
          {activeTab === 'certs' && 'Upload Certificates'}
          {activeTab === 'content' && 'Manage Site Content'}
        </h1>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
          {activeTab === 'events' && (
            <div>
              <p className="text-neutral-400 mb-6">Add new events to the public timeline.</p>
              <form onSubmit={handleSaveEvent} className="space-y-4 max-w-lg">
                <input required value={eventTitle} onChange={e => setEventTitle(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="Event Title" />
                <div className="flex gap-4">
                  <input required value={eventDate} onChange={e => setEventDate(e.target.value)} className="w-1/2 bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="Date (e.g., March 3-4)" />
                  <input required value={eventTime} onChange={e => setEventTime(e.target.value)} className="w-1/2 bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="Time (e.g., 09:00 AM)" />
                </div>
                <input required value={eventLocation} onChange={e => setEventLocation(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="Location" />
                <input value={eventImage} onChange={e => setEventImage(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="Image URL (Optional)" />
                <textarea required value={eventDesc} onChange={e => setEventDesc(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white h-32" placeholder="Event Description"></textarea>
                <button type="submit" disabled={eventSaving} className="bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white px-6 py-2 rounded transition-colors">
                  {eventSaving ? 'Saving...' : 'Save Event'}
                </button>
                {eventMsg && <p className="text-sm mt-4 text-green-500">{eventMsg}</p>}
              </form>
            </div>
          )}

          {activeTab === 'certs' && (
            <CertEditor />
          )}

          {activeTab === 'content' && (
            <div>
              <p className="text-neutral-400 mb-6">Edit hardcoded text on the website.</p>
              
              <div className="flex gap-4 mb-6 border-b border-neutral-800 pb-2">
                <button 
                  onClick={() => setCertYear('about')} // Using certYear as a quick dummy state or just add a new state. Actually, let's just use a local inline state, or just render them both sequentially!
                  className="hidden" 
                />
                {/* Actually, let's just render them stacked! */}
              </div>

              <div className="space-y-12">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Database size={20} className="text-orange-500"/>
                    <h2 className="text-xl font-heading">About Section Text</h2>
                  </div>
                  <AboutEditor />
                </div>
                
                <div className="pt-8 border-t border-neutral-800">
                  <div className="flex items-center gap-3 mb-4">
                    <Database size={20} className="text-orange-500"/>
                    <h2 className="text-xl font-heading">Core Team Members</h2>
                  </div>
                  <TeamEditor />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
