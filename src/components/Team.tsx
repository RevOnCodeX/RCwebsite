import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';

const placeholderImage = 'https://ui-avatars.com/api/?name=Photo+Here&background=171717&color=f59e0b&size=400';

const fallbackTeam = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Name Here`,
  role: i < 2 ? (i === 0 ? 'Club Secretary' : 'Club Manager') : 'Core Team Member',
  image: placeholderImage,
  bio: 'Biography coming soon...',
  social: {
    linkedin: '#',
    github: '#',
    email: 'contact@example.com',
    instagram: '#'
  }
}));

const renderTeamRow = (members: any[], gridCols: string, isLeadership = false) => (
  <div className={`grid ${gridCols} gap-8 mb-8`}>
    {members.map((member) => (
      <div
        key={member.id}
        className={`rounded-xl p-6 transition-all 
          ${isLeadership
            ? "bg-neutral-900 shadow-lg shadow-orange-400/30 border border-neutral-800"
            : "bg-neutral-900 hover:shadow-lg hover:shadow-orange-500/10"
          }`}
      >
        <div className="mb-6">
          <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-neutral-800">
            <img src={member.image || placeholderImage} alt={member.name} className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="text-center">
          <h3 className="text-xl font-semibold mb-1 font-heading">{member.name}</h3>
          <div className="text-orange-500 font-medium mb-3">{member.role}</div>
          <p className="text-neutral-400 mb-4">{member.bio}</p>
          <div className="flex justify-center space-x-4">
            <a href={member.social?.github || '#'} className="text-neutral-400 hover:text-orange-400 p-2 hover:bg-neutral-800 rounded-full">
              <Github size={20} />
            </a>
            <a href={member.social?.linkedin || '#'} className="text-neutral-400 hover:text-orange-400 p-2 hover:bg-neutral-800 rounded-full">
              <Linkedin size={20} />
            </a>
            <a href={`mailto:${member.social?.email || ''}`} className="text-neutral-400 hover:text-orange-400 p-2 hover:bg-neutral-800 rounded-full">
              <Mail size={20} />
            </a>
            <a href={member.social?.instagram || '#'} className="text-neutral-400 hover:text-pink-500 p-2 hover:bg-neutral-800 rounded-full">
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
);


const Team = () => {
  const [teamMembers, setTeamMembers] = useState(fallbackTeam);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'content', 'team'));
        if (docSnap.exists() && docSnap.data().members) {
          setTeamMembers(docSnap.data().members);
        }
      } catch (err) {
        console.error("Failed to fetch team from Firestore:", err);
      }
    };
    fetchTeam();
  }, []);

  const leadership = teamMembers.slice(0, 2);
  const coreTeamRow1 = teamMembers.slice(2, 6);
  const coreTeamRow2 = teamMembers.slice(6, 10);
  const coreTeamRow3 = teamMembers.slice(10, 12);

  return (
    <section id="team" className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4">
         <div className="text-center mb-16">
          <h2 className="text-4xl font-heading mb-4">Meet the Team</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-neutral-300 text-lg">
            Meet the individuals who lead our club, organize events, and mentor new members.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-heading text-center mb-8 text-gray-200">Leadership</h2>
          {renderTeamRow(leadership, "grid-cols-1 md:grid-cols-2 justify-center max-w-2xl mx-auto", true)}
        </div>

        <div>
          <h2 className="text-2xl font-heading text-center mb-8 text-gray-200">Core Team</h2>
          {renderTeamRow(coreTeamRow1, "grid-cols-1 md:grid-cols-2 lg:grid-cols-4")}
          {renderTeamRow(coreTeamRow2, "grid-cols-1 md:grid-cols-2 lg:grid-cols-4")}
          
          {/* Modified last row - centered 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-8 justify-center max-w-2xl mx-auto">          
            {coreTeamRow3.map((member) => (
              <div
                key={member.id}
                className="rounded-xl p-6 transition-all bg-neutral-900 hover:shadow-lg hover:shadow-orange-500/10"
              >
                <div className="mb-6">
                  <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-neutral-800">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-1 font-heading">{member.name}</h3>
                  <div className="text-orange-500 font-medium mb-3">{member.role}</div>
                  <p className="text-neutral-400 mb-4">{member.bio}</p>
                  <div className="flex justify-center space-x-4">
                    <a href={member.social.github} className="text-neutral-400 hover:text-orange-400 p-2 hover:bg-neutral-800 rounded-full">
                      <Github size={20} />
                    </a>
                    <a href={member.social.linkedin} className="text-neutral-400 hover:text-orange-400 p-2 hover:bg-neutral-800 rounded-full">
                      <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${member.social.email}`} className="text-neutral-400 hover:text-orange-400 p-2 hover:bg-neutral-800 rounded-full">
                      <Mail size={20} />
                    </a>
                    <a href={member.social.instagram} className="text-neutral-400 hover:text-pink-500 p-2 hover:bg-neutral-800 rounded-full">
                      <Instagram size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;