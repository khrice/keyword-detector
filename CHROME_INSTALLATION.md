# Chrome Extension Installation Guide

## Quick Installation

### Method 1: Load from ZIP file (Recommended)

1. **Download the extension**: The `chrome-extension.zip` file contains all necessary files
2. **Extract the ZIP file** to a folder on your computer (keep all files together)
3. **Open Chrome** and navigate to `chrome://extensions/`
4. **Enable Developer Mode** by toggling the switch in the top-right corner
5. **Click "Load unpacked"** and select the extracted folder containing all the extension files
6. **The extension will appear** in your extensions list and you'll see the icon in your toolbar

### Method 2: Load from source files

If you have the individual files:

1. **Open Chrome** and navigate to `chrome://extensions/`
2. **Enable Developer Mode** by toggling the switch in the top-right corner
3. **Click "Load unpacked"** and select the folder containing all extension files
4. **The extension will appear** in your extensions list and toolbar

## Using the Extension

1. **Click the extension icon** in your Chrome toolbar
2. **Add keywords** in the text area (one per line) and click "Save Keywords"
3. **Navigate to any webpage** you want to monitor
4. **Click "Check Current Page"** to see if any keywords match
5. **When a match is found**, an alert will appear and the `handleKeywordMatch()` function is called

## Features

- **Keyword Management**: Add and save keywords for monitoring
- **Page Monitoring**: Check if current page URL or title contains saved keywords
- **Custom Actions**: Trigger custom logic when keywords are matched
- **Cross-Browser**: Works with both Chrome and Firefox
- **Data Storage**: Keywords are saved locally and persist between sessions

## Troubleshooting

### Extension won't load:
- Make sure all files are in the same folder
- Check that `manifest.json` is in the root of the folder
- Verify Developer Mode is enabled in Chrome
- Check the console in `chrome://extensions/` for error messages

### Extension not working:
- Reload the extension by clicking the refresh icon in `chrome://extensions/`
- Check the browser console for any JavaScript errors
- Make sure you're on a regular webpage (not a Chrome settings page)

### Keywords not saving:
- Check that the extension has storage permissions
- Try refreshing the extension popup
- Check the browser console for storage errors

## Development

To modify the extension:

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test your changes

## Publishing to Chrome Web Store

To publish this extension to the Chrome Web Store:

1. Create a ZIP file of all extension files
2. Sign up for a Chrome Developer account at https://chrome.google.com/webstore/devconsole/
3. Pay the one-time registration fee ($5)
4. Upload your extension for review
5. Once approved, users can install it from the Chrome Web Store

## File Structure

```
chrome-extension/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface
├── popup.js              # Popup functionality
├── background.js         # Background service worker
├── content.js            # Content script
├── styles.css            # Styling
├── browser-polyfill.js   # Cross-browser compatibility
├── README.md             # Documentation
└── INSTALLATION.md       # Installation instructions
```

## Permissions

The extension requires:
- `activeTab`: Access to the currently active tab
- `storage`: Store and retrieve extension data

These are minimal permissions that don't require user approval.
