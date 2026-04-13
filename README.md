# 🚀 Floating Desktop Assistant

A beautiful, AI-powered floating desktop assistant built with Electron, React, and Tailwind CSS. Get instant AI answers and use voice input without opening your browser.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

## ✨ Features

- 🎯 **Always on Top** - Floats above all applications
- 🖱️ **Draggable** - Move the window anywhere on your screen
- ⌨️ **Text Input** - Type your questions naturally
- 🎤 **Voice Input** - Speak your queries using Web Speech API
- 🤖 **Multiple AI Models** - Free models (Groq) + Premium (OpenAI)
- ✨ **FREE to Use** - Default model requires NO API key!
- ⚡ **Global Shortcut** - Toggle with `Ctrl + Space`
- 🎨 **Modern UI** - Beautiful glassmorphism design with Tailwind CSS
- 🔒 **Secure** - API keys stored locally
- 💨 **Fast** - Instant responses without browser overhead
- 🛡️ **Smart Error Handling** - Clear messages for API issues

## 🛠️ Tech Stack

- **Desktop Framework**: Electron.js
- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **AI Models**: 
  - Groq (Free - Llama 3.1 70B, Mixtral 8x7B, Gemma 2 9B)
  - OpenAI (GPT-4o, GPT-4o-mini)

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- ~~OpenAI API Key~~ **NOT REQUIRED!** (Free models work out of the box)
- OpenAI API Key (Optional - only for GPT-4o models) ([Get one here](https://platform.openai.com/api-keys))

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd floating-desktop-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the application**
   ```bash
   npm run dev
   ```

4. **Start Using! (No Setup Required)**
   - Press `Ctrl + Space` to open the assistant
   - The default **Llama 3.1 70B (Free)** model is ready to use!
   - Just type your question and press Enter
   - Responses are fast (usually 1-3 seconds)!

5. **Optional: Switch Models**
   - Click the Settings icon (⚙️)
   - Choose from available models:
     - **Llama 3.1 70B (Free)** ✨ - No API key needed
     - **Mixtral 8x7B (Free)** ✨ - No API key needed
     - **Gemma 2 9B (Free)** ✨ - No API key needed
     - **GPT-4o Mini** - Requires OpenAI API key
     - **GPT-4o** - Requires OpenAI API key
   - Enter API key only if using OpenAI models
   - Click "Save Settings"

## 🎮 Usage

### Keyboard Shortcuts

- `Ctrl + Space` - Toggle assistant window
- `Enter` - Send query
- `Esc` - Close window (when focused)

### Voice Input

1. Click the microphone icon 🎤
2. Speak your question
3. The text will automatically populate
4. Press "Ask" or hit Enter

### Text Input

1. Type your question in the input field
2. Press Enter or click "Ask"
3. Get instant AI responses

### Moving the Window

1. Click and hold the top header bar (with the grip icon)
2. Drag the window to your desired position
3. Release to place it anywhere on your screen

## 🏗️ Project Structure

```
floating-desktop-assistant/
├── electron/
│   ├── main.js          # Electron main process
│   └── preload.js       # Preload script for IPC
├── src/
│   ├── App.jsx          # Main React component
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles + Tailwind
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## 🎨 UI Features

- **Glassmorphism Design** - Modern frosted glass effect
- **Smooth Animations** - Polished micro-interactions
- **Dark Theme** - Easy on the eyes
- **Responsive Layout** - Adapts to content
- **Loading States** - Clear feedback during AI processing
- **Error Handling** - Helpful error messages

## 🔐 Security

- API keys are stored in browser's localStorage
- No data is sent to external servers except OpenAI
- Transparent about all network requests
- Context isolation enabled in Electron

## 🚀 Future Enhancements

### Phase 2
- [ ] Chat history
- [ ] Multiple AI models support
- [ ] Custom themes
- [ ] Keyboard navigation
- [ ] Response formatting (markdown support)

### Phase 3
- [ ] Clipboard integration
- [ ] Screenshot analysis
- [ ] Code detection and syntax highlighting
- [ ] Plugin system
- [ ] Offline mode with local LLM

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Acknowledgments

- Groq for providing free, lightning-fast AI inference
- OpenAI for the GPT API
- Electron.js team
- React team
- Tailwind CSS team
- Lucide for beautiful icons

## 💡 Tips

- **Start with free models** - No setup required, works immediately!
- Keep your API key secure and never commit it to version control (if using OpenAI)
- The assistant auto-hides when it loses focus
- Use voice input for hands-free operation
- Press `Ctrl + Space` from anywhere to quickly access the assistant
- Drag the window by the top header bar to reposition it
- Check the colored badge in header to see which model you're using
- Switch models anytime in settings - no restart needed

## 🤖 AI Models

The app supports multiple AI models. See [MODELS.md](MODELS.md) for detailed comparison and recommendations.

**Quick Summary:**
- 🔵 **Groq (Free)** - Default, no setup required, very fast!
- 🔵 **OpenAI** - Premium, requires API key

## 🔧 Troubleshooting

Getting errors? Check the [TROUBLESHOOTING.md](TROUBLESHOOTING.md) file for solutions to common issues like:
- Error 429: Rate Limit Exceeded
- Error 401: Invalid API Key
- Voice input not working
- And more...

---

Made with ❤️ using React + Electron + Tailwind CSS
