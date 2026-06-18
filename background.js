chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== 'loading' || !tab.url) return;

  const blockedPageUrl = chrome.runtime.getURL('blocked.html');
  if (tab.url.startsWith(blockedPageUrl)) return;

  let hostname;
  try {
    hostname = new URL(tab.url).hostname.replace(/^www\./, '');
  } catch {
    return;
  }

  chrome.storage.local.get(['sites', 'timeEnabled', 'startTime', 'endTime'], (data) => {
    const sites = data.sites || [];
    if (sites.length === 0) return;

    const isBlocked = sites.some(site => {
      const clean = site.replace(/^www\./, '');
      return hostname === clean || hostname.endsWith('.' + clean);
    });

    if (!isBlocked) return;

    if (data.timeEnabled) {
      const now = new Date();
      const current = now.getHours() * 60 + now.getMinutes();
      const [sh, sm] = (data.startTime || '00:00').split(':').map(Number);
      const [eh, em] = (data.endTime || '23:59').split(':').map(Number);
      const start = sh * 60 + sm;
      const end = eh * 60 + em;

      if (start <= end) {
        if (current < start || current > end) return;
      } else {
        if (current < start && current > end) return;
      }
    }

    chrome.tabs.update(tabId, {
      url: blockedPageUrl + '?site=' + encodeURIComponent(hostname)
    });
  });
});
