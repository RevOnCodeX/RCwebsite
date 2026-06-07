import React, { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export const TeamEditor = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const fetch = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'content', 'team'));
        if (docSnap.exists() && docSnap.data().members) {
          setMembers(docSnap.data().members);
        }
      } catch (err) {}
    };
    fetch();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await setDoc(doc(db, 'content', 'team'), { members });
      setMsg('Saved successfully!');
      setEditingId(null);
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    }
    setSaving(false);
    setTimeout(() => setMsg(''), 3000);
  };

  const updateMember = (id: number, field: string, value: string) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
  };

  const updateSocial = (id: number, field: string, value: string) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, social: { ...m.social, [field]: value } } : m));
  };

  if (members.length === 0) return <p className="text-neutral-400">Loading team...</p>;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-6">
        <p className="text-neutral-400 text-sm">Select a member to edit their details.</p>
        <div className="flex items-center gap-3">
          {msg && <span className={`text-sm ${msg.includes('Error') ? 'text-red-500' : 'text-green-500'}`}>{msg}</span>}
          <button onClick={handleSave} disabled={saving} className="bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-white px-4 py-2 rounded text-sm transition-colors">
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {members.map(member => (
          <button 
            key={member.id}
            onClick={() => setEditingId(member.id)}
            className={`p-3 rounded border text-left transition-colors ${editingId === member.id ? 'bg-orange-500/20 border-orange-500 text-orange-400' : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800'}`}
          >
            <div className="font-semibold truncate">{member.name}</div>
            <div className="text-xs text-neutral-500 truncate">{member.role}</div>
          </button>
        ))}
      </div>

      {editingId && (
        <div className="mt-8 p-6 bg-neutral-900 border border-neutral-800 rounded-xl space-y-4">
          <h3 className="font-heading text-lg mb-4 text-orange-400">Editing Member #{editingId}</h3>
          {members.filter(m => m.id === editingId).map(member => (
            <div key={member.id} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">Name</label>
                  <input value={member.name} onChange={e => updateMember(member.id, 'name', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">Role</label>
                  <input value={member.role} onChange={e => updateMember(member.id, 'role', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Image URL</label>
                <input value={member.image} onChange={e => updateMember(member.id, 'image', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm text-neutral-400 mb-1">Bio</label>
                <textarea value={member.bio} onChange={e => updateMember(member.id, 'bio', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white h-20" />
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-800">
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">LinkedIn URL</label>
                  <input value={member.social?.linkedin || ''} onChange={e => updateSocial(member.id, 'linkedin', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">GitHub URL</label>
                  <input value={member.social?.github || ''} onChange={e => updateSocial(member.id, 'github', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">Instagram URL</label>
                  <input value={member.social?.instagram || ''} onChange={e => updateSocial(member.id, 'instagram', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-neutral-400 mb-1">Email</label>
                  <input value={member.social?.email || ''} onChange={e => updateSocial(member.id, 'email', e.target.value)} className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-2 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
