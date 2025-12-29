
import React, { useState, useCallback } from 'react';
import ImageUploader from './components/ImageUploader';
import InputGroup from './components/InputGroup';
import { transformImage } from './services/geminiService';
import { TransformationInputs } from './types';

const App: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [inputs, setInputs] = useState<TransformationInputs>({
    clothing: '',
    background: '',
    style: 'Photorealistic, high-end professional photography'
  });

  const handleTransform = async () => {
    if (!sourceImage) {
      setError("Please upload a base photo first.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const transformedUrl = await transformImage(sourceImage, inputs);
      setResultImage(transformedUrl);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  const resetAll = () => {
    setResultImage(null);
    setError(null);
  };

  const downloadResult = () => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = `kimi-morph-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-slate-800 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <i className="fa-solid fa-id-card text-white text-xl"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight">KimiMorph <span className="text-blue-400">AI</span></h1>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
            <span className="hover:text-white transition-colors cursor-default">Identity Preserved</span>
            <span className="hover:text-white transition-colors cursor-default">Photorealistic</span>
            <span className="hover:text-white transition-colors cursor-default">Gemini 2.5 Flash</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Input Panel */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500/10 text-blue-400 text-sm">1</span>
                The Base Photo
              </h2>
              <ImageUploader 
                selectedImage={sourceImage} 
                onImageSelect={(img) => {
                  setSourceImage(img);
                  resetAll();
                }} 
              />
            </div>

            <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/10 text-purple-400 text-sm">2</span>
                Transformation
              </h2>
              <InputGroup inputs={inputs} setInputs={setInputs} />
              
              <button
                disabled={isGenerating || !sourceImage}
                onClick={handleTransform}
                className={`w-full mt-10 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg ${
                  isGenerating 
                    ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:scale-[1.02] active:scale-[0.98] text-white shadow-blue-500/20'
                }`}
              >
                {isGenerating ? (
                  <>
                    <i className="fa-solid fa-spinner fa-spin"></i>
                    Generating Magic...
                  </>
                ) : (
                  <>
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                    Generate AI Persona
                  </>
                )}
              </button>

              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-center gap-3">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Result Panel */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-4 lg:p-8 h-full min-h-[500px] flex flex-col relative overflow-hidden group">
              {/* Background Glows */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-[100px] pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 blur-[100px] pointer-events-none"></div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 text-sm">3</span>
                    Final Result
                  </h2>
                  {resultImage && (
                    <button 
                      onClick={downloadResult}
                      className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                    >
                      <i className="fa-solid fa-download"></i>
                      Download
                    </button>
                  )}
                </div>

                <div className="flex-1 flex items-center justify-center bg-slate-950/50 rounded-3xl border border-slate-800/50 relative overflow-hidden">
                  {isGenerating ? (
                    <div className="text-center space-y-4">
                      <div className="relative">
                        <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <i className="fa-solid fa-brain text-blue-500 animate-pulse"></i>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <p className="text-slate-300 font-medium animate-pulse">Gemini is rendering your identity...</p>
                        <p className="text-slate-500 text-sm">Maintaining facial consistency and texture</p>
                      </div>
                    </div>
                  ) : resultImage ? (
                    <img 
                      src={resultImage} 
                      alt="Generated AI Persona" 
                      className="max-h-full max-w-full object-contain shadow-2xl animate-in fade-in zoom-in duration-700"
                    />
                  ) : (
                    <div className="text-center p-12">
                      <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-slate-800 rotate-3">
                        <i className="fa-regular fa-image text-slate-700 text-4xl"></i>
                      </div>
                      <p className="text-slate-400 font-medium">Your AI-generated portrait will appear here</p>
                      <p className="text-slate-600 text-sm mt-2 max-w-xs mx-auto">Upload a photo and describe your transformation to begin the generation process.</p>
                    </div>
                  )}
                </div>

                {resultImage && (
                  <div className="mt-6 p-6 bg-slate-950/40 rounded-2xl border border-slate-800/50">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                        <i className="fa-solid fa-shield-halved text-blue-400"></i>
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-200 text-sm">Identity Preservation Check</h4>
                        <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                          The model has been strictly instructed to maintain your biological features. 
                          The output retains original facial landmarks, skin details, and body geometry 
                          while applying the requested stylistic overlays.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </main>

      <footer className="py-8 px-6 border-t border-slate-800 bg-slate-950/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} KimiMorph AI. Built with Google Gemini 2.5.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Terms</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm flex items-center gap-2">
              <i className="fa-brands fa-github"></i>
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
