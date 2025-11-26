Code Review System

A full-stack web application designed to upload code, generate AI-based reviews, and manage review history.
This project contains a frontend (React) and a backend (Node.js + Express + MongoDB).

🚀 Features

Upload code files for review

AI-generated review summaries

View detailed reports

Store and fetch code reviews

Responsive UI

Secure API with MongoDB database

📁 Project Structure
Code-Review-System/
│
├── backend/      # Node.js + Express + MongoDB API
└── frontend/     # React application

🛠️ Tech Stack
Frontend

React

Axios

React Router

CSS

Backend

Node.js

Express

MongoDB + Mongoose

CORS

dotenv

📦 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/Sankalp85/Code-Review-System.git
cd Code-Review-System

🔧 Backend Setup
Install dependencies
cd backend
npm install

Create .env file
MONGO_URI=your_mongo_connection_string
PORT=5000

Start backend (development)
npm run dev


Backend will run at:

http://localhost:5000

💻 Frontend Setup
Install dependencies
cd ../frontend
npm install

Start frontend (development)
npm run dev


Frontend will run at (Vite default):

http://localhost:5173

🔌 Connecting Frontend & Backend

If needed, create a .env file in the frontend:

VITE_API_URL=http://localhost:5000


Or manually update your Axios calls to point to:

http://localhost:5000

📚 API Endpoints
Method	Endpoint	Description
POST	/api/reviews	Upload code & generate review
GET	/api/reviews	Fetch all saved reviews
GET	/api/reviews/:id	Fetch a specific review

*(Tell me if your actual endpoints differ — I can correct them.)

You said:
i also have used ollama
ChatGPT said:

Great! If your backend uses Ollama to generate code reviews (like ollama.run("llama3", prompt)), the README should clearly mention:

Ollama installation

Pulling required models

Starting Ollama service

Environment variables (if any)

How the backend connects to Ollama

Here is the updated final README (complete) including Ollama instructions.
👉 Copy EVERYTHING below into your README.md file.

Code Review System

A full-stack web application that allows users to upload code, generate AI-based code reviews using Ollama, and view stored review reports.
This project contains a frontend (React + Vite) and a backend (Node.js + Express + MongoDB + Ollama).

🚀 Features

Upload code files for review

AI-generated review using Ollama LLM models

View review history & detailed reports

Clean and responsive UI

Stores review data in MongoDB

📁 Project Structure
Code-Review-System/
│
├── backend/      # Node.js + Express + MongoDB + Ollama API
└── frontend/     # React (Vite)

🛠️ Tech Stack
Frontend

React (Vite)

Axios

React Router

CSS

Backend

Node.js

Express

MongoDB + Mongoose

Ollama (local LLM inference)

CORS

dotenv

⚙️ Ollama Setup (Required)
1️⃣ Install Ollama

Download from:
🔗 https://ollama.com/download

2️⃣ Pull the model you use

Example:

ollama pull llama3


Or any other model your project calls:

ollama pull codellama
ollama pull mistral

3️⃣ Start Ollama service

It usually runs automatically, but you can start manually:

ollama serve

4️⃣ Test if Ollama works
ollama run llama3 "Hello"

📦 Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/Sankalp85/Code-Review-System.git
cd Code-Review-System

🔧 Backend Setup
Install dependencies
cd backend
npm install

Create .env file
MONGO_URI=your_mongo_connection_string
PORT=5000
OLLAMA_MODEL=llama3   # or the model you use

Start backend
npm run dev


Backend runs at:

http://localhost:5000

🧠 How Backend Uses Ollama

Your backend likely uses something like:

import ollama from "ollama";

const response = await ollama.generate({
  model: process.env.OLLAMA_MODEL,
  prompt: userCode,
});


That’s why Ollama must be installed and the model must be pulled.

If you want, I can add this exact code snippet to the README once you show me your backend route.

💻 Frontend Setup
Install dependencies
cd ../frontend
npm install

Start frontend
npm run dev


Frontend runs at (Vite default):

http://localhost:5173

🔌 Connecting Frontend & Backend

If you use environment variables (recommended):

frontend/.env
VITE_API_URL=http://localhost:5000


Or manually configure Axios:

axios.get("http://localhost:5000/api/reviews");

📚 API Endpoints
Method	Endpoint	Description
POST	/api/reviews	Upload code, call Ollama, generate review
GET	/api/reviews	Fetch all saved reviews
GET	/api/reviews/:id	Fetch specific review

If your real route names differ, I can correct them.

📌 Future Enhancements

Export review as PDF

Support multiple file uploads

Multi-language code analysis

Authentication system

GitHub repo integration

🤝 Contributing

Pull requests are welcome.
For major changes, open an issue first to discuss the proposal.

📄 License

This project currently has no license. Add a LICENSE file if needed.
