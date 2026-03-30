import React, { useState } from 'react';
import Navbar from './components/Navbar';
import WorkflowText from './components/WorkflowText';
import WorkflowImage from './components/WorkflowImage';
import ImageCard from './components/ImageCard';
import { generateImage } from './utils/apiHelpers';
import './App.css';

function App() {
  const [finalSrc, setFinalSrc] = useState("");
  const [isGen, setIsGen] = useState(false);

  const triggerGen = (prompt) => {
    setIsGen(true);
    setFinalSrc(generateImage(prompt));
    setTimeout(() => setIsGen(false), 2000); // UI delay for feel
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="studio-grid">
        <WorkflowText onGenerate={triggerGen} />
        <WorkflowImage onGenerate={triggerGen} />
      </div>
      <ImageCard src={finalSrc} loading={isGen} />
    </div>
  );
}
export default App;