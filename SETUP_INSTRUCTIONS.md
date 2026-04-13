# 🚀 Setup Instructions

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install:
- React and React DOM
- Electron
- Tailwind CSS
- Lucide React (icons)
- node-fetch (for API calls)
- All dev dependencies

### 2. Run the Application

```bash
npm run dev
```

This command:
- Starts Vite dev server on port 5173
- Waits for Vite to be ready
- Launches Electron app

### 3. Use the Assistant

1. Press `Ctrl + Space` to open the assistant
2. Type your question
3. Press Enter or click "Ask"
4. **First-time users**: Wait 20-30 seconds for the free model to load
5. Enjoy your AI assistant!

## ✅ What's Working

- ✅ **Free AI Models** - Mistral 7B and Zephyr 7B (no API key needed)
- ✅ **Premium Models** - GPT-4o and GPT-4o Mini (requires OpenAI API key)
- ✅ **Voice Input** - Click microphone to speak your question
- ✅ **Draggable Window** - Drag from the top header bar
- ✅ **Global Shortcut** - Ctrl+Space to toggle
- ✅ **CORS Fixed** - API calls go through Electron main process

## 🔧 Technical Details

### How CORS Was Fixed

The app was getting "Failed to fetch" errors because browsers block cross-origin requests (CORS). 

**Solution**: API calls now go through Electron's main process using IPC (Inter-Process Communication):

1. **Renderer Process** (React app) → Sends request via `window.electronAPI.callAIAPI()`
2. **Main Process** (Electron) → Makes actual HTTP request (no CORS restrictions)
3. **Main Process** → Returns response to renderer

This is the proper way to handle external API calls in Electron apps.

### Architecture

```
┌─────────────────────────────────────┐
│   React App (Renderer Process)     │
│   - UI Components                   │
│   - User Input                      │
│   - Display Responses               │
└──────────────┬──────────────────────┘
               │ IPC
               ▼
┌─────────────────────────────────────┐
│   Electron Main Process             │
│   - Window Management               │
│   - Global Shortcuts                │
│   - API Calls (no CORS!)           │
└──────────────┬──────────────────────┘
               │ HTTP
               ▼
┌─────────────────────────────────────┐
│   External APIs                     │
│   - Hugging Face (Free)            │
│   - OpenAI (Premium)               │
└─────────────────────────────────────┘
```

## 🐛 Troubleshooting

### "npm install" fails
- Make sure you have Node.js v18+ installed
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

### App doesn't open
- Check if port 5173 is already in use
- Make sure Vite dev server started successfully
- Look for errors in the terminal

### "Model is loading" message
- This is normal for free models on first use
- Wait 20-30 seconds and try again
- Subsequent requests will be faster

### Still getting errors?
- Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) for detailed solutions
- Make sure you ran `npm install` to get all dependencies including `node-fetch`

## 📝 Notes

- The app uses Hugging Face's free inference API by default
- No API key required for free models
- First query takes 20-30 seconds (model loading)
- Subsequent queries are much faster (2-5 seconds)
- You can switch models anytime in settings

---

**Need help?** Check the other documentation files:
- [README.md](README.md) - Full project documentation
- [QUICK_START.md](QUICK_START.md) - Quick start guide
- [MODELS.md](MODELS.md) - AI models comparison
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Common issues and solutions
