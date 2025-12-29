
import React from 'react';
import { TransformationInputs } from '../types';

interface InputGroupProps {
  inputs: TransformationInputs;
  setInputs: React.Dispatch<React.SetStateAction<TransformationInputs>>;
}

const InputGroup: React.FC<InputGroupProps> = ({ inputs, setInputs }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <i className="fa-solid fa-shirt text-blue-400"></i>
          Desired Clothing
        </label>
        <input
          type="text"
          name="clothing"
          value={inputs.clothing}
          onChange={handleChange}
          placeholder="e.g., A formal navy blue suit with a silk tie"
          className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <i className="fa-solid fa-mountain-sun text-emerald-400"></i>
          Desired Background
        </label>
        <input
          type="text"
          name="background"
          value={inputs.background}
          onChange={handleChange}
          placeholder="e.g., A futuristic Tokyo cityscape at night"
          className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
          <i className="fa-solid fa-camera text-purple-400"></i>
          Style or Theme
        </label>
        <input
          type="text"
          name="style"
          value={inputs.style}
          onChange={handleChange}
          placeholder="e.g., Moody cinematic lighting, shallow depth of field"
          className="w-full bg-slate-800/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all"
        />
      </div>
    </div>
  );
};

export default InputGroup;
