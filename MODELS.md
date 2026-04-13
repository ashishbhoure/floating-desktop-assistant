# 🤖 AI Models Guide

## Available Models

### 🆓 Free Models (No API Key Required)

#### 1. Mistral 7B (Free) - **DEFAULT**
- **Model**: Mistral 7B Instruct v0.2
- **Provider**: Hugging Face
- **Cost**: FREE
- **Speed**: Fast (may take 20s on first use)
- **Best For**: General questions, coding help, explanations
- **API Key**: Not required
- **Rate Limit**: Generous
- **Note**: Model "wakes up" on first use, subsequent requests are faster

#### 2. Zephyr 7B (Free)
- **Model**: Zephyr 7B Beta
- **Provider**: Hugging Face
- **Cost**: FREE
- **Speed**: Fast (may take 20s on first use)
- **Best For**: Helpful assistant responses, detailed explanations
- **API Key**: Not required
- **Rate Limit**: Generous
- **Note**: Model "wakes up" on first use, subsequent requests are faster

### 💎 Premium Models (Requires OpenAI API Key)

#### 3. GPT-4o Mini
- **Model**: gpt-4o-mini
- **Provider**: OpenAI
- **Cost**: ~$0.0001-0.0005 per query
- **Speed**: Fast
- **Best For**: High-quality responses, complex tasks
- **API Key**: Required
- **Billing**: Requires OpenAI account with billing setup

#### 4. GPT-4o
- **Model**: gpt-4o
- **Provider**: OpenAI
- **Cost**: ~$0.001-0.005 per query
- **Speed**: Moderate
- **Best For**: Most advanced reasoning, complex analysis
- **API Key**: Required
- **Billing**: Requires OpenAI account with billing setup

## 🎯 Which Model Should I Use?

### Use Free Models (Hugging Face) If:
- ✅ You want to start immediately without setup
- ✅ You don't want to pay anything
- ✅ You need fast responses
- ✅ You're asking general questions
- ✅ You're learning or experimenting

### Use Premium Models (OpenAI) If:
- 💎 You need the highest quality responses
- 💎 You're working on professional/commercial projects
- 💎 You need specific OpenAI features
- 💎 Cost is not a concern

## 🔄 Switching Models

1. Press `Ctrl + Space` to open the assistant
2. Click the ⚙️ Settings icon
3. Select your preferred model from the dropdown
4. If using OpenAI models, enter your API key
5. Click "Save Settings"

The current model is displayed in the header:
- 🟢 **Green badge** = Free model (no key needed)
- 🟣 **Purple badge** = Premium model (requires key)

## 📊 Performance Comparison

| Model | Speed | Quality | Cost | Setup |
|-------|-------|---------|------|-------|
| Mistral 7B | ⚡⚡ | ⭐⭐⭐⭐ | FREE | None |
| Zephyr 7B | ⚡⚡ | ⭐⭐⭐⭐ | FREE | None |
| GPT-4o Mini | ⚡⚡ | ⭐⭐⭐⭐⭐ | $ | API Key |
| GPT-4o | ⚡ | ⭐⭐⭐⭐⭐ | $$$ | API Key |

## 💡 Pro Tips

1. **Start with Mistral 7B** - It's free and works great for most use cases
2. **Try both free models** - Mistral and Zephyr have different strengths
3. **Be patient on first use** - Free models take 20-30 seconds to "wake up" initially
3. **Only upgrade if needed** - Free models handle 90% of tasks perfectly
4. **Monitor costs** - If using OpenAI, check your usage dashboard regularly
5. **Switch on the fly** - You can change models anytime in settings

## 🚨 Troubleshooting

### "This model requires an API key"
- You selected an OpenAI model without setting up an API key
- **Solution**: Switch to a free Hugging Face model OR add your OpenAI API key in settings

### "Model is loading" (Hugging Face)
- The free model is "waking up" from sleep
- **Solution**: Wait 20-30 seconds and try again - this only happens on first use

### "Rate limit exceeded" (OpenAI)
- Your OpenAI account needs billing setup
- **Solution**: Switch to a free Hugging Face model OR set up billing on OpenAI

## 🔗 Useful Links

- [Hugging Face Models](https://huggingface.co/models)
- [OpenAI API Keys](https://platform.openai.com/api-keys)
- [OpenAI Pricing](https://openai.com/api/pricing/)
- [OpenAI Usage Dashboard](https://platform.openai.com/account/usage)

---

**Recommendation**: Stick with the default **Mistral 7B (Free)** model unless you have a specific need for OpenAI's models. It's free and works great! 🚀

**Note**: Free models may take 20-30 seconds to respond on first use as they "wake up". After that, responses are much faster!
