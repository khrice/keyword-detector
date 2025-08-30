// Content script that runs on web pages

// Detect browser and use appropriate API
const isChrome = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
const isFirefox = typeof browser !== 'undefined' && browser.runtime && browser.runtime.id;

// Use the appropriate runtime API
const runtimeAPI = isChrome ? chrome.runtime : browser.runtime;
const storageAPI = isChrome ? chrome.storage : browser.storage;

// Listen for messages from popup
runtimeAPI.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === "checkKeywords") {
    try {
      // Get the current page information
      const pageInfo = {
        title: document.title,
        url: window.location.href,
        hostname: window.location.hostname
      };
      
      // Get saved keywords from storage
      if (isChrome) {
        storageAPI.local.get(['keywords'], function(result) {
          const keywords = result.keywords || [];
          let matchedKeyword = null;
          
          // Check if any keyword matches the title or URL
          for (let keyword of keywords) {
            const lowerKeyword = keyword.toLowerCase();
            const lowerTitle = pageInfo.title.toLowerCase();
            const lowerUrl = pageInfo.url.toLowerCase();
            
            if (lowerTitle.includes(lowerKeyword) || lowerUrl.includes(lowerKeyword)) {
              matchedKeyword = keyword;
              break;
            }
          }
          
          // Send response back to popup
          if (matchedKeyword) {
            sendResponse({
              matched: true,
              matchedKeyword: matchedKeyword,
              pageInfo: pageInfo
            });
          } else {
            sendResponse({
              matched: false,
              pageInfo: pageInfo
            });
          }
        });
      } else {
        // Firefox uses Promise-based API
        storageAPI.local.get(['keywords']).then(function(result) {
          const keywords = result.keywords || [];
          let matchedKeyword = null;
          
          // Check if any keyword matches the title or URL
          for (let keyword of keywords) {
            const lowerKeyword = keyword.toLowerCase();
            const lowerTitle = pageInfo.title.toLowerCase();
            const lowerUrl = pageInfo.url.toLowerCase();
            
            if (lowerTitle.includes(lowerKeyword) || lowerUrl.includes(lowerKeyword)) {
              matchedKeyword = keyword;
              break;
            }
          }
          
          // Send response back to popup
          if (matchedKeyword) {
            sendResponse({
              matched: true,
              matchedKeyword: matchedKeyword,
              pageInfo: pageInfo
            });
          } else {
            sendResponse({
              matched: false,
              pageInfo: pageInfo
            });
          }
        }).catch(function(error) {
          console.error('Error checking keywords:', error);
          sendResponse({
            matched: false,
            error: error.message,
            pageInfo: pageInfo
          });
        });
      }
      
    } catch (error) {
      sendResponse({
        matched: false,
        error: error.message
      });
    }
  }
  
  // Return true to indicate we will send a response asynchronously
  return true;
});

// Example: Add a small indicator to show the extension is active
function addExtensionIndicator() {
  const indicator = document.createElement('div');
  indicator.id = 'chrome-extension-indicator';
  indicator.style.cssText = `
    position: fixed;
    top: 10px;
    right: 10px;
    background: #4285f4;
    color: white;
    padding: 5px 10px;
    border-radius: 15px;
    font-size: 12px;
    z-index: 10000;
    opacity: 0.8;
    pointer-events: none;
  `;
  indicator.textContent = 'Extension Active';
  document.body.appendChild(indicator);
  
  // Remove indicator after 3 seconds
  setTimeout(() => {
    if (indicator.parentNode) {
      indicator.parentNode.removeChild(indicator);
    }
  }, 3000);
}

// Add indicator when page loads (optional)
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addExtensionIndicator);
} else {
  addExtensionIndicator();
}
