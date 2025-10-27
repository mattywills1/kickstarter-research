
import React from 'react';
import { Example } from '../types';
import ExampleCard from './ExampleCard';

interface GalleryProps {
  examples: Example[];
}

const Gallery: React.FC<GalleryProps> = ({ examples }) => {
  return (
    <section id="gallery">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Gallery of Examples</h2>
      <p className="text-center text-sm text-[#9aa6b2] mb-12 max-w-2xl mx-auto">
        Note: “Control” = examples outside our three preferred lanes, included for contrast.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {examples.map(example => (
          <ExampleCard key={example.title} example={example} />
        ))}
      </div>
    </section>
  );
};

export default Gallery;