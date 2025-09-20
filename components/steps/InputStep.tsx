import React, { useState, useRef, useEffect } from 'react';
import { GithubIcon, UploadIcon } from '../icons/MiscIcons';

interface InputStepProps {
  userInput: string;
  onUserInput: (input: string) => void;
  error: string | null;
}

type InputMode = 'url' | 'zip';

const InputStep: React.FC<InputStepProps> = ({ userInput, onUserInput, error }) => {
  const [mode, setMode] = useState<InputMode>('url');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Sync local state with parent state if needed
    if (mode === 'url' && userInput.startsWith('https://github.com')) {
      // Assuming parent state is a URL
    } else if (mode === 'zip' && userInput.startsWith('a React project')) {
       setFileName(userInput.replace('a React project from the file: ', ''));
    }
  }, [userInput, mode]);

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUserInput(e.target.value);
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const name = event.target.files[0].name;
      setFileName(name);
      onUserInput(`a React project from the file: ${name}`);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto animate-slide-up">
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white">Provide Your Project</h2>
            <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
                Enter a public GitHub repository URL or upload a .zip file of your React application.
            </p>
        </div>
      <div className="flex justify-center border border-gray-700 rounded-lg p-1 mb-6 bg-primary/50">
        <button
          onClick={() => { setMode('url'); onUserInput(''); }}
          className={`w-1/2 py-2 px-4 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
            mode === 'url' ? 'bg-accent-pink text-white' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <GithubIcon className="w-5 h-5" /> GitHub Repository
        </button>
        <button
          onClick={() => { setMode('zip'); onUserInput(''); setFileName(''); }}
          className={`w-1/2 py-2 px-4 rounded-md text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
            mode === 'zip' ? 'bg-accent-pink text-white' : 'text-gray-400 hover:bg-white/5'
          }`}
        >
          <UploadIcon className="w-5 h-5" /> Upload .zip
        </button>
      </div>

      <div className="glass-container p-8 rounded-2xl">
        {mode === 'url' ? (
          <div>
            <label htmlFor="github-url" className="block text-sm font-medium text-gray-300 mb-1">
              Public Repository URL
            </label>
            <input
              type="url"
              id="github-url"
              value={userInput}
              onChange={handleUrlChange}
              className="w-full bg-primary border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-accent-pink focus:border-accent-pink transition"
              placeholder="https://github.com/username/repo-name"
              required
            />
          </div>
        ) : (
          <div>
            <label htmlFor="zip-upload" className="block text-sm font-medium text-gray-300 mb-1">
              Project .zip File
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-primary border-2 border-dashed border-gray-600 rounded-lg px-4 py-8 text-center cursor-pointer hover:border-accent-pink transition group"
            >
              <input
                type="file"
                id="zip-upload"
                ref={fileInputRef}
                className="hidden"
                accept=".zip"
                onChange={handleFileChange}
              />
              <UploadIcon className="w-8 h-8 mx-auto text-gray-500 group-hover:text-accent-pink transition" />
              <p className="mt-2 text-gray-400">
                {fileName ? <span className="text-white">{fileName}</span> : 'Click to browse or drag & drop'}
              </p>
            </div>
          </div>
        )}
        </div>
        
        {error && <p className="text-red-400 text-sm mt-4 text-center animate-fade-in">{error}</p>}

    </div>
  );
};

export default InputStep;
