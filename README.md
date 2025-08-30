# Universal Browser Extension

A browser extension that works with both Chrome and Firefox, monitoring web pages for specific keywords and triggering custom actions when matches are found.

## Features

- **Cross-Browser Compatibility**: Works with both Chrome and Firefox
- **Keyword Management**: Add and manage a list of keywords to monitor
- **Page Monitoring**: Check if current page URL or title contains any saved keywords
- **Custom Actions**: Trigger custom logic when keywords are matched
- **Modern UI**: Beautiful gradient design with smooth animations
- **Data Storage**: Keywords are saved locally and persist between sessions

## How to Load in Chrome

1. **Open Chrome** and navigate to `chrome://extensions/`

2. **Enable Developer Mode** by toggling the switch in the top-right corner

3. **Click "Load unpacked"** and select this folder containing the extension files

4. **The extension will appear** in your extensions list and you'll see the icon in your toolbar

## How to Load in Firefox

1. **Open Firefox** and navigate to `about:debugging`

2. **Click "This Firefox"** in the left sidebar

3. **Click "Load Temporary Add-on"** and select the `manifest.json` file from this folder

4. **The extension will appear** in your add-ons list and you'll see the icon in your toolbar

## Files Included

- `manifest.json` - Extension configuration and permissions
- `popup.html` - The popup interface for managing keywords
- `popup.js` - JavaScript for popup functionality and keyword management
- `background.js` - Background script for extension logic
- `content.js` - Content script that checks pages for keywords
- `styles.css` - Styling for the popup interface

## How It Works

1. **Click the extension icon** in your Firefox toolbar
2. **Add keywords** in the text area (one per line) and click "Save Keywords"
3. **Click "Check Current Page"** to see if any keywords match the current page
4. **When a match is found**, the `handleKeywordMatch()` function is called
5. **Customize the function** to implement your desired actions

## Usage

### Adding Keywords
- Enter keywords in the text area, one per line
- Click "Save Keywords" to store them
- Keywords are case-insensitive and checked against both page title and URL

### Checking Pages
- Navigate to any webpage
- Click the extension icon and then "Check Current Page"
- The extension will report if any keywords match

### Custom Actions
When a keyword match is found, the `handleKeywordMatch()` function in `popup.js` is called. You can modify this function to:
- Send data to a server
- Show notifications
- Log activities
- Trigger other browser actions
- Integrate with external APIs

## Customization

You can modify the extension by:

- Changing the `name` and `description` in `manifest.json`
- Updating the popup design in `popup.html` and `styles.css`
- Adding new functionality in `popup.js` and `content.js`
- Modifying permissions in `manifest.json` as needed

## Permissions Used

- `activeTab` - Access to the currently active tab
- `storage` - Store and retrieve extension data

## Troubleshooting

- If the extension doesn't load, check the console in `about:debugging` for errors
- Make sure all files are present in the same directory
- Reload the extension after making changes by clicking the "Reload" button in `about:debugging`
- Temporary add-ons are removed when Firefox restarts

## Publishing to Firefox Add-ons

To publish this extension to Firefox Add-ons:

1. Create a ZIP file containing all the extension files
2. Sign up for a Firefox Developer account at https://addons.mozilla.org/developers/
3. Submit your extension for review
4. Once approved, users can install it from the Firefox Add-ons store

## Next Steps

This is a basic template. You can extend it by:
- Adding more interactive features
- Implementing API calls
- Creating options pages
- Adding keyboard shortcuts
- Implementing more complex content script functionality
