# Come installare ZacMeter

ZacMeter è una mod per Claude Code che mostra, sopra il prompt:

- quanti token occupa la chat in cui ti trovi e quanto è grande la finestra di contesto;
- quanto hai usato dei limiti di 5 ore e settimanali, con il tempo che manca al reset (solo con un abbonamento Claude);
- il costo stimato della sessione.

```
Contesto: 42.310 / 1.000.000 token (4%) · 5h: 23% (reset 2h 15m) · 7gg: 41% (reset 3g 6h) · costo stimato $0,84
```

## Cosa ti serve

- **Claude Code** installato e aggiornato.
- **git** installato sul computer.

## Installazione

Scegli **uno** dei tre modi.

### 1. Dal terminale (il più semplice)

Apri un terminale e incolla:

```
claude plugin install zac-meter --marketplace anticawebberia/claude-mods
```

### 2. Da una sessione di Claude Code

Al prompt di Claude Code nel terminale scrivi:

```
/plugin install zac-meter --marketplace anticawebberia/claude-mods
```

- Alla domanda *Add marketplace?* rispondi `y`.
- Come scope scegli **user** (il primo della lista) e premi Invio: così la mod è attiva in tutte le tue chat.

### 3. Dall'app desktop di Claude

1. Clicca **+** accanto alla casella del prompt.
2. Scegli **Plugins** → **Add marketplace** e scrivi `anticawebberia/claude-mods`.
3. Poi **Add plugin** e scegli **zac-meter**.

## Verifica

Apri una nuova chat e manda un messaggio qualsiasi: dopo la risposta compare la riga di ZacMeter sopra il prompt.

## Aggiornare

### Automaticamente (consigliato)

Fallo una volta sola, subito dopo l'installazione:

1. In una sessione di Claude Code scrivi `/plugin`.
2. Apri la scheda **Marketplaces** e seleziona **claude-mods**.
3. Attiva **auto-update**.

Da quel momento ogni nuova versione di ZacMeter si scarica da sola all'avvio di Claude Code. Quando arriva, compare l'avviso *Plugin updated*: scrivi `/reload-plugins` per usarla subito, oppure si attiva al prossimo avvio.

### A mano

```
claude plugin marketplace update claude-mods
claude plugin update zac-meter
```

## Disinstallare

```
claude plugin uninstall zac-meter
```

## Problemi comuni

- **Non vedo la riga**: aspetta la prima risposta del modello; prima non ci sono dati da mostrare.
- **Non vedo i limiti 5h/7gg**: compaiono solo con un abbonamento Claude, non con una chiave API.
- **Il costo non è quello che pago**: è una stima locale, come `/cost`. Con un abbonamento l'uso compreso nel piano non si paga a parte.
