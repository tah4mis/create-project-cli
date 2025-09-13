# Create Project CLI Tool

A minimal project scaffolding CLI tool for React, Express, and full-stack applications. Create modern web applications with just one command!

## Create Project CLI Aracı

React, Express ve tam yığın uygulamalar için minimal proje iskeleti CLI aracı. Sadece bir komutla modern web uygulamaları oluşturun!

## 🚀 Features

- ⚡ **Quick Setup** - Create projects in seconds
- 🔧 **Multiple Templates** - React, Express, and Full-stack options
- 📦 **Modern Stack** - TypeScript, ESLint, Prettier, Jest, Docker
- 🎨 **Best Practices** - Pre-configured with industry standards
- 🐳 **Docker Ready** - Containerized deployment included
- 🔄 **CI/CD Ready** - GitHub Actions workflows included

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/create-project-cli.git
cd create-project-cli

# Install dependencies
npm install

# Make it globally available
npm link
```

## 🛠️ Usage / Kullanım

### Command Line / Komut Satırı

```bash
# Create a React project / React projesi oluştur
create-project my-react-app --stack react

# Create an Express API / Express API oluştur
create-project my-api --stack express

# Create a full-stack app / Tam yığın uygulama oluştur
create-project my-fullstack --stack react-node

# Interactive mode / İnteraktif mod
create-project
```

### Interactive Mode

If you run the command without arguments, you'll be prompted to choose:

```bash
create-project
? What is your project name? my-awesome-app
? Which stack would you like to use? (Use arrow keys)
❯ React Frontend (Create React App + TypeScript)
  Express Backend (Node.js + TypeScript)
  Full Stack (React + Node.js)
```

## 🏗️ Available Templates

### 1. React Frontend (`--stack react`)
- ⚛️ React 18 with TypeScript
- 🛠️ Create React App
- 🧪 Jest + Testing Library
- 🎨 ESLint + Prettier
- 🐳 Docker support
- 📊 CI/CD pipeline

### 2. Express Backend (`--stack express`)
- 🚀 Express.js with TypeScript
- 🛡️ Security middleware (Helmet, CORS)
- 📊 Health checks
- 🧪 Jest + Supertest
- 🐳 Docker support
- 📊 CI/CD pipeline

### 3. Full Stack (`--stack react-node`)
- ⚛️ React frontend + Express backend
- 🔄 Concurrent development
- 🐳 Docker Compose
- 📊 Complete CI/CD pipeline
- 🚀 Production ready

## 📁 Project Structure

```
my-project/
├── src/                    # Source code
├── tests/                  # Test files
├── public/                 # Static assets
├── Dockerfile              # Docker configuration
├── docker-compose.yml      # Docker Compose (full-stack)
├── .github/workflows/      # CI/CD pipelines
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── .eslintrc.cjs          # ESLint config
├── .prettierrc            # Prettier config
└── README.md              # Project documentation
```

## 🚀 Quick Start

1. **Create a new project:**
   ```bash
   create-project my-awesome-app --stack react
   ```

2. **Navigate to your project:**
   ```bash
   cd my-awesome-app
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start development:**
   ```bash
   npm start
   ```

5. **Open your browser:**
   - React: http://localhost:3000
   - Express: http://localhost:3000
   - Full-stack: Frontend (3000) + Backend (3001)

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🐳 Docker

```bash
# Build Docker image
docker build -t my-app .

# Run with Docker
docker run -p 3000:3000 my-app

# Full-stack with Docker Compose
docker-compose up
```

## 🔧 Development

### Adding New Templates

1. Create a new template directory in `templates/`
2. Add your template files
3. Update the CLI options in `bin/index.js`
4. Test your template

### Template Structure

```
templates/my-template/
├── package.json
├── src/
├── tests/
├── Dockerfile
├── .github/workflows/
└── README.md
```

## 📊 CI/CD

Each template includes GitHub Actions workflows for:
- ✅ Linting and formatting
- 🧪 Running tests
- 🏗️ Building applications
- 🐳 Docker image building
- 📊 Code coverage reporting

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Create React App](https://create-react-app.dev/) for the React template
- [Express.js](https://expressjs.com/) for the backend template
- [TypeScript](https://www.typescriptlang.org/) for type safety
- [Jest](https://jestjs.io/) for testing
- [Docker](https://www.docker.com/) for containerization

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Review the example projects

---

**Happy coding! 🚀**
