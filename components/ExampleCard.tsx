import React, { useState } from 'react';
import { Example } from '../types';
import { LANE_STYLES } from '../constants';
import { gradientFor } from '../utils';

interface ExampleCardProps {
  example: Example;
}

const ExternalLinkIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-2">
        <path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z" />
        <path d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z" />
    </svg>
);

const CopyIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-2">
        <path d="M7 3.5A1.5 1.5 0 018.5 2h3.879a1.5 1.5 0 011.06.44l3.122 3.121A1.5 1.5 0 0117 6.621V16.5a1.5 1.5 0 01-1.5 1.5h-8A1.5 1.5 0 016 16.5v-13z" />
        <path d="M5 4.5a.5.5 0 00-.5.5v13a.5.5 0 00.5.5h8a.5.5 0 00.5-.5V19a2 2 0 01-2-2H6.5A1.5 1.5 0 015 15.5v-11z" />
    </svg>
);

const CheckIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 ml-2">
        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.052-.143z" clipRule="evenodd" />
    </svg>
);

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}
const formatNumber = (amount: number) => {
    return new Intl.NumberFormat('en-US').format(amount);
}

const ExampleCard: React.FC<ExampleCardProps> = ({ example }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const laneStyle = LANE_STYLES[example.lane];
  const { g1, g2 } = gradientFor(example);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(example.url);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };
  
  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('a, button')) {
      return;
    }
    setIsExpanded(!isExpanded);
  };


  return (
    <div
      className="bg-[#151923] rounded-2xl shadow-lg border border-white/10 overflow-hidden cursor-pointer transition-all duration-300 ease-in-out motion-safe:hover:shadow-2xl motion-safe:hover:border-white/20 motion-safe:hover:-translate-y-1"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setIsExpanded(!isExpanded)}
      aria-expanded={isExpanded}
    >
        <div className="relative">
          {/* Gradient Banner */}
          <div
            className="aspect-video grid place-items-center relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${g1}, ${g2})` }}
            role="img"
            aria-label={`Project banner: ${example.title}`}
          >
            {/* Vignette */}
            <div 
              className="absolute inset-0 pointer-events-none" 
              style={{ background: 'radial-gradient(80% 80% at 50% 50%, rgba(0,0,0,0.15), rgba(0,0,0,0.35))' }}
            ></div>
            {/* Title */}
            <h3
              className="text-center text-[#e9edf1] font-extrabold leading-tight p-3 sm:p-4 text-balance relative"
              style={{
                fontSize: 'clamp(20px, 3.2vw, 36px)',
                textShadow: '0 2px 12px rgba(0,0,0,0.45)',
              }}
            >
              {example.title}
            </h3>
          </div>
          
          {/* Lane Chip (overlayed) */}
          <div className="absolute top-4 left-4">
            <span className={`px-3 py-1 text-xs font-bold rounded-full text-white/90 ${laneStyle.background} shadow-sm`}>
              {example.lane}
            </span>
          </div>
        </div>
      <div className="p-6">
        <p className="text-lg text-[#e9edf1] font-medium italic">“{example.lesson}”</p>
        
        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-96 mt-6' : 'max-h-0'}`}>
            <div className="space-y-4 border-t border-white/10 pt-6">
                <ul className="space-y-2 text-[#9aa6b2]">
                    {example.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start">
                            <span className={`mr-2 font-semibold ${laneStyle.text}`}>›</span> {bullet}
                        </li>
                    ))}
                </ul>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm pt-4">
                    <div className="text-[#9aa6b2]">Funded (USD)</div>
                    <div className="text-[#e9edf1] font-semibold text-right">{example.metrics.funded_usd != null ? formatCurrency(example.metrics.funded_usd) : '—'}</div>
                    <div className="text-[#9aa6b2]">Backers</div>
                    <div className="text-[#e9edf1] font-semibold text-right">{example.metrics.backers != null ? formatNumber(example.metrics.backers) : '—'}</div>
                    <div className="text-[#9aa6b2]">Avg Pledge (USD)</div>
                    <div className="text-[#e9edf1] font-semibold text-right">{example.metrics.avg_pledge_usd != null ? formatCurrency(example.metrics.avg_pledge_usd) : '—'}</div>
                    <div className="text-[#9aa6b2]">Price Lane</div>
                    <div className="text-[#e9edf1] font-semibold text-right">{example.metrics.core_price_lane}</div>
                </div>
            </div>
        </div>

        <div className="flex items-center gap-2 mt-6">
            <a
                href={example.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#a78bfa] rounded-lg shadow-md hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#151923] focus:ring-violet-500 transition-colors"
            >
                Go to Project Link <ExternalLinkIcon />
            </a>
            <button
                onClick={handleCopy}
                className="flex-shrink-0 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#9aa6b2] bg-[#2a2f3a] rounded-lg hover:bg-[#3a3f4c] hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#151923] focus:ring-gray-500 transition-colors"
            >
                {isCopied ? 'Copied' : 'Copy Link'} {isCopied ? <CheckIcon/> : <CopyIcon />}
            </button>
        </div>
        <div className="text-center mt-4 text-xs text-[#9aa6b2]">
            Click card to {isExpanded ? 'collapse' : 'expand'} details
        </div>
      </div>
    </div>
  );
};

export default ExampleCard;