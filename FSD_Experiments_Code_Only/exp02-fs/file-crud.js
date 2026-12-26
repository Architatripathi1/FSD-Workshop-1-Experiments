const fs = require('fs').promises;

const fileName = 'notes.txt';

async function fileOperations() {
  try {
    // Create / Write file
    await fs.writeFile(fileName, 'FSD Workshop-I\n');
    console.log('File created.');

    // Read original content
    const originalData = await fs.readFile(fileName, 'utf-8');
    console.log('Original content:');
    console.log(originalData.trim());

    // Update / Append to file
    await fs.appendFile(fileName, 'Learning Node.js file system module.\n');

    // Read updated content
    const updatedData = await fs.readFile(fileName, 'utf-8');
    console.log('Updated content:');
    console.log(updatedData.trim());

    // Delete file
    await fs.unlink(fileName);
    console.log('File deleted.');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

fileOperations();
