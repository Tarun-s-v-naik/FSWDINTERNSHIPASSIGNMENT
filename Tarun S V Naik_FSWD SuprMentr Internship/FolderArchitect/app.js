const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'project');

const folders = [
    'src',
    'assets/images',
    'assets/styles',
    'components',
    'docs'
];

// Create folders safely
function createFolders() {
    folders.forEach(folder => {
        const dirPath = path.join(baseDir, folder);

        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log(`✅ Created folder: ${dirPath}`);
        } else {
            console.log(`⚠️ Folder already exists: ${dirPath}`);
        }
    });
}

// Create files safely
function createFiles() {
    const indexPath = path.join(baseDir, 'src', 'index.js');
    const readmePath = path.join(baseDir, 'README.txt');

    if (!fs.existsSync(indexPath)) {
        fs.writeFileSync(indexPath, `console.log("Hello from Folder Architect!");`);
        console.log("✅ index.js created");
    } else {
        console.log("⚠️ index.js already exists");
    }

    if (!fs.existsSync(readmePath)) {
        fs.writeFileSync(readmePath, `Folder Architect Project using Node.js`);
        console.log("✅ README.txt created");
    } else {
        console.log("⚠️ README.txt already exists");
    }
}

// Main
function init() {
    if (!fs.existsSync(baseDir)) {
        fs.mkdirSync(baseDir);
    }

    createFolders();
    createFiles();

    console.log("\n🎯 Done! Folder structure is ready.");
}

init();