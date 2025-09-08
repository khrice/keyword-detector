# Universal Browser Extension v1.1

A browser extension that works with Chrome, Firefox, and Microsoft Edge, monitoring web pages for specific keywords and triggering a Discord message when matches are found.

## Features

- **Cross-Browser Compatibility**: Works with Chrome, Firefox, and Microsoft Edge
- **Keyword Management**: Add and manage a list of keywords to monitor
- **Auto-Monitoring**: Automatically checks every page for keyword matches
- **Discord Integration**: Send real-time alerts to Discord channels via webhooks
- **Discord Alerts**: Trigger Discord alerts via a webhook when keywords are matched
- **Modern UI**: Beautiful gradient design with smooth animations
- **Data Storage**: Keywords and settings are saved locally and persist between sessions
- **Reliable Architecture**: Direct webhook handling for maximum reliability

## Installation Instructions

Download the `keyword-detector-[version-numer].zip` file and unpack it in a location of your choice. Then follow the steps below for your preferred browser:

### For Chrome and Microsoft Edge

1. **Open your browser** and navigate to:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`

2. **Enable Developer Mode** by toggling the switch in the top-right corner

3. **Click "Load unpacked"** and select this folder containing the extension files

4. **The extension will appear** in your extensions list and you'll see the icon in your toolbar

**Note**: Use the `manifest.chrome.json` file for both Chrome and Edge (rename it to `manifest.json` if needed)

### For Firefox

1. **Open Firefox** and navigate to `about:debugging`

2. **Click "This Firefox"** in the left sidebar

3. **Click "Load Temporary Add-on"** and select the `manifest.firefox.json` file from this folder

4. **The extension will appear** in your add-ons list and you'll see the icon in your toolbar

**Note**: Use the `manifest.firefox.json` file for Firefox compatibility (rename it to `manifest.json` if needed)

## Files Included

- `manifest.chrome.json` - Extension configuration and permissions for Chrome and Edge
- `manifest.firefox.json` - Extension configuration and permissions for Firefox
- `popup.html` - The popup interface for managing keywords
- `popup.js` - JavaScript for popup functionality and keyword management
- `background.js` - Background script for extension logic
- `content.js` - Content script that checks pages for keywords
- `styles.css` - Styling for the popup interface
 - `browser-polyfill.js` - Cross-browser Promise-based APIs

## How It Works

1. **Click the extension icon** in your browser toolbar
2. **Add keywords** in the text area (one per line) and click "Save Keywords"
3. **Configure Discord webhook** (optional) in the Settings section
4. **Auto-monitoring runs automatically** - keywords are checked on every page load
5. **When a match is found**, Discord alerts are sent (if configured) and visual indicators appear
6. **Manual checking** is also available via "Check Current Page" button

## Usage

### Adding Keywords
- Enter keywords in the text area, one per line
- Click "Save Keywords" to store them
- Keywords are case-insensitive and checked against both page title and URL

### Auto-Monitoring
- **Automatic**: Keywords are checked automatically on every page load
- **Visual Indicators**: When a match is found, a notification appears on the page
- **Discord Alerts**: Webhook messages are sent to Discord (if configured)
- **Manual Check**: Use "Check Current Page" button for on-demand checking

### Discord Alerts (Webhooks)
The extension can send an alert to a Discord channel via a webhook whenever a saved keyword matches the current page.

Setup steps:
1. In Discord, create a channel webhook (Channel Settings → Integrations → Webhooks → New Webhook) and copy its URL.
2. Open the extension popup and scroll to the "Settings" section.
3. Enter your desired display name in "Username".
4. Paste the Discord Webhook URL.
5. Click "Save Settings".

What gets sent:
- Message format: `**ALERT:** user **{username}** viewed page **"{page title}"** which was flagged because of keyword **"{matched keyword}"** in {title/URL}`
- If the page title is unavailable, the placeholder `(no title)` is used.
- Username: "anonymous user" (customizable in settings)

Architecture:
- **Direct Webhook Handling**: Alerts are sent directly from the content script for maximum reliability
- **No Background Script Dependency**: Eliminates connection issues and improves performance
- **Cross-Browser Compatible**: Works consistently across Chrome, Firefox, and Microsoft Edge

Notes:
- No additional permissions are required beyond `storage` and `activeTab`.
- Your webhook URL is stored locally via `storage.local` and used only to send the alert message.
- Webhooks are sent immediately when keyword matches are detected.

## Customization

You can modify the extension by:

- Changing the `name` and `description` in `manifest.json`
- Updating the popup design in `popup.html` and `styles.css`
- Adding new functionality in `popup.js` and `content.js`
- Modifying permissions in `manifest.json` as needed

## Permissions Used

- `activeTab` - Access to the currently active tab
- `storage` - Store and retrieve extension data (keywords, settings)
- `https://discord.com/*` - Send webhook messages to Discord
- `https://discordapp.com/*` - Send webhook messages to Discord (legacy URLs)

## Troubleshooting

### General Issues
- **Chrome/Edge**: If the extension doesn't load, check the console in `chrome://extensions/` or `edge://extensions/` for errors
- **Firefox**: If the extension doesn't load, check the console in `about:debugging` for errors
- Make sure all files are present in the same directory
- **Chrome/Edge**: Reload the extension after making changes by clicking the "Reload" button in the extensions page
- **Firefox**: Reload the extension after making changes by clicking the "Reload" button in `about:debugging`
- **Firefox**: Temporary add-ons are removed when Firefox restarts

### Discord Webhook Issues
- **No messages received**: Check that your webhook URL is correct and the Discord channel has proper permissions
- **Connection errors**: The extension now uses direct webhook handling, eliminating most connection issues
- **Test webhook**: Use the "Test Webhook" button in the popup to verify your webhook URL works
- **Console logs**: Check browser console for detailed webhook sending logs

### Keyword Detection Issues
- **Keywords not detected**: Ensure keywords are saved and the page title/URL contains the keyword
- **Case sensitivity**: Keywords are matched case-insensitively
- **Auto-monitoring**: Keywords are checked automatically on page load, no manual action needed

## Publishing to Browser Stores

### Firefox Add-ons Store
To publish this extension to Firefox Add-ons:

1. Create a ZIP file containing all the extension files
2. Sign up for a Firefox Developer account at https://addons.mozilla.org/developers/
3. Submit your extension for review
4. Once approved, users can install it from the Firefox Add-ons store

### Microsoft Edge Add-ons Store
To publish this extension to Microsoft Edge Add-ons:

1. Create a ZIP file containing all the extension files (use `manifest.chrome.json` as `manifest.json`)
2. Sign up for a Microsoft Partner Center account at https://partner.microsoft.com/
3. Submit your extension for review through the Microsoft Edge Add-ons developer portal
4. Once approved, users can install it from the Microsoft Edge Add-ons store

### Chrome Web Store
To publish this extension to Chrome Web Store:

1. Create a ZIP file containing all the extension files (use `manifest.chrome.json` as `manifest.json`)
2. Sign up for a Chrome Developer account at https://chrome.google.com/webstore/devconsole/
3. Submit your extension for review
4. Once approved, users can install it from the Chrome Web Store

## Next Steps

This is a basic template. You can extend it by:
- Adding more interactive features
- Implementing API calls
- Creating options pages
- Adding keyboard shortcuts
- Implementing more complex content script functionality
