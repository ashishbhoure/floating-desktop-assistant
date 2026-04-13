# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### ❌ Error 429: Rate Limit Exceeded

**What does this mean?**

Error 429 from OpenAI API indicates you've hit a rate limit. This can happen for several reasons:

#### Possible Causes:

1. **No Billing Setup** ⚠️ Most Common
   - You need to add a payment method to your OpenAI account
   - Free tier has very limited access
   - **Solution**: Go to [OpenAI Billing](https://platform.openai.com/account/billing) and add a payment method

2. **Exceeded API Quota**
   - You've used up your monthly quota
   - **Solution**: Check your usage at [OpenAI Usage](https://platform.openai.com/account/usage)

3. **Too Many Requests**
   - Sending requests too quickly
   - **Solution**: Wait a few seconds between requests

4. **Free Trial Expired**
   - Your free trial credits have been used up
   - **Solution**: Add billing information to continue

#### How to Fix:

1. **Check Your OpenAI Account**
   - Visit [platform.openai.com](https://platform.openai.com)
   - Go to Settings → Billing
   - Add a payment method if not already added

2. **Verify API Key**
   - Make sure your API key is active
   - Check it hasn't been revoked
   - Generate a new one if needed at [API Keys](https://platform.openai.com/api-keys)

3. **Check Usage Limits**
   - Review your current usage
   - Ensure you haven't exceeded your plan limits

4. **Wait and Retry**
   - If you've been making many requests, wait 1-2 minutes
   - Try again with a simple query

### ❌ Error 401: Invalid API Key

**Solution:**
- Double-check your API key in Settings
- Make sure you copied the entire key (starts with `sk-`)
- Generate a new API key if needed

### ❌ Error 403: Access Forbidden

**Solution:**
- Your API key may not have the required permissions
- Check your OpenAI organization settings
- Ensure your account is in good standing

### 🎤 Voice Input Not Working

**Solution:**
- Voice input only works in Chromium-based browsers/Electron
- Make sure you've granted microphone permissions
- Check your system microphone settings

### 🪟 Window Won't Open

**Solution:**
- Press `Ctrl + Space` to toggle
- Check if the app is running in the system tray
- Restart the application

### 🐌 Slow Responses

**Possible Causes:**
- Slow internet connection
- OpenAI API experiencing high load
- Using a complex query

**Solution:**
- Check your internet connection
- Try a simpler query first
- Wait a moment and try again

## Need More Help?

- Check [OpenAI Status](https://status.openai.com/) for API outages
- Review [OpenAI Documentation](https://platform.openai.com/docs)
- Check your [API Usage Dashboard](https://platform.openai.com/account/usage)

## Tips for Success

✅ **Set up billing** - Even if you don't plan to use much, having billing enabled prevents 429 errors

✅ **Monitor usage** - Keep track of your API usage to avoid surprises

✅ **Use gpt-4o-mini** - It's faster and cheaper than GPT-4

✅ **Keep queries concise** - Shorter queries = faster responses and lower costs
