
import React from 'react';
import { content } from './data/content';
import Header from './components/Header';
import KeyFindings from './components/KeyFindings';
import Gallery from './components/Gallery';
import NextSteps from './components/NextSteps';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f1115]">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-20">
        <Header meta={content.meta} />
        <KeyFindings findings={content.key_findings} recommendation={content.price_recommendation} />
        <Gallery examples={content.examples} />
        <NextSteps steps={content.next_steps} />
      </main>
    </div>
  );
};

export default App;