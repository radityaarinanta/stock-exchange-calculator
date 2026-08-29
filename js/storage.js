function loadFees() {
  const saved = localStorage.getItem(STORAGE_KEYS.FEES);
  if (saved) {
    try {
      currentFees = JSON.parse(saved);
    } catch (e) {
      currentFees = { ...DEFAULT_FEES };
    }
  } else {
    currentFees = { ...DEFAULT_FEES };
  }
  return currentFees;
}

function saveFees(buyFee, sellFee) {
  currentFees = {
    buy: buyFee,
    sell: sellFee
  };
  localStorage.setItem(STORAGE_KEYS.FEES, JSON.stringify(currentFees));
  return currentFees;
}

function loadWatchlist() {
  const saved = localStorage.getItem(STORAGE_KEYS.WATCHLIST);
  if (saved) {
    try {
      watchlistData = JSON.parse(saved);
    } catch (e) {
      watchlistData = [];
    }
  } else {
    watchlistData = [];
  }
  return watchlistData;
}

function saveWatchlist(list) {
  watchlistData = list;
  localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlistData));
  return watchlistData;
}

function addWatchlistItem(code, target) {
  if (!code || !target) return false;
  watchlistData.push({ code, target });
  saveWatchlist(watchlistData);
  return true;
}

function removeWatchlistItem(index) {
  if (index >= 0 && index < watchlistData.length) {
    watchlistData.splice(index, 1);
    saveWatchlist(watchlistData);
    return true;
  }
  return false;
}

function getDeviceDefaultTheme() {
  const isMobile = window.innerWidth < 768;
  return isMobile ? "dark" : "light";
}

function loadTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
  currentTheme = savedTheme || getDeviceDefaultTheme();
  applyTheme(currentTheme);
  return currentTheme;
}

function saveTheme(theme) {
  currentTheme = theme;
  localStorage.setItem(STORAGE_KEYS.THEME, currentTheme);
  applyTheme(currentTheme);
  return currentTheme;
}

function applyTheme(theme) {
  const root = document.documentElement;
  const themeText = document.getElementById("themeText");
  if (theme === "light") {
    root.classList.add("light");
    root.classList.remove("dark");
    if (themeText) {
      themeText.innerText = "Mode Gelap";
    }
  } else {
    root.classList.remove("light");
    root.classList.add("dark");
    if (themeText) {
      themeText.innerText = "Mode Terang";
    }
  }
}
