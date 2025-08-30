// Browser detection and API polyfill
// This file provides a unified API for both Chrome and Firefox

// Detect browser
const isChrome = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id;
const isFirefox = typeof browser !== 'undefined' && browser.runtime && browser.runtime.id;

// Create unified API
const unifiedAPI = {
  // Storage API
  storage: {
    local: {
      get: function(keys) {
        if (isChrome) {
          return new Promise((resolve, reject) => {
            chrome.storage.local.get(keys, (result) => {
              if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message));
              } else {
                resolve(result);
              }
            });
          });
        } else if (isFirefox) {
          return browser.storage.local.get(keys);
        }
      },
      set: function(items) {
        if (isChrome) {
          return new Promise((resolve, reject) => {
            chrome.storage.local.set(items, () => {
              if (chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message));
              } else {
                resolve();
              }
            });
          });
        } else if (isFirefox) {
          return browser.storage.local.set(items);
        }
      }
    }
  },
  
  // Tabs API
  tabs: {
    query: function(queryInfo) {
      if (isChrome) {
        return new Promise((resolve, reject) => {
          chrome.tabs.query(queryInfo, (tabs) => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve(tabs);
            }
          });
        });
      } else if (isFirefox) {
        return browser.tabs.query(queryInfo);
      }
    },
    sendMessage: function(tabId, message) {
      if (isChrome) {
        return new Promise((resolve, reject) => {
          chrome.tabs.sendMessage(tabId, message, (response) => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve(response);
            }
          });
        });
      } else if (isFirefox) {
        return browser.tabs.sendMessage(tabId, message);
      }
    }
  },
  
  // Runtime API
  runtime: {
    sendMessage: function(message) {
      if (isChrome) {
        return new Promise((resolve, reject) => {
          chrome.runtime.sendMessage(message, (response) => {
            if (chrome.runtime.lastError) {
              reject(new Error(chrome.runtime.lastError.message));
            } else {
              resolve(response);
            }
          });
        });
      } else if (isFirefox) {
        return browser.runtime.sendMessage(message);
      }
    },
    onMessage: {
      addListener: function(callback) {
        if (isChrome) {
          chrome.runtime.onMessage.addListener(callback);
        } else if (isFirefox) {
          browser.runtime.onMessage.addListener(callback);
        }
      }
    },
    onInstalled: {
      addListener: function(callback) {
        if (isChrome) {
          chrome.runtime.onInstalled.addListener(callback);
        } else if (isFirefox) {
          browser.runtime.onInstalled.addListener(callback);
        }
      }
    }
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = unifiedAPI;
} else {
  window.unifiedAPI = unifiedAPI;
}
