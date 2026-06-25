#!/usr/bin/env bash
#
# Configura TUTTI i pagamenti Stripe in modalità LIVE per Ciao Bellezza.
# Crea: prodotto, prezzi (mensile/annuale), Payment Link (subscription),
# configurazione Customer Portal e webhook verso la Cloud Function.
#
# PREREQUISITI:
#   1) Stripe CLI autenticata con una chiave LIVE che abbia permessi di SCRITTURA
#      su products, prices, payment_links, billing_portal e webhook_endpoints.
#      (La chiave ristretta attuale NON basta: rigenera con `stripe login` o
#       amplia i permessi della restricted key nel Dashboard.)
#   2) Cloud Function `stripeWebhook` già deployata (serve il suo URL HTTPS).
#
# USO:
#   bash scripts/stripe-setup-live.sh "https://europe-west1-ciao-bellezza-3829.cloudfunctions.net/stripeWebhook"
#
set -euo pipefail

FUNCTION_URL="${1:-}"
if [[ -z "$FUNCTION_URL" ]]; then
  echo "ERRORE: passa l'URL della Cloud Function come primo argomento." >&2
  echo "Esempio: bash scripts/stripe-setup-live.sh https://europe-west1-ciao-bellezza-3829.cloudfunctions.net/stripeWebhook" >&2
  exit 1
fi

jget() { python3 -c "import sys,json;d=json.load(sys.stdin);print(d.get('$1',''))"; }

echo "==> Creazione prodotto LIVE…"
PROD=$(stripe products create --live \
  --name "Ciao Bellezza Pro" \
  --description "Pro: Tab Stash, Soundscapes, Cloud Sync, link illimitati, gruppi, sfondi da URL, font premium e CSS avanzato." \
  | jget id)
echo "    PRODUCT=$PROD"

echo "==> Creazione prezzo mensile €1,99…"
PRICE_M=$(stripe prices create --live --product "$PROD" \
  --unit-amount 199 --currency eur -d "recurring[interval]=month" | jget id)
echo "    PRICE_MONTH=$PRICE_M"

echo "==> Creazione prezzo annuale €14,99…"
PRICE_Y=$(stripe prices create --live --product "$PROD" \
  --unit-amount 1499 --currency eur -d "recurring[interval]=year" | jget id)
echo "    PRICE_YEAR=$PRICE_Y"

echo "==> Creazione Payment Link mensile (subscription)…"
LINK_M=$(stripe payment_links create --live \
  -d "line_items[0][price]=$PRICE_M" -d "line_items[0][quantity]=1" | jget url)
echo "    LINK_MONTH=$LINK_M"

echo "==> Creazione Payment Link annuale (subscription)…"
LINK_Y=$(stripe payment_links create --live \
  -d "line_items[0][price]=$PRICE_Y" -d "line_items[0][quantity]=1" | jget url)
echo "    LINK_YEAR=$LINK_Y"

echo "==> Configurazione Customer Portal (live)…"
stripe billing_portal configurations create --live \
  -d "business_profile[headline]=Gestisci il tuo abbonamento Ciao Bellezza Pro" \
  -d "features[customer_update][enabled]=true" \
  -d "features[customer_update][allowed_updates][]=email" \
  -d "features[invoice_history][enabled]=true" \
  -d "features[payment_method_update][enabled]=true" \
  -d "features[subscription_cancel][enabled]=true" >/dev/null
echo "    Portal configurato. NB: il link statico /p/login/ va attivato una volta"
echo "    dal Dashboard (Settings → Billing → Customer portal → Save) e copiato."

echo "==> Creazione webhook endpoint -> $FUNCTION_URL"
WH=$(stripe webhook_endpoints create --live \
  --url "$FUNCTION_URL" \
  -d "enabled_events[]=checkout.session.completed" \
  -d "enabled_events[]=customer.subscription.created" \
  -d "enabled_events[]=customer.subscription.updated" \
  -d "enabled_events[]=customer.subscription.deleted")
WH_SECRET=$(echo "$WH" | jget secret)
echo "    WEBHOOK_SECRET=$WH_SECRET"

echo ""
echo "============================================================"
echo " FATTO. Passi finali:"
echo " 1) Imposta il secret nella funzione:"
echo "      printf '%s' \"$WH_SECRET\" | firebase functions:secrets:set STRIPE_WEBHOOK_SECRET --data-file=-"
echo "      (e STRIPE_SECRET_KEY con la tua sk_live), poi: firebase deploy --only functions"
echo " 2) Aggiorna BILLING_CONFIG in app.js con:"
echo "      stripeMonthlyLink: \"$LINK_M\""
echo "      stripeYearlyLink:  \"$LINK_Y\""
echo "      stripePortalLink:  \"<link /p/login/ dal Dashboard>\""
echo " 3) npm run zip"
echo "============================================================"
