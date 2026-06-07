import React from 'react';
import { Heart, ChevronRight, Linkedin } from 'lucide-react';
import FooterLogo from '../assets/footer.png';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Events', href: '/events' },
  { label: 'Team', href: '/team' },
  { label: 'Resources', href: '/resources' },
  { label: 'Contact', href: '/contact' },
];

const resources = [
  { label: 'Learning Resources', href: '/resources#tutorials' },
  { label: 'Workshop Materials', href: '/resources#workshops' },
];

const legalLinks = [
  { label: 'VIT Chennai Website', href: 'https://chennai.vit.ac.in/' },
];

const socialPlatforms = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/robotics_club_vitc/',
    icon: 'instagram',
  },
  {
    name: 'LinkedIn',
    href: 'https://in.linkedin.com/company/robotics-club-vitc',
    icon: 'linkedin',
  },
];

const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 text-neutral-400">
      {/* Stats Section */}
      <div className="bg-orange-600/10 border-b border-orange-500/20 py-12 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-8 text-white">Discover Our Activeness</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2 hover:scale-110 transition-transform">175+</div>
              <div className="text-neutral-300 font-medium">Members</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2 hover:scale-110 transition-transform">75+</div>
              <div className="text-neutral-300 font-medium">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2 hover:scale-110 transition-transform">6</div>
              <div className="text-neutral-300 font-medium">Departments</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-400 mb-2 hover:scale-110 transition-transform">15+</div>
              <div className="text-neutral-300 font-medium">Ongoing Projects</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Club Info */}
          <div>

            <div className="flex items-center mb-4">
              <img
                src={FooterLogo}
                alt="Footer Logo"
                className="h-20 w-auto"
              />
            </div>

            <p className="text-sm mb-6 leading-relaxed">
              Building the future of automation and robotics at VIT Chennai, one line of code and one circuit at a time.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">

              {socialPlatforms.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-orange-400 transition-colors"
                >

                  <span className="sr-only">
                    {platform.name}
                  </span>

                  {platform.icon === 'linkedin' ? (
                    <Linkedin size={22} />
                  ) : (
                    <i className={`fab fa-${platform.icon} text-xl`}></i>
                  )}

                </a>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-semibold mb-4 font-heading text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">

              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex items-center hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight size={16} className="mr-1" />
                    {label}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* Resources */}
          <div>

            <h3 className="text-lg font-semibold mb-4 font-heading text-white">
              Resources
            </h3>

            <ul className="space-y-3">

              {resources.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex items-center hover:text-orange-400 transition-colors"
                  >
                    <ChevronRight size={16} className="mr-1" />
                    {label}
                  </a>
                </li>
              ))}

            </ul>
          </div>

          {/* Important Links */}
          <div>

            <h3 className="text-lg font-semibold mb-4 font-heading text-white">
              Important Links
            </h3>

            <ul className="space-y-3">

              {legalLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-orange-400 transition-colors text-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}

            </ul>
            
            <div className="mt-8">
              <a 
                href="/admin/login" 
                className="inline-flex items-center justify-center px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg shadow-lg shadow-red-600/20 transition-all hover:-translate-y-0.5 hover:shadow-red-600/40"
              >
                Admin Login
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-neutral-900 text-center md:text-left md:flex md:items-center md:justify-between">

          <p className="text-sm text-neutral-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Robotics Club,
            VIT Chennai. All rights reserved.
          </p>

          <div className="text-sm text-neutral-500 flex items-center justify-center md:justify-end">
            <span>Made with</span>

            <Heart
              size={14}
              className="mx-1 text-orange-600"
            />

            <span>by Robotics Club Team 2025-26</span>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;