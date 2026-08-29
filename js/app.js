function initURLParameters() {
  const params = new URLSearchParams(window.location.search);
  const ticker = params.get("ticker");
  const price = params.get("price") || params.get("buy");
  const sell = params.get("sell");
  const lot = params.get("lot");

  if (price && document.getElementById("p_buy")) {
    document.getElementById("p_buy").value = price;
  }
  if (sell && document.getElementById("p_sell")) {
    document.getElementById("p_sell").value = sell;
  }
  if (lot && document.getElementById("p_lot")) {
    document.getElementById("p_lot").value = lot;
  }
  if (price && document.getElementById("div_price")) {
    document.getElementById("div_price").value = price;
  }
  if (price && document.getElementById("ps_entry")) {
    document.getElementById("ps_entry").value = price;
  }
  if (ticker && document.getElementById("ws_code")) {
    document.getElementById("ws_code").value = ticker.toUpperCase();
  }

  if (price && lot) {
    handleProfitCalc();
  }
}

function initInputListeners() {
  const pBuy = document.getElementById("p_buy");
  const pLot = document.getElementById("p_lot");
  const pSell = document.getElementById("p_sell");

  if (pBuy) pBuy.addEventListener("input", handleProfitCalc);
  if (pLot) pLot.addEventListener("input", handleProfitCalc);
  if (pSell) pSell.addEventListener("input", handleProfitCalc);

  document.querySelectorAll(".avg-p").forEach((el) => el.addEventListener("input", handleAvgCalc));
  document.querySelectorAll(".avg-l").forEach((el) => el.addEventListener("input", handleAvgCalc));

  const psCap = document.getElementById("ps_cap");
  const psRisk = document.getElementById("ps_risk");
  const psEntry = document.getElementById("ps_entry");
  const psSl = document.getElementById("ps_sl");

  if (psCap) psCap.addEventListener("input", handlePositionCalc);
  if (psRisk) psRisk.addEventListener("input", handlePositionCalc);
  if (psEntry) psEntry.addEventListener("input", handlePositionCalc);
  if (psSl) psSl.addEventListener("input", handlePositionCalc);

  const divPrice = document.getElementById("div_price");
  const divDps = document.getElementById("div_dps");
  const divLot = document.getElementById("div_lot");

  if (divPrice) divPrice.addEventListener("input", handleDividendCalc);
  if (divDps) divDps.addEventListener("input", handleDividendCalc);
  if (divLot) divLot.addEventListener("input", handleDividendCalc);

  const compInit = document.getElementById("comp_init");
  const compRate = document.getElementById("comp_rate");
  const compYear = document.getElementById("comp_year");

  if (compInit) compInit.addEventListener("input", handleCompoundingCalc);
  if (compRate) compRate.addEventListener("input", handleCompoundingCalc);
  if (compYear) compYear.addEventListener("input", handleCompoundingCalc);

  const wsCode = document.getElementById("ws_code");
  const wsTarget = document.getElementById("ws_target");
  if (wsTarget) {
    wsTarget.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handleAddWatchlist();
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadTheme();

  const fees = loadFees();
  const buyInput = document.getElementById("set_fee_buy");
  const sellInput = document.getElementById("set_fee_sell");
  if (buyInput) buyInput.value = fees.buy;
  if (sellInput) sellInput.value = fees.sell;

  loadWatchlist();
  renderWatchlist();
  initInputListeners();
  initURLParameters();
});
