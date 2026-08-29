const DEFAULT_FEES = {
  buy: 0.15,
  sell: 0.25
};

const STORAGE_KEYS = {
  FEES: "stock_fees",
  WATCHLIST: "stock_watchlist",
  THEME: "stock_theme"
};

let currentFees = { ...DEFAULT_FEES };
let watchlistData = [];
let currentTheme = "dark";
