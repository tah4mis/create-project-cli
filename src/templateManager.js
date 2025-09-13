const fs = require("fs-extra");
const path = require("path");
const chalk = require("chalk");

/**
 * Copies template files to the project directory
 * @param {string} stack - Technology stack
 * @param {string} projectPath - Path where project will be created
 * @param {string} projectName - Name of the project
 */
async function copyTemplate(stack, projectPath, projectName) {
  const templatePath = path.join(__dirname, "..", "templates", stack);
  
  // Check if template exists
  if (!(await fs.pathExists(templatePath))) {
    throw new Error(`Template for stack "${stack}" not found`);
  }

  // Copy all template files
  await fs.copy(templatePath, projectPath);

  // Replace placeholders in files
  await replacePlaceholders(projectPath, projectName);
}

/**
 * Replaces placeholders in template files
 * @param {string} projectPath - Project directory path
 * @param {string} projectName - Project name
 */
async function replacePlaceholders(projectPath, projectName) {
  const files = await getFilesRecursively(projectPath);
  
  for (const file of files) {
    if (file.endsWith(".json") || file.endsWith(".js") || file.endsWith(".ts") || 
        file.endsWith(".tsx") || file.endsWith(".md") || file.endsWith(".yml") || 
        file.endsWith(".yaml") || file.endsWith(".dockerfile") || file.endsWith(".gitignore")) {
      
      let content = await fs.readFile(file, "utf8");
      
      // Replace placeholders
      content = content.replace(/{{PROJECT_NAME}}/g, projectName);
      content = content.replace(/{{PROJECT_NAME_LOWER}}/g, projectName.toLowerCase());
      content = content.replace(/{{PROJECT_NAME_UPPER}}/g, projectName.toUpperCase());
      
      await fs.writeFile(file, content);
    }
  }
}

/**
 * Recursively gets all files in a directory
 * @param {string} dir - Directory path
 * @returns {Promise<string[]>} Array of file paths
 */
async function getFilesRecursively(dir) {
  const files = [];
  const items = await fs.readdir(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = await fs.stat(fullPath);
    
    if (stat.isDirectory()) {
      const subFiles = await getFilesRecursively(fullPath);
      files.push(...subFiles);
    } else {
      files.push(fullPath);
    }
  }
  
  return files;
}

module.exports = { copyTemplate };
