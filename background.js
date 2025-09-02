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
        
        return storageAPI.local.set({extensionData: data});
      }).then(function() {
        sendResponse({success: true, newCount: data.usageCount});
      }).catch(function(error) {
        console.error('Error updating usage:', error);
        sendResponse({error: error.message});
      });
    }
    return true;
  }
  
  // Handle automatic keyword matches (now handled directly by content script)
  if (request.action === "keywordMatched") {
    console.log('=== BACKGROUND SCRIPT: Keyword match received (legacy) ===');
    console.log('Note: Webhook handling is now done directly in content script');
    
    // Update usage count only
    if (isChrome) {
      storageAPI.local.get(['extensionData'], function(result) {
        const data = result.extensionData || {usageCount: 0};
        data.usageCount = (data.usageCount || 0) + 1;
        data.lastMatch = {
          keyword: request.matchedKeyword,
          url: request.pageInfo.url,
          timestamp: new Date().toISOString()
        };
        
        storageAPI.local.set({extensionData: data});
      });
    } else {
      storageAPI.local.get(['extensionData']).then(function(result) {
        const data = result.extensionData || {usageCount: 0};
        data.usageCount = (data.usageCount || 0) + 1;
        data.lastMatch = {
          keyword: request.matchedKeyword,
          url: request.pageInfo.url,
          timestamp: new Date().toISOString()
        };
        
        return storageAPI.local.set({extensionData: data});
      }).catch(function(error) {
        console.error('Error updating match data:', error);
      });
    }
    
    // Send response back
    sendResponse({success: true});
    return true;
  }
});

// Custom action function that gets called when a keyword match is found
function handleKeywordMatch(matchedKeyword, pageInfo) {
  // This is the function you can customize with your own logic
  console.log('=== KEYWORD MATCH DETECTED ===');
  console.log('Keyword:', matchedKeyword);
  console.log('Page URL:', pageInfo.url);
  console.log('Page Title:', pageInfo.title);
  console.log('Hostname:', pageInfo.hostname);
  console.log('Timestamp:', new Date().toISOString());
  console.log('==============================');
  
  // TODO: Add your custom logic here
  // Examples:
  // - Send data to a server
  // - Show a notification
  // - Log the activity
  // - Trigger other actions
  // - Integrate with external APIs
  
  // For now, just log to console
  console.log('Implement your custom logic in the handleKeywordMatch function');
  
  // Example: You could send data to a server
  // fetch('https://your-api.com/log-match', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     keyword: matchedKeyword,
  //     url: pageInfo.url,
  //     title: pageInfo.title,
  //     timestamp: new Date().toISOString()
  //   })
  // });

  // Note: Webhook handling is now done directly in the content script
  // This provides better reliability and eliminates background script dependency issues
  console.log('Keyword match detected - webhook handled by content script');
}

// Handle extension icon click (optional - for extensions without popup)
if (actionAPI && actionAPI.onClicked) {
  actionAPI.onClicked.addListener(function(tab) {
    // This will only trigger if no popup is defined in manifest
    console.log('Extension icon clicked on tab:', tab.id);
  });
}
