
import React from 'react';
import { ContentData } from '../types';

interface HeaderProps {
  meta: ContentData['meta'];
}

const introBullets = [
    "We looked at recent Kickstarter tabletop hits.",
    "This tour shows what worked, why it worked, and what we should do next.",
];

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
    </svg>
);


const Header: React.FC<HeaderProps> = ({ meta }) => {
  return (
    <header className="text-center max-w-4xl mx-auto">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#e9edf1] bg-clip-text text-transparent bg-gradient-to-br from-white to-[#9aa6b2]">
        {meta.title}
      </h1>
      <ul className="mt-8 space-y-4 max-w-2xl mx-auto">
        {introBullets.map((bullet, index) => (
            <li key={index} className="flex items-start text-lg text-[#9aa6b2]">
                <CheckIcon className="h-6 w-6 text-[#a78bfa] mr-3 mt-1 flex-shrink-0" />
                <span>{bullet}</span>
            </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-[#9aa6b2] italic">{meta.source_note}</p>
      <div className="mt-8">
        <a 
          href="#next-steps" 
          className="inline-block text-[#a78bfa] hover:text-violet-400 transition-colors font-semibold py-2 px-4 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0f1115] focus:ring-violet-500"
        >
          ↓ Jump to Next Steps
        </a>
      </div>
    </header>
  );
};

export default Header;