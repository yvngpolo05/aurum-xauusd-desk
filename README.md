# XAUUSD Market Bot

Bot **offline** per analisi XAUUSD, generazione di setup, dimensionamento del
rischio e simulazioni. Non si collega a broker e non invia ordini reali.

## Ruoli

- **SCOUT**: descrive trend e volatilità recenti.
- **TRADER**: segnala incroci EMA confermati da RSI; l'ingresso simulato è alla
  candela successiva, per evitare look-ahead.
- **RISK**: calcola stop ATR, target rischio/rendimento e quantità in once con
  rischio massimo predefinito dell'1% e limite di esposizione simulata.
- **CRITIC**: riassume risultati positivi e negativi.
- **EVOLVER**: genera una proposta parametrica sperimentale, senza attivarla.
- **VALIDATOR**: confronta baseline e proposta su un holdout cronologico; un
  esito positivo significa solo “idonea a revisione”, mai approvazione automatica.

La strategia inclusa è un baseline dimostrativo, non una raccomandazione
finanziaria. Il backtest non modella spread, slippage, swap, gap, margine o
specifiche del contratto del broker. Verificare che i dati rappresentino il
timeframe desiderato e siano in ordine cronologico.

## Dati

CSV con intestazioni `timestamp,open,high,low,close` e `volume` facoltativo.
I timestamp devono essere ordinati e univoci. I prezzi devono essere positivi.
La quantità simulata è espressa in once troy-equivalenti; non convertirla
direttamente in lotti broker senza controllarne le specifiche.

## Avvio

Richiede Python 3.10+ e nessuna dipendenza esterna.

### Dashboard web senza CSV

```bash
python3 -m http.server 8000 --directory site
```

Poi visita `http://localhost:8000`. La pagina incorpora un grafico TradingView
FX_IDC:XAUUSD sul timeframe 45m. Richiede connessione a internet e dipende dalla
disponibilità del widget e della fonte dati di TradingView. Non genera segnali
automatici né invia ordini. La scheda copiabile è compilata manualmente
dall'utente e valida solo la posizione relativa dei livelli inseriti.

```bash
python bot.py analyze data/xauusd.csv
python bot.py backtest data/xauusd.csv
python bot.py review data/xauusd.csv
python bot.py evolve data/xauusd.csv
python bot.py validate data/xauusd.csv
```

I risultati sono JSON su stdout. I parametri possono essere forniti tramite un
file JSON usando `--config`; i valori predefiniti sono definiti in `Config` in
`bot.py`. L'analisi usa l'ultima candela completa del CSV.

Esegui i test con:

```bash
python -m unittest discover -s tests -v
```
