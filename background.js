// Rings alarms, timers and calendar reminders even when no Rockpool tab is open.
chrome.action.onClicked.addListener(() => chrome.tabs.create({ url: 'index.html' }));

function nextTime(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date();
  d.setHours(h, m, 0, 0);
  if (d <= Date.now()) d.setDate(d.getDate() + 1);
  return +d;
}

chrome.alarms.onAlarm.addListener(async alarm => {
  const key = 'ring:' + alarm.name;
  const info = (await chrome.storage.local.get(key))[key];
  if (!info) return;
  if (info.daily) chrome.alarms.create(alarm.name, { when: nextTime(info.daily) });
  else await chrome.storage.local.remove(key);
  if (chrome.notifications) {
    chrome.notifications.create(alarm.name + ':' + Date.now(), {
      type: 'basic', iconUrl: 'icons/128.png', title: info.title, message: info.body || '', requireInteraction: true
    });
  }
  chrome.runtime.sendMessage({ type: 'ring', name: alarm.name, info }).catch(() => {});
});

// Alarms can be lost when Chrome updates or restarts, so rebuild them from storage.
async function rebuild() {
  const all = await chrome.storage.local.get(null);
  for (const [key, info] of Object.entries(all)) {
    if (!key.startsWith('ring:')) continue;
    const name = key.slice(5);
    if (await chrome.alarms.get(name)) continue;
    chrome.alarms.create(name, { when: info.daily ? nextTime(info.daily) : Math.max(info.when, Date.now() + 1000) });
  }
}
chrome.runtime.onStartup.addListener(rebuild);
chrome.runtime.onInstalled.addListener(rebuild);

// After an update started from the popup, open Rockpool again: reloading closes its tabs.
chrome.storage.local.get('reopen').then(async s => {
  if (!s.reopen) return;
  await chrome.storage.local.remove('reopen');
  chrome.tabs.create({ url: 'index.html' });
});
