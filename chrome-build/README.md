# Chrome Extension - Keyword Monitor

A Chrome browser extension that **automatically monitors** web pages for specific keywords and triggers custom actions when matches are found.

## Features

- **🔄 Automatic Monitoring**: Keywords are checked automatically on every page load
- **📝 Keyword Management**: Add and manage a list of keywords to monitor
- **🎯 Real-time Detection**: Instant notification when keywords are found
- **⚡ Custom Actions**: Trigger custom logic when keywords are matched
- **🎨 Modern UI**: Beautiful gradient design with smooth animations
- **💾 Data Storage**: Keywords and match history saved locally
- **📊 Match History**: View your last keyword match in the popup

## Installation

### Method 1: Load Unpacked (Development)

1. **Download and extract** this folder to your computer
2. **Open Chrome** and navigate to `chrome://extensions/`
3. **Enable Developer Mode** by toggling the switch in the top-right corner
4. **Click "Load unpacked"** and select this folder
5. **The extension will appear** in your extensions list and toolbar

### Method 2: Chrome Web Store (Coming Soon)

1. Search for "Keyword Monitor" in the Chrome Web Store
2. Click "Add to Chrome"
3. Confirm the installation

## How to Use

1. **Click the extension icon** in your Chrome toolbar
2. **Add keywords** in the text area (one per line) and click "Save Keywords"
3. **Browse normally** - the extension automatically monitors every page you visit
4. **When a keyword match is found**:
   - A visual notification appears on the page
   - Your custom action function is triggered
   - Match details are logged in the console
   - Match history is updated in the popup
5. **View match history** in the popup to see your last detected match

## Customization

### Modifying the Custom Action Function

The `handleKeywordMatch()` function in `popup.js` is called when a keyword match is found. You can modify this function to:

- Send data to a server
- Show notifications
- Log activities
- Trigger other browser actions
- Integrate with external APIs

Example:
```javascript
function handleKeywordMatch(matchedKeyword, pageInfo) {
  // Your custom logic here
  console.log('Keyword matched:', matchedKeyword);
  console.log('Page info:', pageInfo);
  
  // Example: Send to server
  fetch('https://your-api.com/log', {
    method: 'POST',
    body: JSON.stringify({
      keyword: matchedKeyword,
      url: pageInfo.url,
      title: pageInfo.title
    })
  });
}
```

## File Structure

```
chrome-build/
├── manifest.json          # Extension configuration
├── popup.html            # Popup interface
├── popup.js              # Popup functionality
├── background.js         # Background service worker
├── content.js            # Content script
├── styles.css            # Styling
├── browser-polyfill.js   # Cross-browser compatibility
├── icon16.png            # 16x16 icon
├── icon48.png            # 48x48 icon
└── icon128.png           # 128x128 icon
```

## Permissions

The extension requires:
- `activeTab`: Access to the currently active tab
- `storage`: Store and retrieve extension data

These are minimal permissions that don't require user approval.

## Development

To modify the extension:

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on your extension
4. Test your changes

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

## Publishing to Chrome Web Store

To publish this extension to the Chrome Web Store:

1. Create a ZIP file of all extension files
2. Sign up for a Chrome Developer account at https://chrome.google.com/webstore/devconsole/
3. Pay the one-time registration fee ($5)
4. Upload your extension for review
5. Once approved, users can install it from the Chrome Web Store

## Version History

- **v1.0.0**: Initial release with keyword monitoring functionality
- Cross-browser compatibility (Chrome & Firefox)
- Modern UI with gradient design
- Local storage for keywords
- Custom action triggers

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure all files are present and properly formatted

## License

This extension is provided as-is for educational and development purposes.
