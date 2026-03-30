```markdown
# Pear Media AI Prototype 

A responsive web application that integrates **AI-powered text enhancement and image generation workflows** using free APIs.

---

## Overview

This project demonstrates two intelligent workflows:

### Workflow A – Creative Studio (Text)
- User enters a simple prompt
- AI enhances it into a detailed, descriptive prompt
- User reviews and approves
- Image is generated from the final prompt

### Workflow B – Style Lab (Image)
- User uploads an image
- AI analyzes subject, lighting, and artistic style
- Generates a new variation based on the analysis

---

## Tech Stack

- **Frontend:** React.js
- **AI Model (Text + Vision):** Google Gemini API
- **Image Generation:** Pollinations (Flux Model - Free)
- **Styling:** CSS / Inline styles

---

## Project Structure

```

pearmedia-ai-prototype/
├── .env
├── .gitignore
├── README.md
├── package.json
└── src/
├── App.js
├── App.css
├── components/
│ ├── Navbar.js
│ ├── WorkflowText.js
│ ├── WorkflowImage.js
│ └── ImageCard.js
└── utils/
├── apiHelpers.js
└── constants.js

````

---

## Setup Instructions

### Clone the Repository

```bash
git clone https://github.com/your-username/pearmedia-ai-prototype.git
cd pearmedia-ai-prototype
````

---

### Install Dependencies

```bash
npm install
```
### Run the Application

```bash
npm start
```

Open:

```
http://localhost:3000
```

---

##  How It Works

### Text Workflow

1. Enter a simple prompt
   Example:

   ```
   Robot in a garden
   ```

2. Click **Enhance Prompt**

3. AI transforms it into:

   ```
   A futuristic humanoid robot standing in a lush green garden, surrounded by blooming flowers, soft sunlight filtering through leaves, cinematic wide-angle shot, hyper-realistic style
   ```

4. Click **Approve & Generate**

---

### Image Workflow

1. Upload an image

2. AI analyzes:

   * Main subject
   * Lighting
   * Artistic style

3. Example output:

   ```
   A city street at night with neon lights, cyberpunk style, dramatic lighting
   ```

4. Click **Generate Variation**

---

## APIs Used

### 1. Google Gemini API

* Text enhancement
* Image analysis (vision)

### 2. Pollinations API (Free)

* Image generation
---

## Features

✔ Prompt Engineering using AI
✔ Image Generation (No cost)
✔ Image Analysis (Vision AI)
✔ Human-in-the-loop approval
✔ Clean UI with two workflows

------
