Code Review System

A full-stack application that allows users to upload code, generate AI-based reviews using Ollama, and view saved review reports.
The project includes:

Frontend: React (Vite)

Backend: Node.js + Express + MongoDB + Ollama

✨ Features

Upload code files for review

Generate AI-based code reviews using Ollama models

View detailed review reports

Review history stored in MongoDB

Clean and responsive UI

Simple and fast development setup (Vite + Nodemon)

📁 Project Structure
Code-Review-System/
│
├── backend/        # Node.js + Express API + MongoDB + Ollama
└── frontend/       # React (Vite) client

🧠 Ollama Setup (Required)
1. Install Ollama

Download from:
https://ollama.com/download

2. Pull the model you want to use

Example:

ollama pull llama3

3. Start Ollama
ollama serve

4. Test
ollama run llama3 "Hello"

🔧 Backend Setup
Go to backend folder
cd backend
npm install

Create .env
MONGO_URI=your_mongo_connection
PORT=5000
OLLAMA_MODEL=llama3

Run backend
npm run dev


Runs at:

http://localhost:5000

💻 Frontend Setup
Go to frontend folder
cd ../frontend
npm install

Start frontend
npm run dev


Default Vite URL:

http://localhost:5173

🔌 Frontend ↔ Backend Connection

Create:

frontend/.env
VITE_API_URL=http://localhost:5000

📚 API Endpoints
Method	Endpoint	Description
POST	/api/reviews	Upload code + generate review using Ollama
GET	/api/reviews	Get all review records
GET	/api/reviews/:id	Get a single review
🚀 Future Improvements

Export reviews as PDF

Multi-file upload support

GitHub repository integration

Authentication system

📄 License

This project currently has no license. Add one if needed.
