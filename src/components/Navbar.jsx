import { ArrowUpRight } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';

const navLinks = ['Home', 'Services', 'Work', 'Process', 'Pricing'];

export default function Navbar() {
  return (
    <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-20 py-3 flex items-center justify-between">
      {/* Logo */}
      <div className="flex-shrink-0">
        <img src={logoIcon} alt="Vanta Studio" className="h-12 w-12" />
      </div>

      {/* Center nav links - desktop only */}
      <div className="hidden md:flex items-center liquid-glass rounded-full px-2 py-1.5">
        {navLinks.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="px-4 py-2.5 text-base font-medium text-foreground/90 font-body hover:text-white transition-colors"
          >
            {link}
          </a>
        ))}
        <a
          href="#get-started"
          className="flex items-center gap-1.5 bg-white text-black rounded-full px-5 py-2.5 text-base font-medium font-body hover:bg-white/90 transition-colors"
        >
          Get Started
          <ArrowUpRight className="w-4 h-4" />
        </a>
      </div>

      {/* Spacer for layout balance */}
      <div className="w-12 flex-shrink-0 hidden md:block" />
    </nav>
  );
}
