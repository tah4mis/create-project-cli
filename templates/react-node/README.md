# {{PROJECT_NAME}}

A full-stack web application built with React frontend and Node.js backend, featuring modern development practices and deployment-ready configuration.

## {{PROJECT_NAME}}

React frontend ve Node.js backend ile oluşturulmuş, modern geliştirme uygulamaları ve dağıtıma hazır konfigürasyona sahip tam yığın web uygulaması.

## 🚀 Features

### Frontend (React)
- ⚡ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React with concurrent features
- 🔷 **TypeScript** - Type safety and better developer experience
- 🎨 **Modern UI** - Clean and responsive design

### Backend (Node.js)
- ⚡ **Express.js** - Fast, unopinionated web framework
- 🔷 **TypeScript** - Type safety and better developer experience
- 🛡️ **Security** - Helmet, CORS, and security best practices
- 📊 **Health Checks** - Built-in health monitoring

### Development & Deployment
- 🧪 **Jest & Testing Library** - Comprehensive testing setup
- 🎨 **ESLint & Prettier** - Code quality and formatting
- 🐳 **Docker** - Containerized deployment
- 🔄 **Hot Reload** - Development with hot reload for both frontend and backend
- 📦 **Concurrent Scripts** - Run frontend and backend simultaneously

## 📁 Project Structure

```
{{PROJECT_NAME}}/
├── frontend/               # React frontend application
│   ├── public/            # Static assets
│   ├── src/               # Source code
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions
│   │   └── ...
│   ├── package.json       # Frontend dependencies
│   └── ...
├── backend/               # Node.js backend API
│   ├── src/               # Source code
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   └── ...
│   ├── package.json       # Backend dependencies
│   └── ...
├── docker-compose.yml     # Docker Compose configuration
└── package.json           # Root package.json with scripts
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Quick Start

1. **Install all dependencies:**
```bash
npm run install:all
```

2. **Start development servers:**
```bash
npm run dev
```

This will start both frontend and backend servers:
- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:3000](http://localhost:3000)

### Manual Setup

If you prefer to set up each part separately:

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## 📜 Available Scripts

### Root Level Scripts
- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both frontend and backend for production
- `npm start` - Start production backend server
- `npm test` - Run tests for both frontend and backend
- `npm run lint` - Run linting for both frontend and backend
- `npm run format` - Format code for both frontend and backend
- `npm run install:all` - Install dependencies for all packages

### Frontend Scripts (in frontend/ directory)
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm test` - Run tests
- `npm run lint` - Run ESLint

### Backend Scripts (in backend/ directory)
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests

## 🔗 API Endpoints

### Health Check
- `GET /health` - Server health status

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Tests Separately
```bash
# Frontend tests
npm run test:frontend

# Backend tests
npm run test:backend

# Watch mode
npm run test:watch
```

## 🐳 Docker

### Development with Docker Compose
```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Stop all services
docker-compose down
```

### Production Build
```bash
# Build frontend
docker build -t {{PROJECT_NAME_LOWER}}-frontend ./frontend

# Build backend
docker build -t {{PROJECT_NAME_LOWER}}-backend ./backend

# Run with docker-compose
docker-compose up
```

## 🌍 Environment Variables

### Backend (.env)
```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend
The frontend automatically connects to the backend API. No additional configuration needed for development.

## 📦 Deployment

### Production Build
```bash
# Build everything
npm run build

# Start production server
npm start
```

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build
```

### Individual Deployment

#### Frontend (Static Hosting)
- Build: `cd frontend && npm run build`
- Deploy the `dist/` folder to any static hosting service

#### Backend (Server Deployment)
- Build: `cd backend && npm run build`
- Start: `cd backend && npm start`

## 🔧 Development

### Adding New Features

1. **Frontend Changes:**
   - Add components in `frontend/src/components/`
   - Add API calls in `frontend/src/utils/`
   - Update routes in `frontend/src/`

2. **Backend Changes:**
   - Add routes in `backend/src/routes/`
   - Add controllers in `backend/src/controllers/`
   - Add services in `backend/src/services/`

### API Integration

The frontend is configured to make API calls to the backend. Update the API base URL in your frontend code if needed.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
