import { useState, type MouseEvent } from 'react';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
  onLoginClick?: () => void;
}

export function Navbar({ onNavigate, onLoginClick }: NavbarProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const navItems = [
    { label: 'Home', target: 'hero-section' },
    { label: 'About', target: 'about' },
    { label: 'Features', target: 'features' },
    { label: 'Journal', target: 'journal' },
    { label: 'Contact Us', target: 'contact' },
    { label: 'Login', target: 'login' },
  ];

  const handleClick = (e: MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    if (target === 'login') {
      if (onLoginClick) {
        onLoginClick();
      }
      return;
    }
    if (onNavigate) {
      onNavigate(target);
    } else {
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      id="main-navbar-header"
      className="absolute top-0 left-1/2 -translate-x-1/2 z-30 max-w-[95vw]"
    >
      <nav
        id="main-navbar"
        aria-label="Main Navigation"
        className="bg-black/90 backdrop-blur-md rounded-b-2xl md:rounded-b-3xl px-4 sm:px-8 md:px-10 h-10 md:h-11 shadow-2xl border-b border-x border-white/10 flex items-center justify-center"
      >
        {/* Navigation Items */}
        <ul className="flex items-center justify-center gap-3 sm:gap-6 md:gap-8 lg:gap-10 m-0 p-0 list-none">
          {navItems.map((item, idx) => (
            <li key={item.label}>
              <a
                id={`navbar-item-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                href={`#${item.target}`}
                onClick={(e) => handleClick(e, item.target)}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{
                  color:
                    hoveredIdx === idx
                      ? '#E1E0CC'
                      : 'rgba(225, 224, 204, 0.75)',
                }}
                className="text-[10px] sm:text-xs md:text-sm font-medium tracking-wide transition-colors duration-200 select-none cursor-pointer whitespace-nowrap"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
