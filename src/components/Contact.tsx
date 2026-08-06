import { Mail, MapPin, Phone, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data';
import { useViewMode } from '../context/RouteContext';
import { portfolioConfigs } from '../config/portfolioConfig';

export function Contact() {
  const mode = useViewMode();
  const config = portfolioConfigs[mode];
  return (
    <footer id="contact" className="py-20 px-6 md:px-12 max-w-6xl mx-auto border-t border-zinc-200/60">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
        <div className="space-y-6">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-zinc-900 tracking-tight">Let's Connect & Work Together</h2>
          <p className="text-zinc-600 max-w-md text-base md:text-lg">
            {config.contactTagline}
          </p>
          
          <div className="flex flex-col gap-4 mt-6">
            <div className="flex flex-col gap-2">
              {personalInfo.emails.map((email, idx) => (
                <a key={idx} href={`mailto:${email}`} className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900 transition-colors">
                  <Mail className="w-5 h-5 text-blue-600 shrink-0" />
                  <span className="font-medium">{email}</span>
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-2 border-t border-zinc-200/60">
              {personalInfo.phones.map((phone, idx) => (
                <a key={idx} href={`tel:${phone.replace(/\s+/g, '')}`} className="flex items-center gap-3 text-zinc-700 hover:text-zinc-900 transition-colors">
                  <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="font-medium">{phone}</span>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 text-zinc-600 pt-2 border-t border-zinc-200/60">
              <MapPin className="w-5 h-5 text-red-500 shrink-0" />
              <span className="font-medium text-sm md:text-base">{personalInfo.location}</span>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col items-start lg:items-end gap-6 w-full lg:w-auto">
          <a 
            href={`mailto:${personalInfo.emails[0]}`}
            className="inline-flex items-center justify-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-full font-medium hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-900/20 w-full lg:w-auto"
          >
            <Mail className="w-5 h-5 text-blue-400" />
            Send an Email
          </a>
          <p className="text-sm text-zinc-400">
            &copy; {new Date().getFullYear()} Patrick John Galang. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

