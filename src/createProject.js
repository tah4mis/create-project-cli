const fs = require("fs-extra");
const path = require("path");
const ora = require("ora");
const chalk = require("chalk");

const { copyTemplate } = require("./templateManager");

/**
 * Creates a new project with the specified name and stack
 * @param {string} projectName - Name of the project
 * @param {string} stack - Technology stack to use
 */
async function createProject(projectName, stack) {
  const spinner = ora("Creating project...").start();
  
  try {
    // Check if directory already exists
    const projectPath = path.resolve(process.cwd(), projectName);
    if (await fs.pathExists(projectPath)) {
      throw new Error(`Directory "${projectName}" already exists`);
    }

    // Create project directory
    await fs.ensureDir(projectPath);
    spinner.text = "Setting up project structure...";

    // Copy template files
    await copyTemplate(stack, projectPath, projectName);
    
    spinner.succeed(chalk.green("Project created successfully!"));
  } catch (error) {
    spinner.fail(chalk.red("Failed to create project"));
    throw error;
  }
}

module.exports = { createProject };
