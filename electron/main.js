const { app, BrowserWindow, globalShortcut, ipcMain, screen } = require("electron");
const path = require("path");

let win;

function createWindow() {
  // Get primary display dimensions
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width: screenWidth, height: screenHeight } = primaryDisplay.workAreaSize;
  
  // Set initial window size
  const windowWidth = 800;
  const windowHeight = 400;
  
  // Calculate top-center position
  const x = Math.floor((screenWidth - windowWidth) / 2);
  const y = 50; // 50px from top
  
  win = new BrowserWindow({
    width: windowWidth,
    height: windowHeight,
    x: x,
    y: y,
    minWidth: 400,
    minHeight: 300,
    frame: false,
    alwaysOnTop: true,
    transparent: true,
    resizable: true,
    skipTaskbar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  if (process.env.NODE_ENV === "development" || !app.isPackaged) {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  win.hide();

  win.on("blur", () => {
    if (!win.webContents.isDevToolsOpened()) {
      win.hide();
    }
  });
}

app.whenReady().then(() => {
  createWindow();

  globalShortcut.register("Control+Space", () => {
    if (win.isVisible()) {
      win.hide();
    } else {
      // Position at top-center when showing
      const primaryDisplay = screen.getPrimaryDisplay();
      const { width: screenWidth } = primaryDisplay.workAreaSize;
      const [currentWidth] = win.getSize();
      const x = Math.floor((screenWidth - currentWidth) / 2);
      const y = 50;
      
      win.setPosition(x, y);
      win.show();
      win.focus();
    }
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

ipcMain.handle("close-window", () => {
  if (win) {
    win.hide();
  }
});

ipcMain.handle("minimize-window", () => {
  if (win) {
    win.minimize();
  }
});

ipcMain.handle("call-ai-api", async (event, { provider, model, query, apiKey }) => {
  try {
    let apiUrl, headers, body;

    if (provider === "deepinfra") {
      // DeepInfra API - works without key but has rate limits
      // Add your own key for better limits: https://deepinfra.com
      apiUrl = "https://api.deepinfra.com/v1/openai/chat/completions";
      headers = {
        "Content-Type": "application/json",
      };
      // Add API key if provided for better rate limits
      if (apiKey) {
        headers["Authorization"] = `Bearer ${apiKey}`;
      }
      body = JSON.stringify({
        model: model,
        messages: [
          {
            role: "user",
            content: query
          }
        ],
        temperature: 0.7,
        max_tokens: 1024,
        stream: false
      });
    } else if (provider === "groq") {
      // Groq API - requires free API key from https://console.groq.com
      apiUrl = "https://api.groq.com/openai/v1/chat/completions";
      headers = {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      };
      body = JSON.stringify({
        model: model,
        messages: [
          {
            role: "user",
            content: query
          }
        ],
        temperature: 0.7,
        max_tokens: 1024,
        stream: false
      });
    } else if (provider === "openai") {
      apiUrl = "https://api.openai.com/v1/chat/completions";
      headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      };
      body = JSON.stringify({
        model: model,
        messages: [{ role: "user", content: query }],
        temperature: 0.7,
      });
    }

    const fetch = (await import("node-fetch")).default;
    const res = await fetch(apiUrl, {
      method: "POST",
      headers,
      body,
    });

    const data = await res.json();

    return {
      ok: res.ok,
      status: res.status,
      data: data,
    };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      error: error.message,
    };
  }
});
