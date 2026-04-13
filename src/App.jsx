import { useState, useRef, useEffect } from "react";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  Mic,
  MicOff,
  Send,
  X,
  Sparkles,
  Loader2,
  Settings,
  Minimize2,
  GripHorizontal
} from "lucide-react";

function App() {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeys, setApiKeys] = useState({
    openai: localStorage.getItem("openai_api_key") || "",
    deepinfra: localStorage.getItem("deepinfra_api_key") || "",
    groq: localStorage.getItem("groq_api_key") || "",
  });
  const [selectedModel, setSelectedModel] = useState(localStorage.getItem("selected_model") || "deepinfra-llama");
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  const models = [
    // DeepInfra - Works without API key (limited) or with key (better limits)
    { id: "deepinfra-llama", name: "Llama 3.1 70B (Free*)", provider: "deepinfra", model: "meta-llama/Meta-Llama-3.1-70B-Instruct", requiresKey: false, keyOptional: true },
    { id: "deepinfra-qwen", name: "Qwen 2.5 72B (Free*)", provider: "deepinfra", model: "Qwen/Qwen2.5-72B-Instruct", requiresKey: false, keyOptional: true },
    // Groq - Requires FREE API key from console.groq.com
    { id: "groq-llama-90b", name: "Groq Llama 3.3 70B", provider: "groq", model: "llama-3.3-70b-versatile", requiresKey: true },
    { id: "groq-llama-8b", name: "Groq Llama 3.1 8B (Fast)", provider: "groq", model: "llama-3.1-8b-instant", requiresKey: true },
    { id: "groq-gemma", name: "Groq Gemma 2 9B", provider: "groq", model: "gemma2-9b-it", requiresKey: true },
    // OpenAI - Requires paid API key
    { id: "openai-mini", name: "GPT-4o Mini", provider: "openai", model: "gpt-4o-mini", requiresKey: true },
    { id: "openai-4o", name: "GPT-4o", provider: "openai", model: "gpt-4o", requiresKey: true },
  ];

  const currentModel = models.find(m => m.id === selectedModel) || models[0];

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleClose = () => {
    if (window.electronAPI) {
      window.electronAPI.closeWindow();
    }
  };

  const handleMinimize = () => {
    if (window.electronAPI) {
      window.electronAPI.minimizeWindow();
    }
  };

  const saveSettings = () => {
    // Save all API keys
    localStorage.setItem("openai_api_key", apiKeys.openai);
    localStorage.setItem("deepinfra_api_key", apiKeys.deepinfra);
    localStorage.setItem("groq_api_key", apiKeys.groq);
    localStorage.setItem("selected_model", selectedModel);
    setShowSettings(false);
  };

  const updateApiKey = (provider, value) => {
    setApiKeys(prev => ({
      ...prev,
      [provider]: value
    }));
  };

  const askAI = async () => {
    if (!query.trim()) return;

    const currentApiKey = apiKeys[currentModel.provider];

    if (currentModel.requiresKey && !currentApiKey) {
      setResponse(`⚠️ This model requires a ${currentModel.provider.toUpperCase()} API key. Please set it in settings or switch to a free model!`);
      return;
    }

    setIsLoading(true);
    setResponse("");

    try {
      // Use Electron IPC to make API call from main process (bypasses CORS)
      const result = await window.electronAPI.callAIAPI({
        provider: currentModel.provider,
        model: currentModel.model,
        query: query,
        apiKey: currentApiKey,
      });

      if (result.error) {
        throw new Error(result.error);
      }

      if (!result.ok) {
        let errorMsg = `API Error: ${result.status}`;

        if (result.status === 429) {
          if (currentModel.provider === "deepinfra") {
            errorMsg = "⏱️ Rate limit reached!\n\n" +
              "Free tier without API key has limits.\n\n" +
              "💡 Solution:\n" +
              "1. Get a FREE Groq API key (recommended)\n" +
              "2. Or add DeepInfra API key for better limits\n" +
              "3. Or wait a minute and try again\n\n" +
              "Click Settings (⚙️) to add API keys!";
          } else {
            errorMsg = "Rate limit exceeded. This could mean:\n\n" +
              "• You've exceeded your API quota\n" +
              "• Too many requests in a short time\n" +
              "• Your API key needs billing setup\n\n" +
              "Try switching to a Groq model with a free API key!";
          }
        } else if (result.status === 503) {
          errorMsg = "Service temporarily unavailable. Please try again in a moment.";
        } else if (result.status === 401) {
          errorMsg = "❌ Invalid API key!\n\n" +
            "Please check your API key in Settings (⚙️)\n\n" +
            "💡 Get a FREE Groq API key:\n" +
            "Visit console.groq.com (no credit card needed!)";
        } else if (result.status === 403) {
          errorMsg = "❌ Access forbidden!\n\n" +
            "Your API key may be invalid or expired.\n\n" +
            "💡 Try:\n" +
            "1. Get a FREE Groq API key\n" +
            "2. Or use DeepInfra models (limited free tier)";
        } else if (result.data?.error) {
          // Handle error object or string
          errorMsg = typeof result.data.error === 'string'
            ? result.data.error
            : result.data.error.message || JSON.stringify(result.data.error);
        }

        throw new Error(errorMsg);
      }

      const data = result.data;

      // Both Groq and OpenAI use the same response format
      if (data.choices && data.choices[0]?.message?.content) {
        setResponse(data.choices[0].message.content);
      } else if (data.error) {
        // Handle error object or string
        const errorMsg = typeof data.error === 'string'
          ? data.error
          : data.error.message || JSON.stringify(data.error);
        throw new Error(errorMsg);
      } else {
        throw new Error("Unexpected response format. Please try again or switch models.");
      }
    } catch (error) {
      // Ensure error message is always a string
      const errorMessage = error.message || String(error) || "Unknown error occurred";
      setResponse(`❌ ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const startVoiceInput = () => {
    if (!("webkitSpeechRecognition" in window)) {
      setResponse("❌ Voice input is not supported in your browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askAI();
    }
  };

  if (showSettings) {
    return (
      <div className="w-full h-full flex items-center justify-center p-4">
        <div className="glass-effect rounded-2xl shadow-2xl border border-gray-700 w-full max-w-md max-h-[90vh] flex flex-col">
          <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-700">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Settings
            </h2>
            <button
              onClick={() => setShowSettings(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="overflow-y-auto px-6 py-4 space-y-4 flex-1">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                AI Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {models.map((model) => (
                  <option key={model.id} value={model.id}>
                    {model.name} {!model.requiresKey && "✨ FREE"}
                  </option>
                ))}
              </select>
              <p className="text-xs text-gray-400 mt-2">
                {currentModel.requiresKey
                  ? "⚠️ Requires API key"
                  : "✅ No API key needed - works immediately!"}
              </p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  🔥 Groq API Key (FREE - Recommended)
                </label>
                <input
                  type="password"
                  value={apiKeys.groq}
                  onChange={(e) => updateApiKey('groq', e.target.value)}
                  placeholder="gsk_..."
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Get FREE key: <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">console.groq.com</a> (No credit card!)
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  DeepInfra API Key (Optional)
                </label>
                <input
                  type="password"
                  value={apiKeys.deepinfra}
                  onChange={(e) => updateApiKey('deepinfra', e.target.value)}
                  placeholder="Optional - for better rate limits"
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Get key: <a href="https://deepinfra.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">deepinfra.com</a>
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  OpenAI API Key
                </label>
                <input
                  type="password"
                  value={apiKeys.openai}
                  onChange={(e) => updateApiKey('openai', e.target.value)}
                  placeholder="sk-..."
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Get key: <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">platform.openai.com</a>
                </p>
              </div>
            </div>

            <div className="bg-blue-900/20 border border-blue-700/30 rounded-lg p-3">
              <p className="text-xs text-blue-300">
                💡 <strong>Tip:</strong> Get a FREE Groq API key for unlimited fast AI responses! No credit card required.
              </p>
            </div>
          </div>

          <div className="p-6 pt-4 border-t border-gray-700">
            <button
              onClick={saveSettings}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center p-2">
      <div className="glass-effect rounded-2xl shadow-2xl border border-gray-700 w-full h-full flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 cursor-move select-none flex-shrink-0" style={{ WebkitAppRegion: 'drag' }}>
          <div className="flex items-center gap-2">
            <GripHorizontal className="w-4 h-4 text-gray-500" />
            <Sparkles className="w-5 h-5 text-blue-400 animate-pulse-slow" />
            <h1 className="text-sm font-semibold text-white">AI Assistant</h1>
            <span className={`text-xs px-2 py-0.5 rounded-full ${currentModel.requiresKey ? 'bg-purple-600/20 text-purple-300' : 'bg-green-600/20 text-green-300'}`}>
              {currentModel.name}
            </span>
          </div>
          <div className="flex items-center gap-2" style={{ WebkitAppRegion: 'no-drag' }}>
            <button
              onClick={() => setShowSettings(true)}
              className="p-1.5 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              onClick={handleMinimize}
              className="p-1.5 hover:bg-gray-700 rounded-lg transition-colors text-gray-400 hover:text-white"
              title="Minimize"
            >
              <Minimize2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleClose}
              className="p-1.5 hover:bg-red-600 rounded-lg transition-colors text-gray-400 hover:text-white"
              title="Close (Ctrl+Space)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="flex items-center gap-1">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="w-full px-3 py-2 pr-10 bg-gray-800 border border-gray-600 rounded-lg text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all"
              />

              <button
                onClick={startVoiceInput}
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-md transition-all ${isListening
                    ? "bg-red-600 text-white animate-pulse"
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
                  }`}
                title={isListening ? "Stop listening" : "Voice input"}
              >
                {isListening ? (
                  <MicOff className="w-3.5 h-3.5" />
                ) : (
                  <Mic className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <button
              onClick={askAI}
              disabled={isLoading || !query.trim()}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white text-sm rounded-lg font-medium transition-all flex items-center gap-1 shadow"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {(response || isLoading) && (
            <div className="mt-4 p-4 bg-gray-800 rounded-xl border border-gray-700 max-h-96 overflow-y-auto">
              {isLoading ? (
                <div className="flex items-center gap-3 text-gray-400">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing your request...</span>
                </div>
              ) : (
                <div className="text-gray-100 leading-relaxed prose prose-invert prose-sm max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {response}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          )}

          {!response && !isLoading && (
            <div className="text-center py-8 text-gray-500">
              <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Ask me anything or use voice input</p>
              <p className="text-xs mt-2">Press <kbd className="px-2 py-1 bg-gray-700 rounded">Enter</kbd> to send</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
