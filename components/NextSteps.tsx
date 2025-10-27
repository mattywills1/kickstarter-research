
import React from 'react';

interface NextStepsProps {
  steps: string[];
}

const NextSteps: React.FC<NextStepsProps> = ({ steps }) => {
  return (
    <section id="next-steps" aria-labelledby="next-steps-heading">
      <h2 id="next-steps-heading" className="text-3xl sm:text-4xl font-bold text-center mb-12">
        What We Should Do Next
      </h2>
      <div className="max-w-4xl mx-auto bg-[#151923] p-8 rounded-2xl shadow-lg border border-white/10">
        <ul className="space-y-4">
          {steps.map((step, index) => (
            <li key={index} className="flex items-start text-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-4 mt-1 text-[#a78bfa] flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-[#e9edf1]">{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default NextSteps;
