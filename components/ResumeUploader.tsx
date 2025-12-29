'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { parseResume } from '../utils/parseResume';
import { analyzeResume } from '../utils/analyzeResume';
import { generatePDF } from '../utils/generatePDF';

const ResumeUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [analysis, setAnalysis] = useState<{skills: string[], experience: string[], education: string[], summary?: string} | null>(null);
  const [error, setError] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError('');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      setFile(files[0]);
      setError('');
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleSubmit = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setError('');
    setAnalysis(null);

    try {
      const text = await parseResume(file);
      if (!text) throw new Error('Failed to parse resume');
      const result = await analyzeResume(text);
      setAnalysis(result);
    } catch (err) {
      setError('Failed to analyze resume. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  const downloadPDF = () => {
    if (!analysis) return;
    generatePDF(analysis);
  };

  return (
    <div className="w-full max-w-4xl">
      <div
        className={`mb-4 p-4 border-2 border-dashed rounded-lg transition-colors ${
          dragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          accept=".pdf,.docx"
          onChange={handleFileChange}
          className="hidden"
          id="file-upload"
        />
        <label htmlFor="file-upload" className="cursor-pointer text-center block">
          <p className="text-gray-600">Drag and drop your resume here or click to select</p>
        </label>
      </div>
      {file && <p className="mb-4 text-gray-700 text-center">Selected: {file.name}</p>}
      {error && <p className="mb-4 text-red-500 text-center">{error}</p>}
      <motion.button
        onClick={handleSubmit}
        disabled={isAnalyzing}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg p-3 w-full mb-4"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isAnalyzing ? 'Analyzing Resume...' : 'Analyze Resume'}
      </motion.button>
      {analysis && (
        <div className="mb-6">
          <motion.div
            className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-bold mb-2 text-blue-900">Resume Summary</h3>
            <p className="text-blue-800">{analysis.summary}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.div
            className="bg-white shadow-lg rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-bold mb-2 text-gray-900">Skills</h3>
            <ul className="list-disc list-inside">
              {analysis.skills.map((skill, i) => <li key={i} className="text-gray-700">{skill}</li>)}
            </ul>
            <button onClick={() => copyToClipboard(analysis.skills.join(', '))} className="mt-2 text-blue-500">Copy</button>
          </motion.div>
          <motion.div
            className="bg-white shadow-lg rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-bold mb-2 text-gray-900">Experience</h3>
            <ul className="list-disc list-inside">
              {analysis.experience.map((exp, i) => <li key={i} className="text-gray-700">{exp}</li>)}
            </ul>
            <button onClick={() => copyToClipboard(analysis.experience.join('\n'))} className="mt-2 text-blue-500">Copy</button>
          </motion.div>
          <motion.div
            className="bg-white shadow-lg rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="font-bold mb-2 text-gray-900">Education</h3>
            <ul className="list-disc list-inside">
              {analysis.education.map((edu, i) => <li key={i} className="text-gray-700">{edu}</li>)}
            </ul>
            <button onClick={() => copyToClipboard(analysis.education.join('\n'))} className="mt-2 text-blue-500">Copy</button>
          </motion.div>
        </div>

        <motion.button
          onClick={downloadPDF}
          className="mt-4 bg-green-600 hover:bg-green-700 text-white rounded-lg p-3 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Download Analysis as PDF
        </motion.button>
        </div>
      )}
    </div>
  );
};

export default ResumeUploader;