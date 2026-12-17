"use strict";

const chartContainer = document.querySelector("#tradingview_chart");
const chartScript = document.createElement("script");
chartScript.src = "https://s3.tradingview.com/tv.js";
chartScript.async = true;
chartScript.onload = () => {
  if (!window.TradingView) {
    chartContainer.textContent = "Il grafico TradingView non è disponibile in questo momento.";
    return;
  }
  new window.TradingView.widget({
    autosize: true,
    symbol: "FX_IDC:XAUUSD",
    interval: "45",
    timezone: "Europe/Rome",
    theme: "dark",
    style: "1",
    locale: "it",
    enable_publishing: false,
    allow_symbol_change: true,
    hide_top_toolbar: false,
    save_image: false,
    container_id: "tradingview_chart",
  });
};
chartScript.onerror = () => {
  chartContainer.textContent = "Impossibile caricare il grafico. Controlla la connessione o apri il sito da un browser con accesso a TradingView.";
};
document.head.append(chartScript);

document.querySelector("#plan-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.querySelector("#form-message");
  message.classList.remove("error");

  const direction = document.querySelector("#direction").value;
  const timeframe = document.querySelector("#timeframe").value;
  const entry = Number(document.querySelector("#entry").value);
  const stop = Number(document.querySelector("#stop").value);
  const target = Number(document.querySelector("#target").value);
  if (![entry, stop, target].every((price) => Number.isFinite(price) && price > 0)) {
    message.textContent = "Inserisci tre prezzi validi e maggiori di zero.";
    message.classList.add("error");
    return;
  }
  const levelsValid = direction === "LONG"
    ? stop < entry && target > entry
    : target < entry && stop > entry;
  if (!levelsValid) {
    message.textContent = direction === "LONG"
      ? "Per un LONG, lo stop deve essere sotto l’ingresso e il target sopra."
      : "Per uno SHORT, il target deve essere sotto l’ingresso e lo stop sopra.";
    message.classList.add("error");
    return;
  }
  const formatPrice = (price) => new Intl.NumberFormat("it-IT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  }).format(price);
  const setup = [
    `XAUUSD · ${direction} · ${timeframe}`,
    `Ingresso: ${formatPrice(entry)}`,
    `Stop loss: ${formatPrice(stop)}`,
    `Take profit: ${formatPrice(target)}`,
    "Livelli inseriti manualmente dall’utente; non è un segnale automatico né una consulenza finanziaria.",
  ].join("\n");
  try {
    await navigator.clipboard.writeText(setup);
    message.textContent = "Scheda copiata. Ricontrolla i prezzi sul tuo broker.";
  } catch {
    message.textContent = "Copia negli appunti non disponibile in questo browser.";
    message.classList.add("error");
  }
});
