# {{PROJECT_NAME}}

A modern React application built with Create React App, TypeScript, and best practices.

## {{PROJECT_NAME}}

Create React App, TypeScript ve en iyi uygulamalarla oluşturulmuş modern bir React uygulaması.

## 🚀 Features / Özellikler

- ⚡ **Create React App** - Lightning fast build tool / Hızlı build aracı
- ⚛️ **React 18** - Latest React with concurrent features / Eşzamanlı özelliklerle en son React
- 🔷 **TypeScript** - Type safety and better developer experience / Tip güvenliği ve daha iyi geliştirici deneyimi
- 🧪 **Jest & Testing Library** - Comprehensive testing setup / Kapsamlı test kurulumu
- 🎨 **ESLint & Prettier** - Code quality and formatting / Kod kalitesi ve formatlama
- 🐳 **Docker** - Containerized deployment / Konteynerli dağıtım
- 📦 **Modern tooling** - Hot reload, source maps, and more / Modern araçlar - Hot reload, source maps ve daha fazlası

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

## 🛠️ Getting Started / Başlangıç

### Prerequisites / Gereksinimler

- Node.js 18+ 
- npm or yarn

### Installation / Kurulum

1. Install dependencies / Bağımlılıkları yükleyin:
```bash
npm install
```

2. Start development server / Geliştirme sunucusunu başlatın:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser / Tarayıcınızda açın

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
