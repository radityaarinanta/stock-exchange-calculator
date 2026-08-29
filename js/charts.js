let profitChartInstance = null;
let compoundingChartInstance = null;

function getChartThemeColors() {
  const isLight = document.documentElement.classList.contains("light");
  return {
    gridColor: isLight ? "#e2e8f0" : "#1a2a46",
    tooltipBg: isLight ? "#ffffff" : "#080d1a",
    tooltipText: isLight ? "#0f172a" : "#ffffff",
    tooltipBorder: isLight ? "#cbd5e1" : "#223454",
    modalBarBg: isLight ? "#94a3b8" : "#1e293b",
    modalBarBorder: isLight ? "#64748b" : "#334e7a",
    axisTick: "#64748b",
    axisLabel: isLight ? "#15803d" : "#8bbb92"
  };
}

function renderProfitChart(modal, market) {
  const canvas = document.getElementById("profitChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (profitChartInstance) {
    profitChartInstance.destroy();
  }

  const isProfit = market >= modal;
  const barColor = isProfit ? "#10b981" : "#f43f5e";
  const colors = getChartThemeColors();

  profitChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["MODAL BELI", "NILAI PASAR"],
      datasets: [
        {
          data: [modal, market],
          backgroundColor: [colors.modalBarBg, barColor],
          borderColor: [colors.modalBarBorder, isProfit ? "#2a835f" : "#be123c"],
          borderWidth: 1,
          borderRadius: 6,
          barThickness: 40,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.axisLabel,
          bodyColor: colors.tooltipText,
          borderColor: colors.tooltipBorder,
          borderWidth: 1,
          padding: 10,
          titleFont: { family: "'JetBrains Mono', monospace", size: 11 },
          bodyFont: { family: "'JetBrains Mono', monospace", size: 12, weight: "700" },
          callbacks: {
            label: function (context) {
              return " Rp " + Math.round(context.raw).toLocaleString("id-ID");
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            color: colors.axisTick,
            font: {
              family: "'JetBrains Mono', monospace",
              size: 10,
            },
            callback: (v) => (v >= 1000000 ? (v / 1000000).toFixed(1) + "jt" : (v / 1000).toLocaleString() + "rb"),
          },
          grid: { color: colors.gridColor },
        },
        x: {
          ticks: {
            color: colors.axisLabel,
            font: {
              family: "'JetBrains Mono', monospace",
              weight: "700",
              size: 10,
            },
          },
          grid: { display: false },
        },
      },
    },
  });
}

function renderCompoundChart(labels, data) {
  const canvas = document.getElementById("compoundChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (compoundingChartInstance) {
    compoundingChartInstance.destroy();
  }

  const colors = getChartThemeColors();

  compoundingChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "ASET",
          data,
          borderColor: "#2a835f",
          borderWidth: 2,
          pointBackgroundColor: colors.axisLabel,
          pointBorderColor: colors.tooltipBg,
          pointBorderWidth: 1.5,
          pointRadius: 3.5,
          pointHoverRadius: 6,
          backgroundColor: "rgba(42, 131, 95, 0.16)",
          fill: true,
          tension: 0.3,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: colors.tooltipBg,
          titleColor: colors.axisLabel,
          bodyColor: colors.tooltipText,
          borderColor: colors.tooltipBorder,
          borderWidth: 1,
          padding: 10,
          titleFont: { family: "'JetBrains Mono', monospace", size: 11 },
          bodyFont: { family: "'JetBrains Mono', monospace", size: 12, weight: "700" },
          callbacks: {
            label: function (context) {
              return " Rp " + Math.round(context.raw).toLocaleString("id-ID");
            },
          },
        },
      },
      scales: {
        y: {
          ticks: {
            color: colors.axisTick,
            font: {
              family: "'JetBrains Mono', monospace",
              size: 10,
            },
            callback: (v) => (v >= 1000000 ? (v / 1000000).toFixed(1) + "jt" : (v / 1000).toLocaleString() + "rb"),
          },
          grid: { color: colors.gridColor },
        },
        x: {
          ticks: {
            color: colors.axisLabel,
            font: {
              family: "'JetBrains Mono', monospace",
              size: 10,
            },
          },
          grid: { color: colors.gridColor },
        },
      },
    },
  });
}

function refreshChartsTheme() {
  const buyPrice = parseVal(document.getElementById("p_buy")?.value);
  const lotCount = parseVal(document.getElementById("p_lot")?.value);
  const sellPrice = parseVal(document.getElementById("p_sell")?.value);
  if (buyPrice && lotCount) {
    handleProfitCalc();
  }

  const compInit = parseVal(document.getElementById("comp_init")?.value);
  const compYear = parseVal(document.getElementById("comp_year")?.value);
  if (compInit && compYear) {
    handleCompoundingCalc();
  }
}
