
import React from 'react';
import { Logo } from './Logo';
import { Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <Logo dark />
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs">
              Specializing in fresh cut and kiln-dried wood for furniture builds, home upgrades, and custom applications. Quality lumber for Wake County homeowners and DIYers.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/waketimber/?utm_source=ig_web_button_share_sheet"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-stone-800 rounded-lg hover:bg-[#85562E] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61580396077097"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-stone-800 rounded-lg hover:bg-[#85562E] transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="md:ml-auto">
            <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-stone-500">Contact</h4>
            <ul className="space-y-6 text-stone-300">
              <li className="flex items-start gap-4">
                <MapPin className="text-[#85562E] shrink-0" size={20} />
                <span>8580 Burnside Dr <br /> Apex, NC 27603</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-[#85562E] shrink-0" size={20} />
                <span>(425) 818-5329</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-[#85562E] shrink-0" size={20} />
                <span>camilanietschmann@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-stone-800 text-center text-stone-600 text-xs">
          <p>© {new Date().getFullYear()} Wake Timber & Furnishings. All Rights Reserved. Built for professionals.</p>
        </div>
      </div>
    </footer>
  );
};
