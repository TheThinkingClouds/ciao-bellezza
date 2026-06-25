# Privacy Policy - Ciao Bellezza

Data: 18 giugno 2026

Ciao Bellezza e' una estensione nuova scheda progettata per funzionare localmente e raccogliere il minimo indispensabile.

## Dati salvati

L’estensione salva nel browser:

- nome o soprannome inserito dall’utente;
- preferenze di aspetto;
- link rapidi;
- note;
- impostazioni Pomodoro;
- citta per il meteo;
- stato Pro/trial locale.

Questi dati restano in `chrome.storage.local`.

## Dati inviati a terzi

Se il widget meteo e' attivo, l’estensione contatta Open-Meteo per geocodificare la citta e recuperare le previsioni. Open-Meteo riceve la citta o le coordinate richieste dal browser.

Le ricerche vengono inviate al motore scelto dall’utente solo quando l’utente invia una query.

Se l’utente avvia l’acquisto Pro, l’email viene inviata a Stripe per la fatturazione. Per verificare lo stato Pro l’estensione legge (in sola lettura) un documento di licenza da Cloud Firestore (`firestore.googleapis.com`) usando un install id casuale e/o la license key. Nessun dato carta transita o viene salvato dall’estensione: i pagamenti sono gestiti interamente da Stripe.

## Dati non raccolti

Ciao Bellezza non raccoglie analytics, cronologia di navigazione, contenuto delle pagine visitate, note, link personali o dati di pagamento.

## Pagamenti

I pagamenti Pro sono gestiti da Stripe Checkout e dal Customer Portal di Stripe. L’estensione non riceve e non salva dati carta. Salva solo email, license key, install id locale e stato entitlement necessari per verificare l’accesso Pro.

## Permessi Chrome

- `storage`: salva preferenze e contenuti localmente.
- `bookmarks`: importa link rapidi dai preferiti quando l’utente lo richiede.
- `topSites`: importa siti visitati piu spesso quando l’utente lo richiede.
- `tabs`: funzione Pro "Tab Stash" per salvare le schede aperte in un gruppo di link.
- host Open-Meteo: recupera meteo e geocoding.
- host `firestore.googleapis.com`: verifica in sola lettura dello stato Pro.

## Contatto

support@thinkingclouds.it
