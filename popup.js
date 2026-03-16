document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('enabledToggle');
  const statusText = document.getElementById('statusText');

  function updateUI(enabled) {
    toggle.checked = enabled;
    statusText.textContent = enabled ? 'Active' : 'Paused';
  }

  // Read current state (default to true — active on first install)
  chrome.storage.local.get({ enabled: true }, (result) => {
    updateUI(result.enabled);
  });

  // Write on toggle change
  toggle.addEventListener('change', () => {
    const enabled = toggle.checked;
    chrome.storage.local.set({ enabled });
    updateUI(enabled);
  });
});
