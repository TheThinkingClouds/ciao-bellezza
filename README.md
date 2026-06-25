# Ciao Bellezza

Estensione Chrome MV3 per trasformare la nuova scheda in una dashboard minimalista, positiva e privata.

## Funzioni

- Sfondi locali dinamici con modalita colore minimale e URL personalizzato Pro.
- Orologio digitale o analogico, tema chiaro/scuro/automatico e font selezionabili.
- Saluto personalizzato, citazioni positive giornaliere e modalita focus.
- Ricerca web con Google, DuckDuckGo, Brave, Ecosia o motore custom.
- Link rapidi con import da preferiti e siti piu visitati.
- Note Markdown con checklist interattive.
- Timer Pomodoro con pausa e reset.
- Meteo via Open-Meteo, senza API key.
- Dati salvati localmente con `chrome.storage.local`.
- Esperienza freemium con backend Stripe: Checkout, webhook, licenze, entitlement e Customer Portal.
- Internazionalizzazione: UI e manifest localizzati per le principali lingue europee e mondiali.

## Installazione locale

1. Apri `chrome://extensions`.
2. Attiva `Developer mode`.
3. Clicca `Load unpacked`.
4. Seleziona questa cartella: `/Users/livioascione/Documents/GitHub/ciao_bellezza`.

## Validazione

```bash
npm install
npm run validate
```

## Backend premium Stripe (Cloud Functions)

Il backend è una Cloud Function Firebase in `functions/` che riceve i webhook Stripe
e scrive le licenze su Firestore. Il client legge le licenze in sola lettura.

```bash
cd functions
npm install
firebase functions:secrets:set STRIPE_SECRET_KEY
firebase functions:secrets:set STRIPE_WEBHOOK_SECRET
firebase deploy --only functions
```

Configura poi su Stripe un webhook verso l’URL della funzione con gli eventi
`checkout.session.completed`, `customer.subscription.created/updated/deleted`.
Dettagli completi in [functions/README.md](functions/README.md). Richiede piano Firebase Blaze.

## Pacchetto per Chrome Web Store

```bash
npm run zip
```

Il file finale viene creato in `dist/ciao-bellezza-0.1.0.zip`.

## Lingue incluse

Inglese, italiano, spagnolo, francese, tedesco, portoghese, olandese, svedese, polacco, russo, ucraino, turco, arabo, hindi, cinese semplificato, cinese tradizionale, giapponese, coreano e indonesiano.

## Freemium

Il client include gating UX per funzioni Pro e verifica entitlement leggendo Firestore in sola lettura. La Cloud Function in `functions/` riceve i webhook Stripe firmati, genera la license key e aggiorna lo stato dell’abbonamento su Firestore. Il Customer Portal di Stripe permette la gestione autonoma.

Dettagli in [docs/monetization.md](docs/monetization.md).

## Privacy

Ciao Bellezza non richiede account e non invia note, link o impostazioni a server proprietari. Il meteo usa Open-Meteo solo quando l’utente tiene attivo il widget. Vedi [docs/privacy.md](docs/privacy.md).
