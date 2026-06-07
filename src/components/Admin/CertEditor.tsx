import React, { useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export const CertEditor = () => {
  const [eventName, setEventName] = useState('Control Theory Bootcamp');
  const [year, setYear] = useState('2025');
  const [templateUrl, setTemplateUrl] = useState('');
  const [csvData, setCsvData] = useState('');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');

    try {
      // Parse CSV Data
      const lines = csvData.split('\n').filter(l => l.trim() !== '');
      const students: Record<string, string> = {};
      lines.forEach(line => {
        const [roll, name] = line.split(',').map(s => s.trim());
        if (roll && name) {
          students[roll] = name;
        }
      });

      const formattedEventName = eventName.replaceAll(' ', '_');
      const docId = `${formattedEventName}_${year}`;

      await setDoc(doc(db, 'certificates', docId), {
        eventName,
        year,
        templateUrl,
        students
      });

      setMsg(`Success! Saved ${Object.keys(students).length} students.`);
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    }

    setSaving(false);
  };

  return (
    <div>
      <p className="text-neutral-400 mb-6">Setup dynamic certificates for an event. Provide the Google Drive Template URL and a list of students.</p>
      
      <form onSubmit={handleSave} className="space-y-4 max-w-lg">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Event Name</label>
            <input required value={eventName} onChange={e => setEventName(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="e.g. CodeVolt" />
          </div>
          <div>
            <label className="block text-sm text-neutral-400 mb-1">Year</label>
            <input required value={year} onChange={e => setYear(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="2025" />
          </div>
        </div>
        
        <div>
          <label className="block text-sm text-neutral-400 mb-1">Google Drive Template URL</label>
          <input required value={templateUrl} onChange={e => setTemplateUrl(e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" placeholder="https://drive.google.com/file/d/..." />
          <p className="text-xs text-neutral-500 mt-1">Make sure the link is set to "Anyone with the link can view".</p>
        </div>

        <div>
          <label className="block text-sm text-neutral-400 mb-1">Student Data (CSV Format: RollNumber, FullName)</label>
          <textarea 
            required 
            value={csvData} 
            onChange={e => setCsvData(e.target.value)} 
            className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white h-48 font-mono text-sm" 
            placeholder={"24BCE1234, John Doe\n24BCE5678, Jane Smith"} 
          />
        </div>
        
        <button type="submit" disabled={saving} className="bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white px-6 py-2 rounded transition-colors">
          {saving ? 'Saving...' : 'Save Configuration'}
        </button>

        {msg && (
          <p className={`text-sm mt-4 ${msg.includes('Success') ? 'text-green-500' : 'text-red-500'}`}>
            {msg}
          </p>
        )}
      </form>
    </div>
  );
};
