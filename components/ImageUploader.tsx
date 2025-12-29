
import React, { useRef } from 'react';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  selectedImage: string | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, selectedImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div 
        onClick={triggerUpload}
        className={`relative aspect-square w-full rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${
          selectedImage 
            ? 'border-blue-500 bg-slate-800/50' 
            : 'border-slate-700 hover:border-blue-400 bg-slate-800/20 hover:bg-slate-800/40'
        }`}
      >
        {selectedImage ? (
          <>
            <img 
              src={selectedImage} 
              alt="Upload Preview" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="text-white font-medium bg-blue-600 px-4 py-2 rounded-full text-sm">
                Change Photo
              </span>
            </div>
          </>
        ) : (
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-cloud-arrow-up text-blue-400 text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-slate-200 mb-1">Upload Real Photo</h3>
            <p className="text-sm text-slate-400">Click to browse your device</p>
          </div>
        )}
      </div>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      <p className="text-xs text-slate-500 mt-3 italic text-center">
        Tip: High-resolution, clear portraits work best for identity preservation.
      </p>
    </div>
  );
};

export default ImageUploader;
