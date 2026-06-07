import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, ArrowRight } from 'lucide-react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

import itsp from '../assets/itsp_banner.png';
import sor from '../assets/sor_banner.png';

const Events = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [eventsData, setEventsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const fetchedEvents = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setEventsData(fetchedEvents);
      } catch (err) {
        console.error("Failed to fetch events from Firestore:", err);
      }
      setLoading(false);
    };
    fetchEvents();
  }, []);

  const handleSubscribe = async () => {
    if (!email) return;
    try {
      const response = await fetch(
        'https://script.google.com/macros/s/AKfycbwdx14INhNr5HoY491xHHaRuZjliY-FYyGofc3TrNHsGoNmqZQDpNtqKBDxxiA4p_NLfA/exec',
        {
          method: 'POST',
          body: new URLSearchParams({ email }),
        }
      );
      if (response.ok) {
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 3000);
      }
    } catch (error) {
      console.error('Error subscribing:', error);
    }
  };

  return (
    <section id="events" className="py-20 bg-neutral-950">
      <div className="container mx-auto px-4">

        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading mb-4">Events</h2>
          <div className="w-24 h-1 bg-orange-500 mx-auto mb-8"></div>
          <p className="max-w-3xl mx-auto text-neutral-300 text-lg">
            Join us for workshops, competitions, and social gatherings...
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-900/30 to-orange-900/30 rounded-xl overflow-hidden border border-orange-500/20 mb-8">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="md:w-1/2 p-8">
              <div className="inline-flex items-center mb-4 px-3 py-1 bg-orange-500/20 rounded-full">
                <Calendar size={16} className="text-orange-400 mr-2" />
                <span className="text-sm text-orange-400">Flagship Event</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 font-heading">CryptoClash CTF Battle</h3>
              <div className="flex items-center text-neutral-300 mb-2">
                <Calendar size={16} className="mr-2 text-neutral-400" />
                <span>March 24-25, 2025</span>
              </div>
              <div className="flex items-center text-neutral-300 mb-2">
                <Clock size={16} className="mr-2 text-neutral-400" />
                <span>09:00 AM</span>
              </div>
              <div className="flex items-center text-neutral-300 mb-4">
                <MapPin size={16} className="mr-2 text-neutral-400" />
                <span>VIT Chennai</span>
              </div>
              <p className="text-neutral-300 mb-6">
                CryptoClash CTF challenges participants in OSINT, web exploitation, forensics, and binary exploitation. Join the ultimate cybersecurity showdown!
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white font-medium rounded-md transition-all inline-flex items-center"
                >
                  Register Now
                  <ArrowRight size={16} className="ml-2" />
                </button>
              </div>
            </div>
            <div className="md:w-1/2 h-64 md:h-auto relative bg-neutral-950/50 flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80"
                alt="CryptoClash CTF Battle"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventsData.map((event) => (
            <div
              key={event.id}
              className={`rounded-xl overflow-hidden transition-all group ${
                event.seats === 'Completed'
                  ? 'bg-white/10 backdrop-blur-md border border-white/20'
                  : 'bg-neutral-950 hover:shadow-lg hover:shadow-orange-500/10'
              }`}
            >
              <div className="h-48 relative bg-gray-950/50 flex items-center justify-center overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 font-heading">{event.title}</h3>
                <div className="flex items-center text-neutral-300 mb-2">
                  <Calendar size={16} className="mr-2 text-neutral-400" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-neutral-300 mb-2">
                  <Clock size={16} className="mr-2 text-neutral-400" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-neutral-300 mb-3">
                  <MapPin size={16} className="mr-2 text-neutral-400" />
                  <span>{event.location}</span>
                </div>
                <p className="text-neutral-400 mb-4">{event.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-neutral-300">
                    <Users size={16} className="mr-2 text-neutral-400" />
                    <span>{event.seats}</span>
                  </div>
                  {event.seats === 'Completed' ? (
                    <div className="flex items-center gap-4">
                      {event.slidesLink && (
                        <a
                          href={event.slidesLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-400 hover:text-orange-300 transition-colors font-medium inline-flex items-center gap-1"
                        >
                          Slides & Recordings
                          <ArrowRight size={14} />
                        </a>
                      )}
                    </div>
                  ) : (
                    <button className="text-orange-400 hover:text-orange-300 transition-colors font-medium">
                      Register
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 bg-orange-900/30 rounded-xl border border-neutral-800 text-center mb-20">
          <h3 className="text-xl font-semibold mb-4">Stay Updated on All Events</h3>
          <p className="text-neutral-300 mb-6">
            Subscribe to our newsletter to receive notifications...
          </p>
          <div className="flex flex-col sm:flex-row max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="px-4 py-3 bg-neutral-950 rounded-l-md focus:outline-none focus:ring-1 focus:ring-orange-500 border border-neutral-800 mb-2 sm:mb-0 sm:flex-1"
            />
            <button
              onClick={handleSubscribe}
              disabled={subscribed}
              className={`px-6 py-3 transition-colors sm:rounded-l-none rounded-md ${
                subscribed
                  ? 'bg-orange-600 text-white cursor-default'
                  : 'bg-orange-600 hover:bg-orange-700 text-white'
              }`}
            >
              {subscribed ? 'Subscribed!' : 'Subscribe'}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Events;