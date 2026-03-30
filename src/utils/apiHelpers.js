const GEMINI_KEY = process.env.REACT_APP_GEMINI_KEY || "AIzaSyCPbH5V_h27kvSZMFhLmG5oYaRx2OSKrGw"; 
const BASE_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_KEY}`;

export const enhancePrompt = async (userInput) => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ 
          parts: [{ text: `Expand the following into a detailed 50-word AI image generation prompt. Focus on artistic style, lighting, and mood. Return ONLY the expanded text. User input: ${userInput}` }] 
        }]
      })
    });
    const data = await response.json();
    // Path: data.candidates[0].content.parts[0].text is the standard Gemini response path
    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    return aiText || userInput; 
  } catch (error) {
    console.error("Enhance failed:", error);
    return userInput; 
  }
};

export const analyzeImage = async (base64Data) => {
  try {
    const response = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: "Describe this image's subject and artistic style in 50 words so I can recreate it." },
            { inline_data: { mime_type: "image/jpeg", data: base64Data } }
          ]
        }]
      })
    });
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "Cinematic style variation";
  } catch (error) {
    return "Analysis failed";
  }
};

export const generateImage = (prompt) => {
  const cleanPrompt = encodeURIComponent(prompt.trim());
  const seed = Math.floor(Math.random() * 1000000);
  // Flux model via Pollinations
  return `https://gen.pollinations.ai/image/${cleanPrompt}?model=flux&width=1024&height=1024&seed=${seed}&nologo=true`;
};