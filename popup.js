document.addEventListener('DOMContentLoaded', function() {
  // Provide a unified, promise-based API (uses browser if available; wraps chrome otherwise)
  const unifiedAPI = (typeof browser !== 'undefined' && browser.runtime)
    ? browser
    : (function() {
        if (typeof chrome === 'undefined' || !chrome.runtime) return null;
        const promisify = fn => (...args) => new Promise((resolve, reject) => {
          try {
            fn(...args, result => {
              const err = chrome.runtime && chrome.runtime.lastError;
              if (err) reject(err); else resolve(result);
            });
          } catch (e) { reject(e); }
        });
        return {
          storage: {
            local: {
              get: (keys) => promisify(chrome.storage.local.get)(keys),
              set: (items) => promisify(chrome.storage.local.set)(items)
            }
          },
          tabs: {
            query: (queryInfo) => promisify(chrome.tabs.query)(queryInfo),
            sendMessage: (tabId, message) => promisify(chrome.tabs.sendMessage)(tabId, message)
          }
        };
      })();

  if (!unifiedAPI) {
    console.error('Keyword Monitor: No extension API available');
    return;
  }
  const keywordInput = document.getElementById('keywordInput');
  const saveKeywordsBtn = document.getElementById('saveKeywords');
  const checkPageBtn = document.getElementById('checkPage');
  const resultDiv = document.getElementById('result');
  const keywordListDiv = document.getElementById('keywordList');
  const lastMatchDiv = document.getElementById('lastMatch');
  const alertUsernameInput = document.getElementById('alertUsernameInput');
  const discordWebhookInput = document.getElementById('discordWebhookInput');
  const saveSettingsBtn = document.getElementById('saveSettings');

  // Load saved keywords and last match on popup open
  loadKeywords();
  loadLastMatch();
  loadSettings();

  // Handle save keywords button
  saveKeywordsBtn.addEventListener('click', function() {
    let keywords = keywordInput.value
      .toLowerCase()
      .split('\n')
      .map(keyword => keyword.trim())
      .filter(keyword => keyword.length > 0);
    
    unifiedAPI.storage.local.set({keywords: keywords}).then(function() {
      resultDiv.innerHTML = '<p style="color: green;">Keywords saved successfully!</p>';
      loadKeywords();
      keywordInput.value = '';
    }).catch(function(error) {
      resultDiv.innerHTML = '<p style="color: red;">Error saving keywords: ' + error.message + '</p>';
    });
  });

  // Handle check page button
  checkPageBtn.addEventListener('click', function() {
    unifiedAPI.tabs.query({active: true, currentWindow: true}).then(function(tabs) {
      const activeTab = tabs[0];
      
      unifiedAPI.tabs.sendMessage(activeTab.id, {action: "checkKeywords"}).then(function(response) {
        if (response && response.matched) {
          resultDiv.innerHTML = '<p style="color: orange;">Keyword match found: ' + response.matchedKeyword + '</p>';
          // Call the empty function when keyword is matched
          handleKeywordMatch(response.matchedKeyword, response.pageInfo);
        } else {
          resultDiv.innerHTML = '<p style="color: blue;">No keyword matches found on this page.</p>';
        }
      }).catch(function(error) {
        resultDiv.innerHTML = '<p style="color: red;">Error checking page: ' + error.message + '</p>';
      });
    }).catch(function(error) {
      resultDiv.innerHTML = '<p style="color: red;">Could not access active tab.</p>';
    });
  });

  // Handle save settings button
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener('click', function() {
      const username = (alertUsernameInput && alertUsernameInput.value || '').trim();
      const webhook = (discordWebhookInput && discordWebhookInput.value || '').trim();

      unifiedAPI.storage.local.set({
        alertUsername: username,
        discordWebhookUrl: webhook
      }).then(function() {
        resultDiv.innerHTML = '<p style="color: green;">Settings saved successfully!</p>';
      }).catch(function(error) {
        resultDiv.innerHTML = '<p style="color: red;">Error saving settings: ' + error.message + '</p>';
      });
    });
  }

  // Function to load and display saved keywords
  function loadKeywords() {
    unifiedAPI.storage.local.get(['keywords']).then(function(result) {
      const keywords = result.keywords || [];
      if (keywords.length > 0) {
        keywordListDiv.innerHTML = keywords.map(keyword => 
          '<span class="keyword-tag">' + keyword + '</span>'
        ).join('');
      } else {
        keywordListDiv.innerHTML = '<p style="color: gray;">No keywords saved yet.</p>';
      }
    }).catch(function(error) {
      console.error('Error loading keywords:', error);
      keywordListDiv.innerHTML = '<p style="color: red;">Error loading keywords.</p>';
    });
  }

  // Load settings into fields
  function loadSettings() {
    unifiedAPI.storage.local.get(['alertUsername', 'discordWebhookUrl']).then(function(result) {
      if (alertUsernameInput) {
        alertUsernameInput.value = result.alertUsername || '';
      }
      if (discordWebhookInput) {
        discordWebhookInput.value = result.discordWebhookUrl || '';
      }
    }).catch(function(error) {
      console.error('Error loading settings:', error);
    });
  }

  // Function to load and display last match
  function loadLastMatch() {
    unifiedAPI.storage.local.get(['extensionData']).then(function(result) {
      const data = result.extensionData || {};
      if (data.lastMatch) {
        const match = data.lastMatch;
        const matchTime = new Date(match.timestamp).toLocaleString();
        
        lastMatchDiv.innerHTML = `
          <div class="match-info">
            <span class="match-keyword">"${match.keyword}"</span> found on
          </div>
          <div class="match-url">${match.url}</div>
          <div class="match-time">${matchTime}</div>
        `;
      } else {
        lastMatchDiv.innerHTML = '<p style="color: gray;">No matches yet</p>';
      }
    }).catch(function(error) {
      console.error('Error loading last match:', error);
      lastMatchDiv.innerHTML = '<p style="color: red;">Error loading match data</p>';
    });
  }

  // Empty function that gets called when a keyword match is found
  function handleKeywordMatch(matchedKeyword, pageInfo) {
    // This is the empty function you can implement with your custom logic
    console.log('Keyword matched:', matchedKeyword);
    console.log('Page info:', pageInfo);
    alert('Keyword matched: ' + matchedKeyword);
    
    // TODO: Add your custom logic here
    // Examples:
    // - Send data to a server
    // - Show a notification
    // - Log the activity
    // - Trigger other actions
    
    // For now, just log to console
    console.log('Keyword match detected - implement your custom logic here');
  }
});
