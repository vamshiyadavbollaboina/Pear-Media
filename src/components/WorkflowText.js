import React, { useState } from 'react';
import { enhancePrompt } from '../utils/apiHelpers';

export default function WorkflowText({ onGenerate }) {
  const [input, setInput] = useState("");
  const [enhanced, setEnhanced] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEnhance = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const result = await enhancePrompt(input);
    setEnhanced(result); // This is where the AI text replaces your input
    setLoading(false);
  };

  return (
    <div className="workflow-box" style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
      <h3 style={{ marginBottom: '15px' }}>Creative Studio (Text)</h3>
      <textarea 
        placeholder="Simple idea (e.g., Robot in a garden)..." 
        value={input}
        onChange={(e) => setInput(e.target.value)} 
        style={{ width: '100%', minHeight: '80px', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
      />
      <button 
        style={{ background: '#5d5fef', color: '#fff', padding: '12px', borderRadius: '8px', cursor: 'pointer', border: 'none', width: '100%', margin: '15px 0', fontWeight: 'bold' }}
        onClick={handleEnhance}
        disabled={loading}
      >
        {loading ? "Engineering Prompt..." : "Enhance Prompt"}
      </button>

      {enhanced && (
        <div className="approval-area" style={{ marginTop: '10px' }}>
          <p style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>AI ENHANCED PROMPT:</p>
          <textarea 
            value={enhanced} 
            onChange={(e) => setEnhanced(e.target.value)} 
            style={{ width: '100%', minHeight: '100px', padding: '10px', borderRadius: '8px', border: '1px solid #b366ff', background: '#f9f5ff' }}
          />
          <button 
            style={{ background: '#b366ff', color: '#fff', padding: '12px', borderRadius: '8px', cursor: 'pointer', border: 'none', width: '100%', marginTop: '10px', fontWeight: 'bold' }}
            onClick={() => onGenerate(enhanced)}
          >
            Approve & Generate
          </button>
        </div>
      )}
    </div>
  );
}