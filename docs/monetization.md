# Monetizzazione Freemium

Data: 18 giugno 2026

Chrome Web Store Payments non e' il percorso giusto per una nuova estensione a pagamento: il modello pratico oggi e' pubblicare l’estensione gratis e gestire il Pro con pagamenti di terze parti. Questo progetto usa Stripe Payment Links per il checkout e una Cloud Function Firebase (`functions/`) come webhook che scrive le licenze su Firestore.

## Piano consigliato

Free:

- nuova scheda completa;
- sfondi dinamici locali;
- meteo;
- note Markdown;
- Pomodoro;
- ricerca;
- fino a 8 link rapidi.

Pro vendibile:

- link rapidi illimitati;
- gruppi multipli;
- sfondo da URL;
- CSS personalizzato;
- preset visivi premium futuri;
- sviluppo sostenibile senza pubblicita, tracking o feed invasivi;
- gestione autonoma della fatturazione con Stripe Customer Portal.

## Architettura pagamento

1. L’utente inserisce l’email e clicca `Passa a Pro`.
2. L’estensione apre un Stripe Payment Link (subscription) con
   `client_reference_id = installId` e `prefilled_email`.
3. Stripe completa pagamento o trial.
4. Stripe invia il webhook `checkout.session.completed` alla Cloud Function `stripeWebhook`.
5. La funzione genera o aggiorna una license key `cb_live_...` e scrive
   `licenses/{key}` e `installs/{installId}` su Firestore.
6. L’estensione, al lancio, legge `installs/{installId}` -> `licenses/{key}` in sola lettura.
7. Le funzioni Pro si sbloccano solo se lo stato e' `active` o `trialing`.
8. Gli eventi `customer.subscription.updated/deleted` aggiornano stato e scadenza.

## Verifica entitlement lato client

Il client legge direttamente Firestore via REST (regole: lettura pubblica, scrittura vietata):

```text
GET https://firestore.googleapis.com/v1/projects/<projectId>/databases/(default)/documents/installs/<installId>
GET https://firestore.googleapis.com/v1/projects/<projectId>/databases/(default)/documents/licenses/<licenseKey>
```

## Webhook backend

```text
POST  https://<region>-<projectId>.cloudfunctions.net/stripeWebhook
Eventi: checkout.session.completed, customer.subscription.created/updated/deleted
```

## Note di sicurezza

- Non affidare il Pro a una regex lato client. La regex serve solo a validare il formato.
- Non inserire secret Stripe nell’estensione: vivono solo nella Cloud Function.
- Le regole Firestore vietano ogni scrittura dal client: solo la funzione (Admin SDK) scrive.
- Non raccogliere dati non necessari.
- Mantieni il core gratuito realmente utile.
- Scrivi una privacy policy coerente con il comportamento reale.

## Stato nel progetto

La versione attuale include:

- gating UX Pro lato client;
- Stripe Payment Links (subscription) per il checkout;
- Stripe Customer Portal per la gestione autonoma;
- Cloud Function `stripeWebhook` che aggiorna gli abbonamenti su Firestore;
- verifica entitlement lato client in sola lettura da Firestore;
- license key portabile tra installazioni tramite `installs/{installId}`.

## Secret della Cloud Function

```text
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

Impostali con `firebase functions:secrets:set` (vedi `functions/README.md`). Non committarli.
