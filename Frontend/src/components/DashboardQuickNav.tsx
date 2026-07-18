import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'progress', label: 'Progress' },
  { id: 'log-consumption', label: 'Log' },
  { id: 'stats', label: 'Stats' },
  { id: 'history', label: 'History' },
  { id: 'cravings', label: 'Cravings' },
];

export function DashboardQuickNav() {
  const [activeSection, setActiveSection] = useState('progress');

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    SECTIONS.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      className="sticky top-0 z-20 -mx-4 md:-mx-6 px-4 md:px-6 py-3 mb-2 bg-gradient-to-b from-purple-50/95 via-sky-50/95 to-transparent backdrop-blur-sm"
      aria-label="Dashboard sections"
    >
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {SECTIONS.map(section => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeSection === section.id
                ? 'bg-white text-purple-600 shadow-md border border-purple-100'
                : 'bg-white/70 text-gray-600 border border-transparent hover:border-purple-100'
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
