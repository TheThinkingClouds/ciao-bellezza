# Global Audit - Ciao Bellezza

Data: 18 giugno 2026

## Esito

La codebase ora copre tre superfici:

- estensione Chrome MV3;
- UI nuova scheda localizzata;
- backend premium Stripe.

## Design review

Punti forti:

- esperienza immediata: nuova scheda utile come primo schermo, non landing page;
- palette calma e distintiva, non monocromatica;
- controlli coerenti: drawer impostazioni, tabs, switch, select, range e CTA Pro;
- Pro posizionato come sostegno a un prodotto senza ads/tracking, non come blocco aggressivo;
- impostazioni sviluppatore nascoste in `details`, quindi non disturbano utenti normali.

Correzioni effettuate:

- la sezione Pro e' stata trasformata da placeholder tecnico a upgrade vendibile;
- trial locale rimosso come sblocco reale, per evitare bypass;
- licenza verificata solo via backend;
- aggiunto Customer Portal per ridurre supporto manuale;
- aggiunto smoke test Playwright per coprire impostazioni principali.

## Funzionamento impostazioni

Verificato con `npm run smoke`:

- apertura drawer;
- cambio tema;
- cambio orologio digitale/analogico;
- cambio lingua;
- toggle contenuti;
- cambio motore ricerca;
- sezione Pro;
- campi email, licenza e API backend.

Verificato con screenshot:

- nuova scheda desktop;
- drawer impostazioni desktop.

## Premium

Il sistema premium e' funzionante lato architettura:

- Stripe Payment Link (subscription) avvia il checkout con `client_reference_id = installId`;
- la Cloud Function `stripeWebhook` riceve gli eventi Stripe e scrive le licenze su Firestore;
- l’estensione legge `installs/{installId}` -> `licenses/{key}` in sola lettura da Firestore;
- gli eventi `customer.subscription.updated/deleted` aggiornano stato e scadenza;
- l’estensione sblocca Pro solo con entitlement `active` o `trialing`.

Per andare live servono (azioni utente):

- account Stripe reale con due Payment Link live (mensile/annuale) in modalita subscription;
- Customer Portal Stripe configurato (link reale al posto del placeholder);
- piano Firebase Blaze per il deploy della Cloud Function;
- deploy della funzione e configurazione del webhook Stripe con i secret;
- sostituzione dei Payment Link di test in `BILLING_CONFIG` con quelli live;
- revisione native-speaker dei testi Store per i mercati prioritari.

## Test eseguiti

```bash
npm install
npm run validate
npm run smoke
npm run zip

# Backend (richiede piano Blaze)
cd functions && npm install
firebase deploy --only functions
```

## Fonti usate

- Chrome Web Store Program Policies: privacy, trasparenza, utilita e test prima della submission.
- Stripe Checkout/Billing: Checkout Sessions per subscription, webhook per eventi asincroni, Customer Portal per gestione abbonamento.
- Chrome identity API: consultata per valutare login OAuth, non necessaria nella versione attuale.
