# ⚡ Quick Start Guide

## 🚀 Get Running in 2 Steps (NO API KEY NEEDED!)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Using!
```bash
npm run dev
```

**That's it!** Press `Ctrl + Space` and start asking questions immediately! 🎉

The app uses **Hugging Face's free AI models** by default - no API key, no billing, no setup required!

**Note**: The first query may take 20-30 seconds as the model "wakes up". After that, it's much faster!

## 🔑 Getting Your API Key

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (starts with `sk-`)
5. **Important**: Add billing info to avoid rate limits!

## 🆓 Available AI Models

### Free Models (No API Key Required)
- **Mistral 7B (Free)** - Mistral 7B Instruct (Default)
- **Zephyr 7B (Free)** - Zephyr 7B Beta

### Premium Models (Requires OpenAI API Key)
- **GPT-4o Mini** - Fast and affordable
- **GPT-4o** - Most capable

## ⚠️ If Using OpenAI Models: Error 429

**If you see "Error 429: Rate limit exceeded" with OpenAI:**

**Solution:** Switch to a free model! Or set up billing:

1. Go to [OpenAI Billing](https://platform.openai.com/account/billing)
2. Click "Add payment method"
3. Add a credit/debit card
4. Add at least $5 in credits
5. Try again!

**Better Solution:** Just use the free Hugging Face models - they work great!

## 🎯 Basic Usage

- **Open/Close**: Press `Ctrl + Space`
- **Ask a question**: Type and press Enter
- **Voice input**: Click the 🎤 microphone icon
- **Move window**: Drag the top header bar
- **Settings**: Click the ⚙️ icon

## 💰 Cost Estimate

### Free Models (Hugging Face) - DEFAULT
- **Cost**: $0.00 - Completely FREE!
- **Limit**: Generous rate limits
- **Speed**: Fast (20-30s on first use, then faster)
- **Note**: Models "wake up" on first use

### Premium Models (OpenAI)
Using `gpt-4o-mini`:
- ~$0.0001 per simple question
- ~$0.0005 per complex question
- $5 credit = thousands of queries

## 🎛️ Switching Models

1. Press `Ctrl + Space`
2. Click ⚙️ Settings
3. Select your preferred model from dropdown
4. Save!

Current model is shown in the header with a colored badge:
- 🟢 Green = Free model
- 🟣 Purple = Premium model (requires API key)

## ✅ You're Ready!

Press `Ctrl + Space` and start asking questions! 🎉

**No API key? No problem!** The free Hugging Face models work out of the box.

**First-time users**: Your first query will take 20-30 seconds as the model loads. Be patient! Subsequent queries are much faster.

---

Need help? Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
