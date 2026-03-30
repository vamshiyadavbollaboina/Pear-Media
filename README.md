AI Style Lab: Gemini-Powered Image Workflow
A sophisticated React application that bridges the gap between simple ideas and high-end AI art. This project uses Google Gemini 1.5 Flash for multimodal analysis and prompt engineering, and the Flux model for state-of-the-art image generation.

Core Workflows
1. Creative Studio (Text → Image)
Input: Enter a simple idea (e.g., "A cat in space").

Gemini Enhancement: The AI transforms your input into a 50-word "descriptive masterpiece" including specific lighting, camera angles, and artistic styles.

Generation: Uses the Flux model to render the enhanced prompt.

2. Style Lab (Image → Variation)
Vision Analysis: Upload any image. Gemini "sees" the subject, lighting, and style.

Recreation: The app generates a completely new image variation based on Gemini’s structural description of your original file.

Tech Stack
Framework: React (Functional Components & Hooks)

LLM/Vision: Google Gemini 1.5 Flash

Image Engine: Pollinations.ai (Flux Model)

Environment: Secure API handling via .env

Getting Started
Prerequisites
A Gemini API Key. Get one for free at Google AI Studio.

Installation
Clone the Repo:

Bash
git clone https://github.com/yourusername/gemini-style-lab.git
cd gemini-style-lab
Install Dependencies:

Bash
npm install
Setup Environment Variables:
Create a .env file in the root folder:

Code snippet
REACT_APP_GEMINI_KEY=your_gemini_api_key_here
Launch:

Bash
npm start
Architecture Overview
apiHelpers.js: Centralized logic for Google Gemini fetch requests. Handles both text-only prompts and inline_data for base64 image analysis.

WorkflowText.js: Manages the prompt engineering lifecycle (Input -> Enhance -> Approve -> Generate).

WorkflowImage.js: Handles file reading, base64 conversion, and vision-to-prompt logic.

Flux Integration: Image generation is handled via a dynamic URL constructor with randomized seeds to ensure unique variations every time.
