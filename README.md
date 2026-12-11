# claude-mods

Mod per Claude Code.

## ZacMeter (`zac-meter`)

Una riga sopra il prompt e una voce nella status line con:

- **Contesto della chat corrente**: token usati / dimensione della finestra del modello e percentuale (verde < 60%, giallo ≥ 60%, rosso ≥ 85%).
- **Limiti dell'account**: uso della finestra di 5 ore e di quella settimanale, con il tempo mancante al reset (solo con abbonamento, dalla prima risposta del modello).
- **Costo stimato** della sessione: una stima locale come `/cost`, non l'importo fatturato.

Si aggiorna da sola dopo ogni turno.

## Installazione

Guida passo passo: [GUIDA.md](GUIDA.md).

Al prompt di una sessione Claude Code nel terminale:

```
/plugin install zac-meter --marketplace anticawebberia/claude-mods
```

Rispondi `y` per aggiungere il marketplace e scegli lo scope **user** per averla in tutte le sessioni.

Da shell:

```
claude plugin install zac-meter --marketplace anticawebberia/claude-mods
```

Nell'app desktop, dove `/plugin` non è disponibile: clicca **+** accanto al prompt, poi **Plugins**, **Add marketplace** con `anticawebberia/claude-mods`, poi **Add plugin**.
