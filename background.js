// Background script for the universal extension

// Detect browser and use appropriate API
const isChrome = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
const isFirefox = typeof browser !== 'undefined' && browser.runtime && browser.runtime.id;

// Use the appropriate APIs
const runtimeAPI = isChrome ? chrome.runtime : browser.runtime;
const storageAPI = isChrome ? chrome.storage : browser.storage;
const actionAPI = isChrome ? chrome.action : browser.browserAction;

// Listen for extension installation
runtimeAPI.onInstalled.addListener(function(details) {
  if (details.reason === 'install') {
    console.log('Extension installed');
    
    // Initialize default data
    if (isChrome) {
      storageAPI.local.set({
        extensionData: {
          installDate: new Date().toISOString(),
          usageCount: 0
        }
      }, function() {
        if (chrome.runtime.lastError) {
          console.error('Error setting initial data:', chrome.runtime.lastError);
        }
      });
    } else {
      storageAPI.local.set({
        extensionData: {
          installDate: new Date().toISOString(),
          usageCount: 0
        }
      }).catch(function(error) {
        console.error('Error setting initial data:', error);
      });
    }
  }
});

// Listen for messages from popup or content scripts
runtimeAPI.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === "getData") {
    if (isChrome) {
      storageAPI.local.get(['extensionData'], function(result) {
        sendResponse({data: result.extensionData});
      });
    } else {
      storageAPI.local.get(['extensionData']).then(function(result) {
        sendResponse({data: result.extensionData});
      }).catch(function(error) {
        console.error('Error getting data:', error);
        sendResponse({error: error.message});
      });
    }
    return true; // Keep the message channel open for async response
  }
  
  if (request.action === "updateUsage") {
    if (isChrome) {
      storageAPI.local.get(['extensionData'], function(result) {
        const data = result.extensionData || {usageCount: 0};
        data.usageCount = (data.usageCount || 0) + 1;
        
        storageAPI.local.set({extensionData: data}, function() {
          sendResponse({success: true, newCount: data.usageCount});
        });
      });
    } else {
      storageAPI.local.get(['extensionData']).then(function(result) {
        const data = result.extensionData || {usageCount: 0};
        data.usageCount = (data.usageCount || 0) + 1;
        return storageAPI.local.set({extensionData: data}).then(() => data);
      }).then(function(updated) {
        sendResponse({success: true, newCount: updated.usageCount});
      }).catch(function(error) {
        console.error('Error updating usage:', error);
        sendResponse({error: error.message});
      });
    }
    return true;
  }
  
  // The content script now handles keyword matches and webhooks directly.
});

// Handle extension icon click (optional - for extensions without popup)
if (actionAPI && actionAPI.onClicked) {
  actionAPI.onClicked.addListener(function(tab) {
    // This will only trigger if no popup is defined in manifest
    console.log('Extension icon clicked on tab:', tab.id);
  });
}
