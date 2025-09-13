const { program } = require("commander");
const inquirer = require("inquirer");
const chalk = require("chalk");
const ora = require("ora");
const fs = require("fs-extra");
const path = require("path");

const { createProject } = require("../src/createProject");
const { showSuccessMessage } = require("../src/messages");

program
  .name("create-project")
  .description("A minimal project scaffolding CLI tool")
  .version("1.0.0");

program
  .argument("[project-name]", "Name of the project to create")
  .option("-s, --stack <stack>", "Technology stack (react, express, react-node)")
  .action(async (projectName, options) => {
    try {
      let name = projectName;
      let stack = options.stack;

      // If no arguments provided, enter interactive mode
      if (!name && !stack) {
        const answers = await inquirer.prompt([
          {
            type: "input",
            name: "projectName",
            message: "What is your project name?",
            validate: (input) => {
              if (!input.trim()) {
                return "Project name is required";
              }
              if (!/^[a-zA-Z0-9-_]+$/.test(input)) {
                return "Project name can only contain letters, numbers, hyphens, and underscores";
              }
              return true;
            },
          },
          {
            type: "list",
            name: "stack",
            message: "Which stack would you like to use?",
            choices: [
              {
                name: "React Frontend (Vite + TypeScript)",
                value: "react",
              },
              {
                name: "Express Backend (Node.js + TypeScript)",
                value: "express",
              },
              {
                name: "Full Stack (React + Node.js)",
                value: "react-node",
              },
            ],
          },
        ]);
        name = answers.projectName;
        stack = answers.stack;
      }

      // Validate required parameters
      if (!name) {
        console.error(chalk.red("Error: Project name is required"));
        process.exit(1);
      }

      if (!stack) {
        console.error(chalk.red("Error: Stack is required"));
        process.exit(1);
      }

      // Validate stack
      const validStacks = ["react", "express", "react-node"];
      if (!validStacks.includes(stack)) {
        console.error(
          chalk.red(
            `Error: Invalid stack "${stack}". Valid options are: ${validStacks.join(", ")}`
          )
        );
        process.exit(1);
      }

      // Create the project
      await createProject(name, stack);
      showSuccessMessage(name, stack);
    } catch (error) {
      console.error(chalk.red("Error:"), error.message);
      process.exit(1);
    }
  });

program.parse();
