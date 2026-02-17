# Teacher Feedback System - Hackathon MVP

A generic MERN (React + Node/Express + LowDB) application for analyzing student assignments using AI.

## Prerequisites
- Node.js installed
- OpenAI API Key

## Setup Instructions

### 1. Server Setup
The backend handles file uploads, data persistence (local JSON), and AI integration.

1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - Rename `.env.example` to `.env`
   - Add your OpenAI API Key:
     ```
     OPENAI_API_KEY=sk-your-key-here
     ```
4. Start the server:
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:3000`.

### 2. Client Setup
The frontend is a React + Vite application with a premium dark-mode UI.

1. Open a new terminal and navigate to the client directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   Client runs on `http://localhost:5173`.

## Features
- **Dashboard**: View all assignments. Create new ones via the "New Assignment" button.
- **Assignment View**: Upload student submissions (CSV, PDF, Text).
- **AI Analysis**: Click "Generate Insights" to find common mistakes and performance trends using RAG (Retrieval Augmented Generation).

## Technologies
- **Frontend**: React, Vite, Lucide React, CSS Variables (Dark Theme)
- **Backend**: Express, Multer (Uploads), LowDB (JSON Database)
- **AI**: LangChain.js, OpenAI Embeddings & Chat Models
