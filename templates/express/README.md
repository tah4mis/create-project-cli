# {{PROJECT_NAME}}

A modern Express.js backend API built with TypeScript, featuring clean architecture and best practices.

## {{PROJECT_NAME}}

TypeScript ile oluşturulmuş, temiz mimari ve en iyi uygulamalara sahip modern bir Express.js backend API'si.

## 🚀 Features

- ⚡ **Express.js** - Fast, unopinionated web framework
- 🔷 **TypeScript** - Type safety and better developer experience
- 🛡️ **Security** - Helmet, CORS, and security best practices
- 🧪 **Jest & Supertest** - Comprehensive testing setup
- 🎨 **ESLint & Prettier** - Code quality and formatting
- 🐳 **Docker** - Containerized deployment
- 📊 **Health Checks** - Built-in health monitoring
- 🔄 **Hot Reload** - Development with nodemon

## 📁 Project Structure

```
{{PROJECT_NAME}}/
├── src/
│   ├── controllers/        # Request handlers
│   ├── services/          # Business logic
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── types/             # TypeScript type definitions
│   ├── __tests__/         # Test files
│   └── index.ts           # Application entry point
├── dist/                  # Compiled JavaScript (generated)
├── Dockerfile             # Docker configuration
├── docker-compose.yml     # Docker Compose setup
└── package.json           # Dependencies and scripts
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

4. The API will be available at [http://localhost:3000](http://localhost:3000)

## 📜 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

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

The project uses Jest and Supertest for testing:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🐳 Docker

### Build and run with Docker:

```bash
# Build the image
docker build -t {{PROJECT_NAME_LOWER}} .

# Run the container
docker run -p 3000:3000 {{PROJECT_NAME_LOWER}}
```

### Using Docker Compose:

```bash
# Start the application
docker-compose up

# Start in background
docker-compose up -d

# Stop the application
docker-compose down
```

## 🌍 Environment Variables

Create a `.env` file based on `.env.example`:

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

## 📦 Deployment

### Production Build

```bash
# Build the application
npm run build

# Start production server
npm start
```

### Docker Deployment

```bash
# Build production image
docker build -t {{PROJECT_NAME_LOWER}}:latest .

# Run production container
docker run -d -p 3000:3000 --name {{PROJECT_NAME_LOWER}} {{PROJECT_NAME_LOWER}}:latest
```

## 🔧 Development

### Adding New Routes

1. Create a new route file in `src/routes/`
2. Add the route to `src/routes/index.ts`
3. Create corresponding controller in `src/controllers/`
4. Add business logic in `src/services/`
5. Write tests in `src/__tests__/`

### Adding Middleware

1. Create middleware in `src/middleware/`
2. Import and use in `src/index.ts` or specific routes

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
