const chalk = require("chalk");

/**
 * Shows success message with next steps
 * @param {string} projectName - Name of the created project
 * @param {string} stack - Technology stack used
 */
function showSuccessMessage(projectName, stack) {
  console.log();
  console.log(chalk.green.bold("🎉 Project created successfully!"));
  console.log();
  console.log(chalk.cyan("Next steps:"));
  console.log(chalk.white(`  cd ${projectName}`));
  
  switch (stack) {
    case "react":
      console.log(chalk.white("  npm install"));
      console.log(chalk.white("  npm run dev"));
      console.log();
      console.log(chalk.yellow("Your React app will be available at http://localhost:5173"));
      break;
      
    case "express":
      console.log(chalk.white("  npm install"));
      console.log(chalk.white("  npm run dev"));
      console.log();
      console.log(chalk.yellow("Your Express server will be available at http://localhost:3000"));
      break;
      
    case "react-node":
      console.log(chalk.white("  # Install dependencies for both frontend and backend"));
      console.log(chalk.white("  npm install"));
      console.log(chalk.white("  cd frontend && npm install"));
      console.log(chalk.white("  cd ../backend && npm install"));
      console.log();
      console.log(chalk.white("  # Start both frontend and backend"));
      console.log(chalk.white("  npm run dev"));
      console.log();
      console.log(chalk.yellow("Frontend: http://localhost:5173"));
      console.log(chalk.yellow("Backend: http://localhost:3000"));
      break;
  }
  
  console.log();
  console.log(chalk.gray("Happy coding! 🚀"));
}

module.exports = { showSuccessMessage };
