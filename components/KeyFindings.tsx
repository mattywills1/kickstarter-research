
import React from 'react';
import { ContentData } from '../types';

interface KeyFindingsProps {
  findings: ContentData['key_findings'];
  recommendation: ContentData['price_recommendation'];
}

const SparkleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M9 4.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V5.25A.75.75 0 019 4.5zm6.75 0a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V5.25a.75.75 0 01.75-.75zM9 15a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V15.75A.75.75 0 019 15zm6.75 0a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V15.75a.75.75 0 01.75-.75zM4.5 9a.75.75 0 01.75.75h2.25a.75.75 0 010 1.5H5.25a.75.75 0 01-.75-.75zm14.25 0a.75.75 0 01.75.75h2.25a.75.75 0 010 1.5H19.5a.75.75 0 01-.75-.75zM4.5 15.75a.75.75 0 010-1.5h2.25a.75.75 0 010 1.5H4.5zM15 4.5a.75.75 0 01.75.75h2.25a.75.75 0 010 1.5H15.75a.75.75 0 01-.75-.75zM12 1.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V2.25A.75.75 0 0112 1.5zM12 19.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V20.25a.75.75 0 01.75-.75zM12 6a6 6 0 110 12 6 6 0 010-12z" clipRule="evenodd" />
    </svg>
);

const KeyFindings: React.FC<KeyFindingsProps> = ({ findings, recommendation }) => {
  return (
    <section id="what-worked">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">What Worked</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#151923] p-8 rounded-2xl shadow-lg border border-white/10">
          <ul className="space-y-6">
            {findings.map((finding, index) => (
              <li key={index} className="flex items-start text-lg">
                <SparkleIcon className="h-6 w-6 text-[#a78bfa] mr-4 mt-1 flex-shrink-0" />
                <span className="text-[#e9edf1]">{finding}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gradient-to-br from-[#a78bfa] to-[#8b5cf6] p-8 rounded-2xl shadow-2xl flex flex-col justify-center">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white/80">Price Lane Callout</h3>
            <p className="text-3xl font-bold text-white mt-2">{recommendation.lane}</p>
            <p className="mt-4 text-white/90">{recommendation.rationale}</p>
        </div>
      </div>
    </section>
  );
};

export default KeyFindings;
