// Content script that runs on web pages

// Detect browser and use appropriate API
const isChrome = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
const isFirefox = typeof browser !== 'undefined' && browser.runtime && browser.runtime.id;

// Use the appropriate runtime API
const runtimeAPI = isChrome ? chrome.runtime : browser.runtime;
const storageAPI = isChrome ? chrome.storage : browser.storage;

// Function to check keywords and trigger action if match found
function checkKeywordsAutomatically() {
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
        handleKeywordSearch(keywords, pageInfo);
      });
    } else {
      // Firefox uses Promise-based API
      storageAPI.local.get(['keywords']).then(function(result) {
        const keywords = result.keywords || [];
        handleKeywordSearch(keywords, pageInfo);
      }).catch(function(error) {
        console.error('Error checking keywords:', error);
      });
    }
    
  } catch (error) {
    console.error('Error in automatic keyword check:', error);
  }
}

function handleKeywordSearch(keywords, pageInfo) {

  let matchedKeyword = null;
  let inUrl;
  const lowerTitle = pageInfo.title.toLowerCase();
  const lowerUrl = pageInfo.url.toLowerCase();

  // Check if any keyword matches the title or URL
  for (let keyword of keywords) {   
    // keyword is already saved in lowercase
    const kwHasSpecialChars = /[^a-zA-Z0-9]+/.test(keyword);

    if (!kwHasSpecialChars) { // whole-word search
      const splitTitle = lowerTitle.split(/[^a-zA-Z0-9]+/);
      for (let word of splitTitle) {
        if (word === keyword) {
          matchedKeyword = keyword;
          inUrl = false;
          break;
        }
      }
      if (!matchedKeyword) {
        const splitUrl = lowerUrl.split(/[^a-zA-Z0-9]+/);
        for (let word of splitUrl) {
          if (word === keyword) {
            matchedKeyword = keyword;
            inUrl = true;
            break;
          }
        }
      }
    } else { // substring search
      if (lowerTitle.includes(keyword)) {
        matchedKeyword = keyword;
        inUrl = false;
        break;
      } else if (lowerUrl.includes(keyword)) {
        matchedKeyword = keyword;
        inUrl = true;
        break;
      }
    }
  }
  
  // If match found, trigger the action
  if (matchedKeyword) {
    console.log('[Keyword Monitor] Match:', matchedKeyword, 'Location:', inUrl ? 'URL' : 'Title');
    // Handle webhook directly from content script (primary method)
    handleWebhookDirectly(matchedKeyword, pageInfo, inUrl);
    // Show visual indicator
    showMatchIndicator(matchedKeyword, inUrl);
  }
  
}

// Primary function to handle webhook directly from content script
function handleWebhookDirectly(matchedKeyword, pageInfo, inUrl) {
  console.log('=== PRIMARY: Handling webhook directly from content script ===');
  
  // Get webhook settings from storage
  if (isChrome) {
    storageAPI.local.get(['discordWebhookUrl', 'alertUsername'], function(result) {
      const webhookUrl = result.discordWebhookUrl;
      const alertUsername = result.alertUsername || 'anonymous user';
      const pageTitle = (pageInfo && pageInfo.title) ? pageInfo.title : '(no title)';
      
      if (!webhookUrl) {
        console.warn('Discord webhook URL not set. Cannot send alert.');
        return;
      }

      const urlMessage = inUrl ? ` in URL` : ` in title`;
      const content = `**ALERT:** user **${alertUsername}** viewed page **"${pageTitle}"** which was flagged because of keyword **"${matchedKeyword}"**` + urlMessage;

      console.log('Primary: Sending Discord webhook to:', webhookUrl);
      
      const request = new XMLHttpRequest();
      request.open("POST", webhookUrl);
      request.setRequestHeader('Content-type', 'application/json');
      
      const params = {
        username: "Keyword Monitor",
        avatar_url: "",
        content: content
      };

      request.onreadystatechange = function() {
        if (request.readyState === 4) {
          console.log('Primary Webhook response status:', request.status);
          if (request.status !== 204) {
            console.error('Primary Webhook failed with status:', request.status, 'Response:', request.responseText);
          } else {
            console.log('Primary Webhook sent successfully!');
          }
        }
      };
      
      request.onerror = function() {
        console.error('Primary Webhook request failed - network error');
      };
      
      request.send(JSON.stringify(params));
    });
  } else {
    // Firefox fallback
    storageAPI.local.get(['discordWebhookUrl', 'alertUsername']).then(function(result) {
      const webhookUrl = result.discordWebhookUrl;
      const alertUsername = result.alertUsername || 'anonymous user';
      const pageTitle = (pageInfo && pageInfo.title) ? pageInfo.title : '(no title)';
      
      if (!webhookUrl) {
        console.warn('Discord webhook URL not set. Cannot send alert.');
        return;
      }

      const urlMessage = inUrl ? ` in URL` : ` in title`;
      const content = `**ALERT:** user **${alertUsername}** viewed page **"${pageTitle}"** which was flagged because of keyword **"${matchedKeyword}"**` + urlMessage;

      console.log('Primary: Sending Discord webhook to:', webhookUrl);
      
      const request = new XMLHttpRequest();
      request.open("POST", webhookUrl);
      request.setRequestHeader('Content-type', 'application/json');
      
      const params = {
        username: "Keyword Monitor",
        avatar_url: "",
        content: content
      };

      request.onreadystatechange = function() {
        if (request.readyState === 4) {
          console.log('Primary Webhook response status:', request.status);
          if (request.status !== 204) {
            console.error('Primary Webhook failed with status:', request.status, 'Response:', request.responseText);
          } else {
            console.log('Primary Webhook sent successfully!');
          }
        }
      };
      
      request.onerror = function() {
        console.error('Primary Webhook request failed - network error');
      };
      
      request.send(JSON.stringify(params));
    }).catch(function(error) {
      console.error('Error in primary webhook:', error);
    });
  }
}

// Function to show visual indicator when keyword is matched
function showMatchIndicator(matchedKeyword, inUrl) {
  // Remove any existing indicator
  const existingIndicator = document.getElementById('keyword-monitor-indicator');
  if (existingIndicator) {
    existingIndicator.remove();
  }
  
  // Create new indicator
  const indicator = document.createElement('div');
  indicator.id = 'keyword-monitor-indicator';
  indicator.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    font-size: 14px;
    font-weight: 500;
    z-index: 10000;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    animation: slideIn 0.3s ease-out;
    max-width: 300px;
    word-wrap: break-word;
  `;
  
  const urlMessage = inUrl ? ` in URL` : ` in title`;
  indicator.innerHTML = `
    <div style="display: flex; align-items: center; gap: 10px;">
      <div style="font-size: 18px;">🔍</div>
      <div>
        <div style="font-weight: 600; margin-bottom: 5px;">Keyword Match Found!</div>
        <div style="font-size: 12px; opacity: 0.9;">"${matchedKeyword}" detected "${urlMessage}"</div>
      </div>
    </div>
  `;
  
  // Add CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
  
  // Add to page
  document.body.appendChild(indicator);
  
  // Remove indicator after 5 seconds
  setTimeout(() => {
    if (indicator.parentNode) {
      indicator.style.animation = 'slideOut 0.3s ease-in';
      indicator.style.transform = 'translateX(100%)';
      indicator.style.opacity = '0';
      setTimeout(() => {
        if (indicator.parentNode) {
          indicator.parentNode.removeChild(indicator);
        }
      }, 300);
    }
  }, 5000);
}

// Listen for messages from popup (for manual checking)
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

// Run automatic check when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for the page to fully load
    setTimeout(checkKeywordsAutomatically, 1000);
  });
} else {
  // Page is already loaded
  setTimeout(checkKeywordsAutomatically, 1000);
}

// Also check when the page URL changes (for SPAs)
let currentUrl = window.location.href;
const observer = new MutationObserver(function() {
  if (window.location.href !== currentUrl) {
    currentUrl = window.location.href;
    setTimeout(checkKeywordsAutomatically, 1000);
  }
});

observer.observe(document, { subtree: true, childList: true });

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
