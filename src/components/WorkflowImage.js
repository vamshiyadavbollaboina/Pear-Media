import React, { useState } from 'react';
import { analyzeImage } from '../utils/apiHelpers';

export default function WorkflowImage({ onGenerate }) {
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);

    const reader = new FileReader();
    reader.onloadend = async () => {
      setLoading(true);
      const base64 = reader.result.split(',')[1];
      const result = await analyzeImage(base64);
      setAnalysis(result); // This replaces the default text with real AI analysis
      setLoading(false);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="workflow-box" style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginBottom: '15px' }}>Style Lab (Image)</h3>
      <div style={{ marginBottom: '15px' }}>
        <input type="file" onChange={handleUpload} id="file-upload" style={{ display: 'none' }} />
        <label htmlFor="file-upload" style={{ background: '#eee', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', border: '1px solid #ccc' }}>
          Choose File
        </label>
        <span style={{ marginLeft: '10px', fontSize: '13px', color: '#666' }}>{fileName || "No file chosen"}</span>
      </div>
      
      {loading && <p style={{ color: '#5d5fef', fontWeight: 'bold' }}>Analyzing Vision...</p>}
      
      {analysis && !loading && (
        <div className="approval-area" style={{ marginTop: '15px' }}>
          <p style={{ fontSize: '14px', lineHeight: '1.5', background: '#f0f0f0', padding: '10px', borderRadius: '8px' }}>
            <strong>AI Analysis:</strong> {analysis}
          </p>
          <button 
            style={{ background: '#b366ff', color: '#fff', padding: '12px', borderRadius: '8px', cursor: 'pointer', border: 'none', width: '100%', marginTop: '10px', fontWeight: 'bold' }}
            onClick={() => onGenerate(analysis)}
          >
            Generate Variation
          </button>
        </div>
      )}
    </div>
  );
}