# Installation Guide

## Universal Extension (Chrome & Firefox)

This extension works with both Chrome and Firefox browsers.

## Method 1: Load from ZIP file (Recommended)

1. **Download the extension**: The `universal-extension.zip` file contains all necessary files
2. **Extract the ZIP file** to a folder on your computer

### For Chrome:
3. **Open Chrome** and navigate to `chrome://extensions/`
4. **Enable Developer Mode** by toggling the switch in the top-right corner
5. **Click "Load unpacked"** and select the extracted folder
6. **The extension will appear** in your extensions list and toolbar

### For Firefox:
3. **Open Firefox** and navigate to `about:debugging`
4. **Click "This Firefox"** in the left sidebar
5. **Click "Load Temporary Add-on"**
6. **Select the `manifest.json` file** from the extracted folder
7. **The extension will appear** in your add-ons list and toolbar

## Method 2: Load from source files

If you prefer to work with the individual files:

### For Chrome:
1. **Open Chrome** and navigate to `chrome://extensions/`
2. **Enable Developer Mode** by toggling the switch in the top-right corner
3. **Click "Load unpacked"** and select this folder
4. **The extension will appear** in your extensions list and toolbar

### For Firefox:
1. **Open Firefox** and navigate to `about:debugging`
2. **Click "This Firefox"** in the left sidebar
3. **Click "Load Temporary Add-on"**
4. **Select the `manifest.json` file** from this folder
5. **The extension will appear** in your add-ons list and toolbar

## Important Notes

- **Temporary Add-ons**: Extensions loaded this way are temporary and will be removed when Firefox restarts
- **Developer Mode**: This method is for development/testing. For permanent installation, you'll need to publish to Firefox Add-ons
- **Permissions**: The extension requires `activeTab` and `storage` permissions

## Troubleshooting

- If the extension doesn't load, check the console in `about:debugging` for errors
- Make sure all files are present in the same directory as `manifest.json`
- Reload the extension after making changes by clicking the "Reload" button

## Publishing to Firefox Add-ons

To make this extension available to all Firefox users:

1. Create a Firefox Developer account at https://addons.mozilla.org/developers/
2. Submit the extension for review
3. Once approved, users can install it from the Firefox Add-ons store
