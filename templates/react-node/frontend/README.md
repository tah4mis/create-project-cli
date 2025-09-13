# {{PROJECT_NAME}}

A modern React application built with Vite, TypeScript, and best practices.

## 🚀 Features

- ⚡ **Vite** - Lightning fast build tool
- ⚛️ **React 18** - Latest React with concurrent features
- 🔷 **TypeScript** - Type safety and better developer experience
- 🧪 **Jest & Testing Library** - Comprehensive testing setup
- 🎨 **ESLint & Prettier** - Code quality and formatting
- 🐳 **Docker** - Containerized deployment
- 📦 **Modern tooling** - Hot reload, source maps, and more

## 📁 Project Structure

```
{{PROJECT_NAME}}/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   ├── hooks/             # Custom React hooks
│   ├── utils/             # Utility functions
│   ├── assets/            # Images, icons, etc.
│   ├── App.tsx            # Main App component
│   ├── main.tsx           # Application entry point
│   └── index.css          # Global styles
├── tests/                 # Test files
├── Dockerfile             # Docker configuration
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

2. Start development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier

## 🧪 Testing

The project uses Jest and React Testing Library for testing:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🐳 Docker

Build and run with Docker:

```bash
# Build the image
docker build -t {{PROJECT_NAME_LOWER}} .

# Run the container
docker run -p 80:80 {{PROJECT_NAME_LOWER}}
```

## 📦 Deployment

The application can be deployed to any static hosting service:

- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop the `dist` folder
- **AWS S3**: Upload the `dist` folder contents
- **Docker**: Use the provided Dockerfile

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.
