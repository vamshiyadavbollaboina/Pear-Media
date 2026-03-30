import React from 'react';

const ImageCard = ({ src }) => {
  const handleDownload = async () => {
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      // This sets the filename for the download
      link.download = `pearmedia-gen-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      // Fallback: Just open in new tab if blob fails
      window.open(src, '_blank');
    }
  };

  if (!src) return null;

  return (
    <div className="image-card" style={{ marginTop: '2rem', textAlign: 'center' }}>
      <img 
        src={src} 
        alt="AI Result" 
        style={{ width: '100%', borderRadius: '12px', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }} 
      />
      <button 
        onClick={handleDownload} 
        className="btn-alt" 
        style={{ marginTop: '1rem', width: 'auto', padding: '10px 20px' }}
      >
        Download High-Res Image
      </button>
    </div>
  );
};

export default ImageCard;