import React from 'react';
import { SalesforceIcon, ReactIcon, LinkIcon } from './icons/BrandIcons';

const Header: React.FC = () => {
  return (
    <header className="py-6">
      <div className="container mx-auto px-4 flex justify-center items-center gap-4">
        <ReactIcon className="h-10 w-10 text-react-blue" />
        <LinkIcon className="h-8 w-8 text-gray-500" />
        <SalesforceIcon className="h-12 w-12 text-salesforce-blue" />
      </div>
      <h1 className="text-center text-3xl sm:text-4xl font-bold tracking-tight text-white mt-4">
        React to Salesforce <span className="text-accent-cyan">Converter</span>
      </h1>
      <p className="text-center text-lg text-gray-400 mt-2 max-w-2xl mx-auto">
        Automate the migration of your React applications to the Salesforce platform with the power of AI.
      </p>
    </header>
  );
};

export default Header;
