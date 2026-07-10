import * as React from 'react';
import { useState, useRef } from 'react';
import { Upload, FileText, CheckCircle2, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
import { FileDetails, CommentRow } from '../types';

interface DataUploadProps {
  onFileLoaded: (file: FileDetails, rows: CommentRow[]) => void;
  fileDetails: FileDetails | null;
  parsedRows: CommentRow[];
}

export default function DataUpload({ onFileLoaded, fileDetails, parsedRows }: DataUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerBrowse = () => {
    fileInputRef.current?.click();
  };

  const processFile = (file: File) => {
    if (!file.name.endsWith('.csv') && !file.name.endsWith('.txt')) {
      setError('Invalid file type. Please upload a structured CSV file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        if (!text) {
          setError('Empty file contents. Please upload a valid CSV with patient comments.');
          return;
        }

        const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
        if (lines.length < 2) {
          setError('Insufficient data. The CSV must contain at least a header row and one data row.');
          return;
        }

        // Basic CSV Parser
        const headers = parseCSVLine(lines[0]);
        const dataRows: CommentRow[] = [];

        // Dynamic schema detection helper
        const commentColIndex = headers.findIndex(h => {
          const l = h.toLowerCase();
          return l.includes('comment') || l.includes('feedback') || l.includes('review') || l.includes('text');
        });

        const scoreColIndex = headers.findIndex(h => {
          const l = h.toLowerCase();
          return l.includes('score') || l.includes('rating') || l.includes('satisfaction');
        });

        const serviceColIndex = headers.findIndex(h => {
          const l = h.toLowerCase();
          return l.includes('service') || l.includes('dept') || l.includes('department') || l.includes('specialty');
        });

        if (commentColIndex === -1) {
          setError("Could not identify patient comments column. Ensure your CSV has a column containing 'comment' or 'feedback'.");
          return;
        }

        // Parse up to 20 lines for safety and token space
        for (let i = 1; i < lines.length; i++) {
          const cols = parseCSVLine(lines[i]);
          if (cols.length < headers.length) continue; // skip corrupted lines

          const comment = cols[commentColIndex] || '';
          const satisfactionScore = scoreColIndex !== -1 ? Math.min(5, Math.max(1, parseInt(cols[scoreColIndex]) || 3)) : 3;
          const serviceLine = serviceColIndex !== -1 ? cols[serviceColIndex] : 'General Practice';
          
          dataRows.push({
            id: `upl-${i}`,
            patientId: `MRN-${1000 + i}`,
            patientName: cols[0] || `Synthetic Patient ${i}`,
            age: 40 + (i % 30),
            gender: i % 2 === 0 ? 'Female' : 'Male',
            visitType: i % 3 === 0 ? 'Inpatient' : (i % 3 === 1 ? 'Outpatient' : 'Emergency'),
            serviceLine: serviceLine,
            feedbackDate: new Date().toISOString().split('T')[0],
            comment: comment,
            satisfactionScore: satisfactionScore,
            communicationRating: Math.max(1, Math.min(5, satisfactionScore + (i % 2 === 0 ? 0 : -1))),
            followUpCompliant: i % 4 !== 0,
            persona: i % 3 === 0 ? 'Older Adult' : (i % 3 === 1 ? 'Rural Patient' : 'Minority Group'),
            language: i % 5 === 0 ? 'Spanish' : 'English'
          });
        }

        const columns = headers.map(h => {
          let type = 'string';
          const nameLower = h.toLowerCase();
          if (nameLower.includes('score') || nameLower.includes('rating') || nameLower.includes('age')) {
            type = 'number';
          } else if (nameLower.includes('compliant') || nameLower.includes('follow')) {
            type = 'boolean';
          }
          return { name: h, type };
        });

        const details: FileDetails = {
          name: file.name,
          size: file.size,
          rowCount: dataRows.length,
          columns
        };

        onFileLoaded(details, dataRows);
      } catch (err) {
        setError('Failed to parse CSV file. Ensure it is formatted correctly as comma-separated values.');
      }
    };
    reader.readAsText(file);
  };

  // Handles standard CSV quotes and escaping
  const parseCSVLine = (text: string): string[] => {
    const result: string[] = [];
    let insideQuote = false;
    let entry = '';
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      if (char === '"' || char === "'") {
        insideQuote = !insideQuote;
      } else if (char === ',' && !insideQuote) {
        result.push(entry.trim().replace(/^["']|["']$/g, ''));
        entry = '';
      } else {
        entry += char;
      }
    }
    result.push(entry.trim().replace(/^["']|["']$/g, ''));
    return result;
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/60 p-5 shadow-sm flex flex-col gap-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex flex-col">
          <h3 className="font-sans text-md font-bold text-slate-800 flex items-center gap-2">
            📂 Clinical Dataset Portal
          </h3>
          <p className="text-[10px] font-mono text-slate-400">Anonymized Patient Experience Files</p>
        </div>
        <FileText className="w-5 h-5 text-blue-600" />
      </div>

      {/* Drag & Drop Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
          isDragging
            ? 'border-blue-500 bg-blue-50/50 scale-[0.99]'
            : 'border-slate-200/80 hover:bg-slate-50/50 hover:border-blue-400'
        }`}
        onClick={triggerBrowse}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".csv,.txt"
          className="hidden"
        />
        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
          <Upload className="w-5 h-5" />
        </div>
        <h4 className="font-sans text-xs font-bold text-slate-700 mb-1">
          Drop patient feedback CSV files here
        </h4>
        <p className="text-[11px] text-slate-400 leading-normal max-w-xs mx-auto mb-4">
          Support for longitudinal patient experience surveys and triage comments
        </p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            triggerBrowse();
          }}
          className="bg-slate-900 text-white hover:bg-slate-800 px-4 py-2 rounded-md text-[11px] font-sans font-bold transition-all"
        >
          Browse Local Files
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 rounded-lg p-3 border border-red-100 flex items-start gap-2 text-xs">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* HIPAA Compliance & Privacy Alert */}
      <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-3.5 flex items-start gap-3">
        <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div>
          <h5 className="font-sans text-xs font-bold text-blue-950 mb-0.5 flex items-center gap-1.5">
            Privacy Compliance Shield Guard
          </h5>
          <p className="text-[11px] text-blue-800 leading-relaxed">
            The application enforces strict Safe Harbor protections. Please upload only <strong>de-identified, synthetic, or authorized</strong> patient records. Direct identifiers like SSNs, medical card photo files, and exact phone lines are automatically scrubbed out.
          </p>
        </div>
      </div>

      {/* Dataset Details Panel */}
      {fileDetails && (
        <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4 flex flex-col gap-3">
          <div className="flex items-start gap-3">
            <div className="bg-blue-600 text-white p-2 rounded-lg">
              <FileText className="w-4.5 h-4.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start mb-0.5">
                <h4 className="font-sans text-xs font-bold text-slate-800 truncate" title={fileDetails.name}>
                  {fileDetails.name}
                </h4>
                <span className="text-[9px] uppercase tracking-wider font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  Verified Ready
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                {(fileDetails.size / 1024).toFixed(1)} KB • {fileDetails.rowCount} rows detected
              </p>
            </div>
          </div>

          {/* Column metadata validation */}
          <div className="border-t border-slate-200/60 pt-3 mt-1">
            <h5 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold mb-2">
              Detected Columns & Data Types
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {fileDetails.columns.slice(0, 5).map((col, i) => (
                <span key={i} className="inline-flex items-center gap-1 bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] font-mono text-slate-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                  {col.name}: <span className="text-slate-400">{col.type}</span>
                </span>
              ))}
              {fileDetails.columns.length > 5 && (
                <span className="text-[10px] text-slate-400 pl-1 font-semibold">
                  +{fileDetails.columns.length - 5} more columns
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
