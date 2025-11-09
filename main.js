const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let win;

function createWindow() {
    win = new BrowserWindow({
        width: 900,
        height: 600,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile('login.html');
}

app.whenReady().then(createWindow);

ipcMain.on('navigate-to-home', () => {
    win.loadFile('index.html');
});

ipcMain.on('navigate-to-login', () => {
    win.loadFile('login.html');
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
