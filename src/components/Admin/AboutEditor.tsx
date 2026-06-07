import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export const AboutEditor = () => {
  const [data, setData] = useState({
    heading1: '',
    paragraph1: '',
    missionHeading: '',
    missionParagraph1: '',
    missionParagraph2: ''
  });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'content', 'about'));
        if (docSnap.exists()) {
          setData(docSnap.data() as any);
        }
      } catch (err) {}
    };
    fetch();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'content', 'about'), data);
      setMsg('Saved successfully!');
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    }
    setSaving(false);
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div>
        <label className="block text-sm text-neutral-400 mb-1">Main Heading</label>
        <input required value={data.heading1} onChange={e => setData({...data, heading1: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
      </div>
      <div>
        <label className="block text-sm text-neutral-400 mb-1">Main Paragraph</label>
        <textarea required value={data.paragraph1} onChange={e => setData({...data, paragraph1: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white h-32" />
      </div>
      <div>
        <label className="block text-sm text-neutral-400 mb-1">Mission Heading</label>
        <input required value={data.missionHeading} onChange={e => setData({...data, missionHeading: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
      </div>
      <div>
        <label className="block text-sm text-neutral-400 mb-1">Mission Paragraph 1</label>
        <textarea required value={data.missionParagraph1} onChange={e => setData({...data, missionParagraph1: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white h-24" />
      </div>
      <div>
        <label className="block text-sm text-neutral-400 mb-1">Mission Paragraph 2</label>
        <textarea required value={data.missionParagraph2} onChange={e => setData({...data, missionParagraph2: e.target.value})} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white h-24" />
      </div>
      <div className="flex items-center gap-4 pt-2">
        <button type="submit" disabled={saving} className="bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white px-6 py-2 rounded transition-colors">
          {saving ? 'Saving...' : 'Save About Text'}
        </button>
        {msg && <span className={`text-sm ${msg.includes('Error') ? 'text-red-500' : 'text-green-500'}`}>{msg}</span>}
      </div>
    </form>
  );
};
