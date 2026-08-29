function openTab(name) {
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.add("hidden");
  });
  document.querySelectorAll(".enterprise-nav-tab").forEach((btn) => {
    btn.classList.remove("active");
  });

  const selectedTab = document.getElementById(name);
  const selectedBtn = document.getElementById("btn-" + name);

  if (selectedTab) {
    selectedTab.classList.remove("hidden");
  }
  if (selectedBtn) {
    selectedBtn.classList.add("active");
  }
}

function toggleSettings(show) {
  const modal = document.getElementById("settingsModal");
  if (!modal) return;
  if (show) {
    modal.classList.add("active");
  } else {
    modal.classList.remove("active");
  }
}

function toggleTheme() {
  const nextTheme = currentTheme === "light" ? "dark" : "light";
  saveTheme(nextTheme);
  if (typeof refreshChartsTheme === "function") {
    refreshChartsTheme();
  }
}

function handleSaveSettings() {
  const buyFeeInput = document.getElementById("set_fee_buy");
  const sellFeeInput = document.getElementById("set_fee_sell");
  const buyFee = parseVal(buyFeeInput.value);
  const sellFee = parseVal(sellFeeInput.value);

  saveFees(buyFee, sellFee);
  toggleSettings(false);
}

function handleProfitCalc() {
  const buyPrice = parseVal(document.getElementById("p_buy").value);
  const lotCount = parseVal(document.getElementById("p_lot").value);
  const sellPrice = parseVal(document.getElementById("p_sell").value);

  if (!buyPrice || !lotCount) return;

  const result = calculateProfit(buyPrice, lotCount, sellPrice, currentFees.sell);
  if (!result) return;

  const resProfitEl = document.getElementById("resProfit");
  const pillEl = document.getElementById("resPill");
  const netBoxEl = document.getElementById("netBox");
  const resNetEl = document.getElementById("resNet");

  resProfitEl.innerText = fmt(result.floatingProfit);
  if (result.floatingProfit > 0) {
    resProfitEl.className = "metric-hero text-emerald-500 my-1.5 sm:my-2";
    pillEl.className = "inline-flex items-center px-3 py-1 rounded text-xs font-bold metric-badge-gain mb-3 sm:mb-4";
    pillEl.innerText = "+" + result.floatingPct.toFixed(2) + "%";
  } else if (result.floatingProfit < 0) {
    resProfitEl.className = "metric-hero text-rose-500 my-1.5 sm:my-2";
    pillEl.className = "inline-flex items-center px-3 py-1 rounded text-xs font-bold metric-badge-loss mb-3 sm:mb-4";
    pillEl.innerText = result.floatingPct.toFixed(2) + "%";
  } else {
    resProfitEl.className = "metric-hero text-slate-400 my-1.5 sm:my-2";
    pillEl.className = "inline-flex items-center px-3 py-1 rounded text-xs font-bold metric-badge-neutral mb-3 sm:mb-4";
    pillEl.innerText = "0.00%";
  }

  if (netBoxEl) {
    netBoxEl.classList.remove("hidden");
  }
  if (resNetEl) {
    resNetEl.innerText = fmt(result.netProfit);
  }

  const modalGrossEl = document.getElementById("resModalGross");
  const marketValEl = document.getElementById("resMarketVal");
  if (modalGrossEl) modalGrossEl.innerText = fmt(result.modalGross);
  if (marketValEl) marketValEl.innerText = fmt(result.marketValue);

  renderProfitChart(result.modalGross, result.marketValue);
}

function resetProfitCalc() {
  const pBuy = document.getElementById("p_buy");
  const pLot = document.getElementById("p_lot");
  const pSell = document.getElementById("p_sell");
  if (pBuy) pBuy.value = "";
  if (pLot) pLot.value = "";
  if (pSell) pSell.value = "";

  const resProfitEl = document.getElementById("resProfit");
  const pillEl = document.getElementById("resPill");
  const netBoxEl = document.getElementById("netBox");
  const resNetEl = document.getElementById("resNet");
  const modalGrossEl = document.getElementById("resModalGross");
  const marketValEl = document.getElementById("resMarketVal");

  if (resProfitEl) {
    resProfitEl.innerText = "Rp 0";
    resProfitEl.className = "metric-hero text-slate-400 my-1.5 sm:my-2";
  }
  if (pillEl) {
    pillEl.className = "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded text-xs font-bold metric-badge-neutral mb-3 sm:mb-4";
    pillEl.innerText = "0.00%";
  }
  if (netBoxEl) netBoxEl.classList.add("hidden");
  if (resNetEl) resNetEl.innerText = "Rp 0";
  if (modalGrossEl) modalGrossEl.innerText = "Rp 0";
  if (marketValEl) marketValEl.innerText = "Rp 0";

  if (profitChartInstance) {
    profitChartInstance.destroy();
    profitChartInstance = null;
  }
}

function addAvgRow() {
  const container = document.getElementById("avg-list");
  if (!container) return;

  const row = document.createElement("div");
  row.className = "avg-row flex gap-2 sm:gap-3 items-center";
  row.innerHTML = `
    <div class="input-group flex-1">
      <span class="input-prefix">RP</span>
      <input type="text" inputmode="decimal" class="avg-p form-control-enterprise input-with-prefix text-right font-medium" placeholder="0">
    </div>
    <div class="input-group flex-1">
      <input type="text" inputmode="numeric" class="avg-l form-control-enterprise input-with-suffix text-center font-medium" placeholder="0">
      <span class="input-suffix">LOT</span>
    </div>
    <button type="button" onclick="removeAvgRow(this)" class="w-8 sm:w-10 h-8 sm:h-10 shrink-0 flex items-center justify-center rounded btn-enterprise-secondary hover:text-rose-500 text-xs font-bold transition" title="Hapus Baris">
      X
    </button>
  `;
  container.appendChild(row);

  const newP = row.querySelector(".avg-p");
  const newL = row.querySelector(".avg-l");
  newP.addEventListener("input", handleAvgCalc);
  newL.addEventListener("input", handleAvgCalc);
}

function removeAvgRow(buttonElement) {
  const row = buttonElement.closest(".avg-row");
  const allRows = document.querySelectorAll(".avg-row");
  if (row) {
    if (allRows.length > 1) {
      row.remove();
    } else {
      const p = row.querySelector(".avg-p");
      const l = row.querySelector(".avg-l");
      if (p) p.value = "";
      if (l) l.value = "";
    }
    handleAvgCalc();
  }
}

function handleAvgCalc() {
  const priceInputs = document.querySelectorAll(".avg-p");
  const lotInputs = document.querySelectorAll(".avg-l");
  const entries = [];

  priceInputs.forEach((pInput, idx) => {
    const p = parseVal(pInput.value);
    const l = parseVal(lotInputs[idx]?.value);
    if (p > 0 && l > 0) {
      entries.push({ price: p, lot: l });
    }
  });

  const result = calculateAverageDown(entries);

  const resAvgEl = document.getElementById("resAvg");
  const resTotalLotEl = document.getElementById("resTotalLotAvg");
  const resTotalValEl = document.getElementById("resTotalValAvg");

  if (resAvgEl) resAvgEl.innerText = "Rp " + fmtDec(result.avgPrice);
  if (resTotalLotEl) resTotalLotEl.innerText = result.totalLot.toLocaleString("id-ID") + " Lot";
  if (resTotalValEl) resTotalValEl.innerText = fmt(result.totalCapital);
}

function handlePositionCalc() {
  const cap = parseVal(document.getElementById("ps_cap").value);
  const rPct = parseVal(document.getElementById("ps_risk").value);
  const ent = parseVal(document.getElementById("ps_entry").value);
  const sl = parseVal(document.getElementById("ps_sl").value);

  if (!cap || !rPct || !ent || !sl) return;

  const result = calculatePositionSizing(cap, rPct, ent, sl);
  if (!result.isValid) {
    alert(result.message);
    return;
  }

  const resMaxLotEl = document.getElementById("resMaxLot");
  const resRiskAmountEl = document.getElementById("resRiskAmount");
  const resPosValEl = document.getElementById("resPosVal");

  if (resMaxLotEl) resMaxLotEl.innerText = result.maxLots.toLocaleString("id-ID") + " Lot";
  if (resRiskAmountEl) resRiskAmountEl.innerText = "Toleransi Risiko: " + fmt(result.riskAmount);
  if (resPosValEl) resPosValEl.innerText = "Total Nilai Posisi: " + fmt(result.maxLots * ent * 100);
}

function resetPositionCalc() {
  const psCap = document.getElementById("ps_cap");
  const psRisk = document.getElementById("ps_risk");
  const psEntry = document.getElementById("ps_entry");
  const psSl = document.getElementById("ps_sl");
  if (psCap) psCap.value = "";
  if (psRisk) psRisk.value = "";
  if (psEntry) psEntry.value = "";
  if (psSl) psSl.value = "";

  const resMaxLotEl = document.getElementById("resMaxLot");
  const resRiskAmountEl = document.getElementById("resRiskAmount");
  const resPosValEl = document.getElementById("resPosVal");

  if (resMaxLotEl) resMaxLotEl.innerText = "0 Lot";
  if (resRiskAmountEl) resRiskAmountEl.innerText = "Toleransi Risiko: Rp 0";
  if (resPosValEl) resPosValEl.innerText = "Total Nilai Posisi: Rp 0";
}

function setRiskPreset(pct) {
  const riskInput = document.getElementById("ps_risk");
  if (riskInput) {
    riskInput.value = pct;
    handlePositionCalc();
  }
}

function handleDividendCalc() {
  const price = parseVal(document.getElementById("div_price").value);
  const dps = parseVal(document.getElementById("div_dps").value);
  const lot = parseVal(document.getElementById("div_lot").value);

  if (!price || !dps || !lot) return;

  const result = calculateDividend(price, dps, lot);

  const resDivCashEl = document.getElementById("resDivCash");
  const resDivYieldEl = document.getElementById("resDivYield");

  if (resDivCashEl) resDivCashEl.innerText = fmt(result.totalDividend);
  if (resDivYieldEl) resDivYieldEl.innerText = "Dividend Yield: " + result.dividendYield.toFixed(2) + "%";
}

function resetDividendCalc() {
  const divPrice = document.getElementById("div_price");
  const divDps = document.getElementById("div_dps");
  const divLot = document.getElementById("div_lot");
  if (divPrice) divPrice.value = "";
  if (divDps) divDps.value = "";
  if (divLot) divLot.value = "";

  const resDivCashEl = document.getElementById("resDivCash");
  const resDivYieldEl = document.getElementById("resDivYield");

  if (resDivCashEl) resDivCashEl.innerText = "Rp 0";
  if (resDivYieldEl) resDivYieldEl.innerText = "Dividend Yield: 0.00%";
}

function handleCompoundingCalc() {
  const init = parseVal(document.getElementById("comp_init").value);
  const rate = parseVal(document.getElementById("comp_rate").value);
  const year = parseVal(document.getElementById("comp_year").value);

  if (!init || !year) return;

  const result = calculateCompounding(init, rate, year);
  if (!result) return;

  const resCompEl = document.getElementById("resComp");
  const resCompGainEl = document.getElementById("resCompGain");

  if (resCompEl) resCompEl.innerText = fmt(result.finalAmount);
  if (resCompGainEl) {
    const gain = result.finalAmount - init;
    const pct = init > 0 ? (gain / init) * 100 : 0;
    resCompGainEl.innerText = "Pertumbuhan: +" + fmt(gain) + " (+" + pct.toFixed(1) + "%)";
  }

  renderCompoundChart(result.labels, result.data);
}

function resetCompoundingCalc() {
  const compInit = document.getElementById("comp_init");
  const compRate = document.getElementById("comp_rate");
  const compYear = document.getElementById("comp_year");
  if (compInit) compInit.value = "";
  if (compRate) compRate.value = "";
  if (compYear) compYear.value = "";

  const resCompEl = document.getElementById("resComp");
  const resCompGainEl = document.getElementById("resCompGain");

  if (resCompEl) resCompEl.innerText = "Rp 0";
  if (resCompGainEl) resCompGainEl.innerText = "";

  if (compoundingChartInstance) {
    compoundingChartInstance.destroy();
    compoundingChartInstance = null;
  }
}

function handleAddWatchlist() {
  const codeInput = document.getElementById("ws_code");
  const targetInput = document.getElementById("ws_target");

  const code = codeInput.value.trim().toUpperCase();
  const target = parseVal(targetInput.value);

  if (!code || !target) return;

  addWatchlistItem(code, target);
  codeInput.value = "";
  targetInput.value = "";
  renderWatchlist();
}

function renderWatchlist() {
  const container = document.getElementById("watchlist-container");
  if (!container) return;
  container.innerHTML = "";

  if (watchlistData.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-8 text-center text-slate-500 text-xs font-medium">
        Belum ada saham dalam watchlist pantauan. Tambahkan kode dan target harga di atas.
      </div>
    `;
    return;
  }

  watchlistData.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "enterprise-card-subtle p-3.5 flex items-center justify-between hover:border-slate-400 transition";
    card.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="w-9 h-9 rounded bg-[#2a835f]/10 border border-[#2a835f]/30 flex items-center justify-center font-bold text-[#2a835f] text-xs font-mono-num">
          ${item.code.substring(0, 4)}
        </div>
        <div>
          <span class="text-xs font-bold text-slate-800 dark:text-white font-mono-num tracking-wide">${item.code}</span>
          <div class="text-xs font-semibold text-[#2a835f] dark:text-[#8bbb92] font-mono-num">Target: ${fmt(item.target)}</div>
        </div>
      </div>
      <div class="flex items-center gap-1.5">
        <a href="https://monitor-stocks.vercel.app/?ticker=${encodeURIComponent(item.code)}" target="_blank" class="px-2 py-1 text-[11px] font-semibold rounded btn-enterprise-secondary text-slate-400 hover:text-emerald-500 transition">
          Analisis
        </a>
        <button type="button" onclick="removeWatchlistItem(${index}); renderWatchlist();" class="px-2 py-1 text-[11px] font-semibold rounded btn-enterprise-secondary text-slate-400 hover:text-rose-500 transition">
          Hapus
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}
