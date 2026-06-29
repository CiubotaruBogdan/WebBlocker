document.addEventListener('DOMContentLoaded', () => {
  const siteInput = document.getElementById('siteInput');
  const addBtn = document.getElementById('addBtn');
  const siteList = document.getElementById('siteList');
  const timeEnabledCb = document.getElementById('timeEnabled');
  const timeInputs = document.getElementById('timeInputs');
  const startTime = document.getElementById('startTime');
  const endTime = document.getElementById('endTime');

  chrome.storage.local.get(['sites', 'timeEnabled', 'startTime', 'endTime'], (data) => {
    (data.sites || []).forEach(addSiteItem);
    timeEnabledCb.checked = !!data.timeEnabled;
    if (data.timeEnabled) timeInputs.classList.remove('hidden');
    startTime.value = data.startTime || '09:00';
    endTime.value = data.endTime || '17:00';
  });

  const quickBlock = document.getElementById('quickBlock');
  const quickBlockBtn = document.getElementById('quickBlockBtn');
  const currentSiteSpan = document.getElementById('currentSite');

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = tabs[0]?.url;
    if (!url || url.startsWith('chrome://') || url.startsWith('chrome-extension://')) return;
    let hostname;
    try {
      hostname = new URL(url).hostname.replace(/^www\./, '');
    } catch { return; }

    siteInput.value = hostname;
    currentSiteSpan.textContent = hostname;
    quickBlock.classList.remove('hidden');

    chrome.storage.local.get(['sites'], (data) => {
      const sites = data.sites || [];
      if (sites.includes(hostname)) {
        quickBlockBtn.classList.add('blocked');
        quickBlockBtn.querySelector('.qb-label').textContent = 'Blocat';
        quickBlockBtn.disabled = true;
      }
    });

    quickBlockBtn.addEventListener('click', () => {
      chrome.storage.local.get(['sites'], (data) => {
        const sites = data.sites || [];
        if (sites.includes(hostname)) return;
        sites.push(hostname);
        chrome.storage.local.set({ sites }, () => {
          addSiteItem(hostname);
          siteInput.value = '';
          quickBlockBtn.classList.add('blocked');
          quickBlockBtn.querySelector('.qb-label').textContent = 'Blocat';
          quickBlockBtn.disabled = true;
        });
      });
    });
  });

  addBtn.addEventListener('click', addSite);
  siteInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') addSite(); });

  function addSite() {
    const raw = siteInput.value.trim().toLowerCase();
    if (!raw) return;
    const site = raw
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .split('/')[0];
    if (!site) return;

    chrome.storage.local.get(['sites'], (data) => {
      const sites = data.sites || [];
      if (sites.includes(site)) { siteInput.value = ''; return; }
      sites.push(site);
      chrome.storage.local.set({ sites }, () => {
        addSiteItem(site);
        siteInput.value = '';
        siteInput.focus();
      });
    });
  }

  function addSiteItem(site) {
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = site;
    const btn = document.createElement('button');
    btn.textContent = '×';
    btn.title = 'Șterge';
    btn.addEventListener('click', () => {
      chrome.storage.local.get(['sites'], (data) => {
        const sites = (data.sites || []).filter(s => s !== site);
        chrome.storage.local.set({ sites }, () => li.remove());
      });
    });
    li.appendChild(span);
    li.appendChild(btn);
    siteList.appendChild(li);
  }

  timeEnabledCb.addEventListener('change', () => {
    timeInputs.classList.toggle('hidden', !timeEnabledCb.checked);
    saveTime();
  });

  startTime.addEventListener('change', saveTime);
  endTime.addEventListener('change', saveTime);

  function saveTime() {
    chrome.storage.local.set({
      timeEnabled: timeEnabledCb.checked,
      startTime: startTime.value,
      endTime: endTime.value
    });
  }
});
