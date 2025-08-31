const { app, BrowserWindow } = require("electron");
const path = require("path");
const fs = require("fs");

// Enable experimental features for Web Serial API
app.commandLine.appendSwitch('enable-experimental-web-platform-features');

// Keep a global reference to the window object
let mainWindow = null;

function logError(error) {
  const logPath = path.join(__dirname, "error.log");
  const errorMessage = `[${new Date().toISOString()}] ${error.stack || error}\n`;
  fs.appendFileSync(logPath, errorMessage);
}

function createWindow() {
  try {
    console.log("Creating main window...");
    mainWindow = new BrowserWindow({
      width: 1200,
      height: 800,
      webPreferences: {
        nodeIntegration: false,      // Disable for security
        contextIsolation: true,      // Enable for security
        enableRemoteModule: false,   // Disable for security
        webSecurity: false,          // Required for hardware access (USB, Serial)
        // Note: webSecurity: false is needed for some hardware access APIs
      }
    });

    // Load Ionic build output from www directory
    mainWindow.loadFile(path.join(__dirname, "www", "index.html"));

    // Open DevTools for debugging
    mainWindow.webContents.openDevTools();
    console.log("Main window created and loading file.");

    // Prevent window from being garbage collected
    mainWindow.on('closed', () => {
      mainWindow = null;
    });
  } catch (error) {
    console.error("Error creating window:", error);
    logError(error);
  }
}

app.whenReady().then(() => {
  try {
    console.log("App is ready.");
    createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  } catch (error) {
    console.error("Error during app ready:", error);
    logError(error);
  }
});

// Don't quit the app when all windows are closed on Windows
app.on("window-all-closed", () => {
  console.log("All windows closed - keeping app running on Windows");
  // Keep the app running even when all windows are closed
  // This allows the app to reopen windows when needed
});
