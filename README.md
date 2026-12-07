# 📧 AI-Powered Cold Email Automation Tool

An AI-powered email automation platform designed to simplify personalized email creation and outreach. It combines a modern React frontend, a Node.js backend, and a dedicated AI backend to provide an integrated email generation workflow.

## 🚀 Project Overview

The AI Email Tool helps users streamline their email outreach process through an intelligent application architecture.

The project is divided into three independent modules:

- **Frontend:** Interactive user interface built with React.
- **Backend:** Authentication, application APIs, and database management.
- **AI Backend:** AI-powered processing and intelligent workflow orchestration.

## ✨ Key Features

- 🤖 AI-powered email generation and assistance.
- ✉️ Personalized email content generation.
- 🔐 Secure user authentication and authorization.
- 👤 User account management.
- 🗄️ MongoDB database integration.
- ⚡ REST API-based communication.
- 🧠 LangChain and LangGraph integration.
- 🔎 Tavily-powered web search integration.
- 🔌 MCP (Model Context Protocol) support.
- 🎨 Modern and responsive React interface.
- 🔄 Dedicated AI and application backend architecture.

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- Redux Toolkit
- React Redux
- React Router DOM
- Tailwind CSS 4
- Axios
- React Hook Form
- React Toastify

### Backend
- Node.js
- Express.js 5
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Cookie Parser
- Helmet
- Express Rate Limit
- Validator

### AI Backend
- Python
- FastAPI
- Uvicorn
- Pydantic
- LangChain
- LangGraph
- Groq
- Tavily
- MCP (Model Context Protocol)

## 🏗️ Project Architecture

```text
EmailTool/
│
├── Frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
|   ├── ........
│
├── Backend/
│   ├── src/
│   ├── package.json
│   └── .env
|   ├── ........
│
├── AI-Backend/
│   ├── main.py
│   ├── requirements.txt
│   └── .env
|   ├── ........
│
├── .gitignore
└── README.md
```

*Note: The directory tree above illustrates the main modules. Refer to the repository for the complete file structure.*

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Sachin6389/EmailTool.git

cd EmailTool
```

### 2. Setup Frontend

```bash
cd Frontend

npm install

npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

### 3. Setup Main Backend

Open another terminal:

```bash
cd Backend

npm install
```

Create a `.env` file and configure your database, authentication secrets, and application settings.

Start the development server:

```bash
npm run dev
```

For production:

```bash
npm start
```

### 4. Setup AI Backend

Open another terminal:

```bash
cd AI-Backend
```

Create and activate a Python virtual environment:

**Windows:**

```bash
python -m venv venv

venv\Scripts\activate
```

**Linux / macOS:**

```bash
python3 -m venv venv

source venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your AI service credentials and other required environment variables in `.env`.

Start the FastAPI server (adjust the module name if your application entry point differs):

```bash
uvicorn main:app --reload
```

## 🔑 Environment Configuration

Configure the following categories of environment variables in the appropriate backend `.env` files.

### Main Backend

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CORS_ORIGIN=http://localhost:5173
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
```

### AI Backend

```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

**Important:** These are example configuration names. Match them with the actual variable names used in your source code. Never commit real API keys, database credentials, or secrets.

## ▶️ Running the Complete Application

Run each service in a separate terminal:

| Service | Command | Default URL |
|---|---|---|
| Frontend | `npm run dev` | http://localhost:5173 |
| Main Backend | `npm run dev` | Check backend configuration |
| AI Backend | `uvicorn main:app --reload` | http://127.0.0.1:8000 |

## 🔄 Application Workflow

```text
       User
         |
         v
   React Frontend
         |
         v
   Node.js Backend
         |
         +-------> MongoDB
         |
         v
     AI Backend
         |
         v
   LangChain / LangGraph
         |
         +-------> Groq LLM
         |
         +-------> Tavily Search
         |
         +-------> MCP Tools
         |
         v
   AI-Generated Response
         |
         v
    React Frontend
```

## 🔒 Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Environment-based secret management.
- HTTP security headers using Helmet.
- API rate limiting.
- Input validation.

## 🔮 Future Improvements

- Advanced email personalization.
- Email campaign management.
- Email scheduling and automation.
- Email performance analytics.
- Contact and recipient management.
- AI-powered follow-up suggestions.
- Advanced multi-agent email workflows.

## 👨‍💻 Developer

**Sachin Gond**

- GitHub: [@Sachin6389](https://github.com/Sachin6389)
- LinkedIn: [Sachin Gond](https://www.linkedin.com/in/sachin-buildnex/)

## 📄 License

This project is licensed under the MIT License unless otherwise specified.

---

⭐ If you find this project useful, consider giving it a star on GitHub!

**Built with ❤️ by Sachin Gond**
