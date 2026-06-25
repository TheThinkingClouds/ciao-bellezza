const I18N = (() => {
  const languages = [
    ["auto", "Auto"],
    ["en", "English"],
    ["it", "Italiano"],
    ["es", "Español"],
    ["fr", "Français"],
    ["de", "Deutsch"],
    ["pt", "Português"],
    ["nl", "Nederlands"],
    ["sv", "Svenska"],
    ["pl", "Polski"],
    ["ru", "Русский"],
    ["uk", "Українська"],
    ["tr", "Türkçe"],
    ["ar", "العربية"],
    ["hi", "हिन्दी"],
    ["zh_CN", "简体中文"],
    ["zh_TW", "繁體中文"],
    ["ja", "日本語"],
    ["ko", "한국어"],
    ["id", "Bahasa Indonesia"]
  ];

  const dict = {
    en: {
      appDescription: "A positive, minimalist and productive new tab with backgrounds, search, weather, notes, Pomodoro and quick links.",
      topActions: "Actions", focusMode: "Focus mode", settings: "Settings", welcome: "Welcome", tools: "Tools",
      searchPlaceholder: "Search or enter an address", go: "Go", quickLinks: "Quick links", import: "Import", group: "Group", groupPro: "Group Pro", add: "Add", edit: "Edit",
      notes: "Notes", notesView: "Notes view", write: "Write", preview: "Preview", notesPlaceholder: "- [ ] One beautiful thing to do today\n## Gratitude\nWrite here.",
      focus: "Focus", session: "Session", break: "Break", start: "Start", pause: "Pause", reset: "Reset", skip: "Skip",
      close: "Close", settingsSections: "Settings sections", appearance: "Appearance", content: "Content", search: "Search", name: "Name", yourName: "Your name", language: "Language",
      clock: "Clock", digital: "Digital", analog: "Analog", theme: "Theme", automatic: "Automatic", light: "Light", dark: "Dark",
      background: "Background", positiveDynamic: "Positive dynamic", minimalColor: "Minimal color", customUrlPro: "Custom URL Pro", backgroundUrl: "Background URL",
      backgroundIntensity: "Background intensity", blur: "Blur", subtleTexture: "Subtle texture", system: "System", editorialSerif: "Editorial serif", cleanMono: "Clean mono", customCssPro: "Custom CSS Pro",
      weather: "Weather", quote: "Quote", weatherCity: "Weather city", defaultCity: "Rome", refreshWeather: "Refresh weather", engine: "Engine", custom: "Custom", customSearchUrl: "Custom search URL",
      proStatusFree: "Free plan", proStatusActive: "Pro plan active", proDescription: "Free includes the minimal experience, weather, notes, Pomodoro and up to 8 links. Pro unlocks unlimited links, groups, URL backgrounds, advanced CSS and deep customization.",
      proBenefitLinks: "Unlimited space", proBenefitLinksBody: "Unlimited quick links and groups for every workflow.", proBenefitDesign: "Deeper calm", proBenefitDesignBody: "Custom background URLs, CSS and premium visual presets.", proBenefitCare: "Built to last", proBenefitCareBody: "Supports development without ads, tracking or noisy feeds.",
      monthlyPlan: "Monthly", yearlyPlan: "Yearly", bestValue: "Best value", checkoutPro: "Start Pro", activatePro: "Verify license", manageBilling: "Manage billing", developerSettings: "Developer settings", billingApiUrl: "Billing API URL",
      startTrial: "Start local 7-day trial", licenseFineprint: "Payments are handled by Stripe Checkout. The extension stores only license and entitlement status, never card details.",
      billingEmailRequired: "Enter an email address to start checkout.", checkoutUnavailable: "Billing server unavailable. Check the API URL.", licenseVerified: "License verified. Pro is active.", licenseInactive: "No active Pro entitlement found.", billingPortalUnavailable: "Billing portal is not available for this license yet.",
      popupTitle: "Open a new tab.", popupBody: "The positive, minimal and private dashboard lives on the new tab page.", newTab: "New tab",
      morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening", beauty: "Beauty", everyDay: "Every day", newGroup: "New group", groupName: "Group name",
      newLink: "New link", editLink: "Edit link", title: "Title", textualIcon: "Text icon", delete: "Delete", cancel: "Cancel", save: "Save", calendar: "Calendar",
      freeLimit: "The Free plan includes up to 8 quick links.", proBackground: "URL backgrounds are a Pro feature.", proCss: "Custom CSS is a Pro feature.", proGroups: "Multiple groups are a Pro feature.", proMove: "Moving between groups is a Pro feature.",
      fillTitleUrl: "Enter a title and URL.", noImport: "No importable links found or Free limit reached.", imported: "{count} links imported.", weatherUpdating: "Updating weather...", weatherUnavailable: "Weather unavailable", cityNotFound: "City not found", weatherLabel: "weather",
      invalidLicense: "Enter a key in the format cb_test_... or cb_live_...", proActivated: "Pro activated locally.", trialStarted: "Local trial active for 7 days.",
      sunny: "Sunny", cloudy: "Cloudy", fog: "Fog", rain: "Rain", showers: "Showers", storm: "Storm",
      quotes: [
        "Today only needs one kind step in the right direction.",
        "Beauty does not need noise: it appears when you are present.",
        "Make room for what helps you breathe better.",
        "A simple day can become a memorable day.",
        "Choose thoughts that keep you company with respect.",
        "Calm is a practical form of energy.",
        "Every small progress deserves attention.",
        "Bring light where you can, starting with the next action.",
        "You do not need to do everything: do the next thing well.",
        "Your rhythm can be gentle and still powerful."
      ]
    },
    it: {
      appDescription: "Una nuova scheda positiva, minimalista e produttiva con sfondi, ricerca, meteo, note, Pomodoro e link rapidi.",
      topActions: "Azioni", focusMode: "Modalita focus", settings: "Impostazioni", welcome: "Benvenuto", tools: "Strumenti",
      searchPlaceholder: "Cerca o vai a un indirizzo", go: "Vai", quickLinks: "Link rapidi", import: "Importa", group: "Gruppo", groupPro: "Gruppo Pro", add: "Aggiungi", edit: "Modifica",
      notes: "Note", notesView: "Vista note", write: "Scrivi", preview: "Anteprima", notesPlaceholder: "- [ ] Una cosa bella da fare oggi\n## Gratitudine\nScrivi qui.",
      focus: "Focus", session: "Sessione", break: "Pausa", start: "Avvia", pause: "Pausa", reset: "Reset", skip: "Salta",
      close: "Chiudi", settingsSections: "Sezioni impostazioni", appearance: "Aspetto", content: "Contenuti", search: "Ricerca", name: "Nome", yourName: "Il tuo nome", language: "Lingua",
      clock: "Orologio", digital: "Digitale", analog: "Analogico", theme: "Tema", automatic: "Automatico", light: "Chiaro", dark: "Scuro",
      background: "Sfondo", positiveDynamic: "Dinamico positivo", minimalColor: "Colore minimale", customUrlPro: "URL personalizzato Pro", backgroundUrl: "URL sfondo",
      backgroundIntensity: "Intensita sfondo", blur: "Sfocatura", subtleTexture: "Texture sottile", system: "Sistema", editorialSerif: "Serif editoriale", cleanMono: "Mono pulito", customCssPro: "CSS personalizzato Pro",
      weather: "Meteo", quote: "Citazione", weatherCity: "Citta meteo", defaultCity: "Roma", refreshWeather: "Aggiorna meteo", engine: "Motore", custom: "Personalizzato", customSearchUrl: "URL motore personalizzato",
      proStatusFree: "Piano Free", proStatusActive: "Piano Pro attivo", proDescription: "Free include esperienza minimal, meteo, note, Pomodoro e fino a 8 link. Pro sblocca link illimitati, gruppi, sfondi URL, CSS avanzato e personalizzazioni profonde.",
      proBenefitLinks: "Spazio illimitato", proBenefitLinksBody: "Link rapidi e gruppi illimitati per ogni flusso di lavoro.", proBenefitDesign: "Calma piu profonda", proBenefitDesignBody: "URL sfondo, CSS personalizzato e preset visivi premium.", proBenefitCare: "Costruita per durare", proBenefitCareBody: "Sostiene lo sviluppo senza ads, tracking o feed rumorosi.",
      monthlyPlan: "Mensile", yearlyPlan: "Annuale", bestValue: "Miglior valore", checkoutPro: "Passa a Pro", activatePro: "Verifica licenza", manageBilling: "Gestisci fatturazione", developerSettings: "Impostazioni sviluppatore", billingApiUrl: "URL API pagamenti",
      startTrial: "Avvia prova locale 7 giorni", licenseFineprint: "I pagamenti sono gestiti da Stripe Checkout. L’estensione salva solo licenza ed entitlement, mai dati carta.",
      billingEmailRequired: "Inserisci un indirizzo email per avviare il checkout.", checkoutUnavailable: "Server pagamenti non disponibile. Controlla l’URL API.", licenseVerified: "Licenza verificata. Pro e' attivo.", licenseInactive: "Nessun entitlement Pro attivo trovato.", billingPortalUnavailable: "Il portale fatturazione non e' ancora disponibile per questa licenza.",
      popupTitle: "Apri una nuova scheda.", popupBody: "La dashboard positiva, minimalista e privata vive nella pagina nuova scheda.", newTab: "Nuova scheda",
      morning: "Buongiorno", afternoon: "Buon pomeriggio", evening: "Buonasera", beauty: "Bellezza", everyDay: "Ogni giorno", newGroup: "Nuovo gruppo", groupName: "Nome gruppo",
      newLink: "Nuovo link", editLink: "Modifica link", title: "Titolo", textualIcon: "Icona testuale", delete: "Elimina", cancel: "Annulla", save: "Salva", calendar: "Calendario",
      freeLimit: "Il piano Free include fino a 8 link rapidi.", proBackground: "Gli sfondi URL sono una funzione Pro.", proCss: "Il CSS personalizzato e' una funzione Pro.", proGroups: "I gruppi multipli sono una funzione Pro.", proMove: "Lo spostamento tra gruppi e' una funzione Pro.",
      fillTitleUrl: "Inserisci titolo e URL.", noImport: "Nessun link importabile trovato o limite Free raggiunto.", imported: "{count} link importati.", weatherUpdating: "Meteo in aggiornamento...", weatherUnavailable: "Meteo non disponibile", cityNotFound: "Citta non trovata", weatherLabel: "meteo",
      invalidLicense: "Inserisci una chiave nel formato cb_test_... o cb_live_...", proActivated: "Pro attivato localmente.", trialStarted: "Prova locale attiva per 7 giorni.",
      sunny: "Sole", cloudy: "Nuvole", fog: "Nebbia", rain: "Pioggia", showers: "Rovesci", storm: "Temporale",
      quotes: [
        "Oggi basta un passo gentile nella direzione giusta.",
        "La bellezza non chiede rumore: arriva quando sei presente.",
        "Fai spazio a cio' che ti fa respirare meglio.",
        "Una giornata semplice puo' diventare una giornata memorabile.",
        "Scegli pensieri che ti tengono compagnia con rispetto.",
        "La calma e' una forma concreta di energia.",
        "Ogni piccolo progresso merita attenzione.",
        "Porta luce dove puoi, cominciando dalla prossima azione.",
        "Non devi fare tutto: devi fare bene la prossima cosa.",
        "Il tuo ritmo puo' essere morbido e comunque potente."
      ]
    },
    es: {
      settings: "Ajustes", focusMode: "Modo enfoque", searchPlaceholder: "Busca o escribe una dirección", go: "Ir", quickLinks: "Enlaces rápidos", import: "Importar", group: "Grupo", groupPro: "Grupo Pro", add: "Añadir", edit: "Editar",
      notes: "Notas", write: "Escribir", preview: "Vista previa", focus: "Enfoque", session: "Sesión", break: "Descanso", start: "Iniciar", pause: "Pausa", reset: "Reiniciar", skip: "Saltar",
      appearance: "Aspecto", content: "Contenido", search: "Buscar", name: "Nombre", yourName: "Tu nombre", language: "Idioma", clock: "Reloj", digital: "Digital", analog: "Analógico", theme: "Tema", automatic: "Automático", light: "Claro", dark: "Oscuro",
      background: "Fondo", positiveDynamic: "Dinámico positivo", minimalColor: "Color minimalista", customUrlPro: "URL personalizada Pro", backgroundUrl: "URL del fondo", backgroundIntensity: "Intensidad del fondo", blur: "Desenfoque", subtleTexture: "Textura sutil",
      system: "Sistema", editorialSerif: "Serif editorial", cleanMono: "Mono limpio", customCssPro: "CSS personalizado Pro", weather: "Tiempo", quote: "Cita", weatherCity: "Ciudad del tiempo", defaultCity: "Madrid", refreshWeather: "Actualizar tiempo", engine: "Motor", custom: "Personalizado", customSearchUrl: "URL de búsqueda personalizada",
      proStatusFree: "Plan Free", proStatusActive: "Plan Pro activo", activatePro: "Activar Pro", startTrial: "Iniciar prueba local de 7 días", morning: "Buenos días", afternoon: "Buenas tardes", evening: "Buenas noches", beauty: "Belleza", everyDay: "Cada día", newGroup: "Nuevo grupo", groupName: "Nombre del grupo",
      newLink: "Nuevo enlace", editLink: "Editar enlace", title: "Título", textualIcon: "Icono de texto", delete: "Eliminar", cancel: "Cancelar", save: "Guardar", calendar: "Calendario", freeLimit: "El plan Free incluye hasta 8 enlaces rápidos.", proBackground: "Los fondos por URL son una función Pro.", proCss: "El CSS personalizado es una función Pro.", proGroups: "Los grupos múltiples son una función Pro.", proMove: "Mover entre grupos es una función Pro.",
      fillTitleUrl: "Introduce título y URL.", noImport: "No se encontraron enlaces importables o se alcanzó el límite Free.", imported: "{count} enlaces importados.", weatherUpdating: "Actualizando tiempo...", weatherUnavailable: "Tiempo no disponible", cityNotFound: "Ciudad no encontrada", weatherLabel: "tiempo", invalidLicense: "Introduce una clave con formato cb_test_... o cb_live_...", proActivated: "Pro activado localmente.", trialStarted: "Prueba local activa durante 7 días.", sunny: "Sol", cloudy: "Nubes", fog: "Niebla", rain: "Lluvia", showers: "Chubascos", storm: "Tormenta",
      popupTitle: "Abre una nueva pestaña.", popupBody: "El panel positivo, minimalista y privado vive en la nueva pestaña.", newTab: "Nueva pestaña",
      quotes: ["Hoy solo necesitas un paso amable en la dirección correcta.", "La belleza aparece cuando estás presente.", "Haz espacio para lo que te ayuda a respirar mejor.", "Un día simple puede ser memorable.", "Elige pensamientos que te acompañen con respeto."]
    },
    fr: {
      settings: "Réglages", focusMode: "Mode concentration", searchPlaceholder: "Rechercher ou saisir une adresse", go: "Aller", quickLinks: "Liens rapides", import: "Importer", group: "Groupe", groupPro: "Groupe Pro", add: "Ajouter", edit: "Modifier",
      notes: "Notes", write: "Écrire", preview: "Aperçu", focus: "Concentration", session: "Session", break: "Pause", start: "Démarrer", pause: "Pause", reset: "Réinitialiser", skip: "Passer",
      appearance: "Apparence", content: "Contenu", search: "Recherche", name: "Nom", yourName: "Votre nom", language: "Langue", clock: "Horloge", digital: "Numérique", analog: "Analogique", theme: "Thème", automatic: "Automatique", light: "Clair", dark: "Sombre",
      background: "Arrière-plan", positiveDynamic: "Dynamique positif", minimalColor: "Couleur minimale", customUrlPro: "URL personnalisée Pro", backgroundUrl: "URL de l’arrière-plan", backgroundIntensity: "Intensité", blur: "Flou", subtleTexture: "Texture subtile",
      system: "Système", editorialSerif: "Serif éditorial", cleanMono: "Mono propre", customCssPro: "CSS personnalisé Pro", weather: "Météo", quote: "Citation", weatherCity: "Ville météo", defaultCity: "Paris", refreshWeather: "Actualiser la météo", engine: "Moteur", custom: "Personnalisé", customSearchUrl: "URL de recherche personnalisée",
      proStatusFree: "Plan Free", proStatusActive: "Plan Pro actif", activatePro: "Activer Pro", startTrial: "Démarrer l’essai local de 7 jours", morning: "Bonjour", afternoon: "Bon après-midi", evening: "Bonsoir", beauty: "Beauté", everyDay: "Chaque jour", newGroup: "Nouveau groupe", groupName: "Nom du groupe",
      newLink: "Nouveau lien", editLink: "Modifier le lien", title: "Titre", textualIcon: "Icône texte", delete: "Supprimer", cancel: "Annuler", save: "Enregistrer", calendar: "Calendrier", freeLimit: "Le plan Free inclut jusqu’à 8 liens rapides.", proBackground: "Les arrière-plans URL sont une fonction Pro.", proCss: "Le CSS personnalisé est une fonction Pro.", proGroups: "Les groupes multiples sont une fonction Pro.", proMove: "Le déplacement entre groupes est une fonction Pro.",
      fillTitleUrl: "Saisissez un titre et une URL.", noImport: "Aucun lien importable trouvé ou limite Free atteinte.", imported: "{count} liens importés.", weatherUpdating: "Météo en cours...", weatherUnavailable: "Météo indisponible", cityNotFound: "Ville introuvable", weatherLabel: "météo", invalidLicense: "Saisissez une clé au format cb_test_... ou cb_live_...", proActivated: "Pro activé localement.", trialStarted: "Essai local actif pendant 7 jours.", sunny: "Soleil", cloudy: "Nuages", fog: "Brouillard", rain: "Pluie", showers: "Averses", storm: "Orage",
      popupTitle: "Ouvrez un nouvel onglet.", popupBody: "Le tableau de bord positif, minimal et privé vit dans le nouvel onglet.", newTab: "Nouvel onglet",
      quotes: ["Aujourd’hui, un pas doux suffit.", "La beauté apparaît quand vous êtes présent.", "Faites de la place à ce qui vous aide à respirer.", "Une journée simple peut devenir mémorable.", "Le calme est une énergie concrète."]
    },
    de: {
      settings: "Einstellungen", focusMode: "Fokusmodus", searchPlaceholder: "Suchen oder Adresse eingeben", go: "Los", quickLinks: "Schnelllinks", import: "Importieren", group: "Gruppe", groupPro: "Gruppe Pro", add: "Hinzufügen", edit: "Bearbeiten",
      notes: "Notizen", write: "Schreiben", preview: "Vorschau", focus: "Fokus", session: "Sitzung", break: "Pause", start: "Start", pause: "Pause", reset: "Zurücksetzen", skip: "Überspringen",
      appearance: "Aussehen", content: "Inhalte", search: "Suche", name: "Name", yourName: "Dein Name", language: "Sprache", clock: "Uhr", digital: "Digital", analog: "Analog", theme: "Design", automatic: "Automatisch", light: "Hell", dark: "Dunkel",
      background: "Hintergrund", positiveDynamic: "Positiv dynamisch", minimalColor: "Minimale Farbe", customUrlPro: "Eigene URL Pro", backgroundUrl: "Hintergrund-URL", backgroundIntensity: "Hintergrundintensität", blur: "Unschärfe", subtleTexture: "Subtile Textur",
      system: "System", editorialSerif: "Editorial Serif", cleanMono: "Klares Mono", customCssPro: "Eigenes CSS Pro", weather: "Wetter", quote: "Zitat", weatherCity: "Wetterstadt", defaultCity: "Berlin", refreshWeather: "Wetter aktualisieren", engine: "Suchmaschine", custom: "Benutzerdefiniert", customSearchUrl: "Eigene Such-URL",
      proStatusFree: "Free-Plan", proStatusActive: "Pro-Plan aktiv", activatePro: "Pro aktivieren", startTrial: "Lokale 7-Tage-Testversion starten", morning: "Guten Morgen", afternoon: "Guten Tag", evening: "Guten Abend", beauty: "Schönheit", everyDay: "Jeden Tag", newGroup: "Neue Gruppe", groupName: "Gruppenname",
      newLink: "Neuer Link", editLink: "Link bearbeiten", title: "Titel", textualIcon: "Textsymbol", delete: "Löschen", cancel: "Abbrechen", save: "Speichern", calendar: "Kalender", freeLimit: "Der Free-Plan enthält bis zu 8 Schnelllinks.", proBackground: "URL-Hintergründe sind eine Pro-Funktion.", proCss: "Eigenes CSS ist eine Pro-Funktion.", proGroups: "Mehrere Gruppen sind eine Pro-Funktion.", proMove: "Verschieben zwischen Gruppen ist eine Pro-Funktion.",
      fillTitleUrl: "Titel und URL eingeben.", noImport: "Keine importierbaren Links gefunden oder Free-Limit erreicht.", imported: "{count} Links importiert.", weatherUpdating: "Wetter wird aktualisiert...", weatherUnavailable: "Wetter nicht verfügbar", cityNotFound: "Stadt nicht gefunden", weatherLabel: "Wetter", invalidLicense: "Schlüssel im Format cb_test_... oder cb_live_... eingeben.", proActivated: "Pro lokal aktiviert.", trialStarted: "Lokale Testversion für 7 Tage aktiv.", sunny: "Sonne", cloudy: "Wolken", fog: "Nebel", rain: "Regen", showers: "Schauer", storm: "Gewitter",
      popupTitle: "Öffne einen neuen Tab.", popupBody: "Das positive, minimale und private Dashboard lebt im neuen Tab.", newTab: "Neuer Tab",
      quotes: ["Heute reicht ein freundlicher Schritt.", "Schönheit erscheint, wenn du präsent bist.", "Schaffe Raum für das, was dich besser atmen lässt.", "Ein einfacher Tag kann unvergesslich werden.", "Ruhe ist konkrete Energie."]
    },
    pt: { settings: "Definições", searchPlaceholder: "Pesquisar ou inserir endereço", go: "Ir", quickLinks: "Links rápidos", import: "Importar", group: "Grupo", groupPro: "Grupo Pro", add: "Adicionar", edit: "Editar", notes: "Notas", write: "Escrever", preview: "Pré-visualizar", focus: "Foco", session: "Sessão", break: "Pausa", start: "Iniciar", pause: "Pausa", reset: "Repor", skip: "Saltar", appearance: "Aparência", content: "Conteúdo", search: "Pesquisa", name: "Nome", yourName: "O seu nome", language: "Idioma", clock: "Relógio", digital: "Digital", analog: "Analógico", theme: "Tema", automatic: "Automático", light: "Claro", dark: "Escuro", background: "Fundo", weather: "Meteorologia", quote: "Citação", weatherCity: "Cidade", defaultCity: "Lisboa", refreshWeather: "Atualizar meteorologia", morning: "Bom dia", afternoon: "Boa tarde", evening: "Boa noite", beauty: "Beleza", everyDay: "Todos os dias", save: "Guardar", cancel: "Cancelar", delete: "Eliminar", newLink: "Novo link", editLink: "Editar link", title: "Título", popupTitle: "Abra um novo separador.", popupBody: "O painel positivo, minimalista e privado vive no novo separador.", newTab: "Novo separador", quotes: ["Hoje basta um passo gentil.", "A beleza aparece quando está presente.", "Crie espaço para respirar melhor.", "Um dia simples pode ser memorável.", "A calma é energia concreta."] },
    nl: { settings: "Instellingen", searchPlaceholder: "Zoek of voer een adres in", go: "Ga", quickLinks: "Snelle links", import: "Importeren", group: "Groep", groupPro: "Groep Pro", add: "Toevoegen", edit: "Bewerken", notes: "Notities", write: "Schrijven", preview: "Voorbeeld", focus: "Focus", session: "Sessie", break: "Pauze", start: "Start", pause: "Pauze", reset: "Reset", skip: "Overslaan", appearance: "Weergave", content: "Inhoud", search: "Zoeken", name: "Naam", yourName: "Je naam", language: "Taal", clock: "Klok", digital: "Digitaal", analog: "Analoog", theme: "Thema", automatic: "Automatisch", light: "Licht", dark: "Donker", background: "Achtergrond", weather: "Weer", quote: "Citaat", weatherCity: "Weerstad", defaultCity: "Amsterdam", refreshWeather: "Weer vernieuwen", morning: "Goedemorgen", afternoon: "Goedemiddag", evening: "Goedenavond", beauty: "Schoonheid", everyDay: "Elke dag", save: "Opslaan", cancel: "Annuleren", delete: "Verwijderen", newLink: "Nieuwe link", editLink: "Link bewerken", title: "Titel", popupTitle: "Open een nieuw tabblad.", popupBody: "Het positieve, minimale en private dashboard staat op de nieuwe tabpagina.", newTab: "Nieuw tabblad", quotes: ["Vandaag is één vriendelijke stap genoeg.", "Schoonheid verschijnt als je aanwezig bent.", "Maak ruimte om beter te ademen.", "Een simpele dag kan memorabel zijn.", "Rust is concrete energie."] },
    sv: { settings: "Inställningar", searchPlaceholder: "Sök eller ange en adress", go: "Gå", quickLinks: "Snabblänkar", import: "Importera", group: "Grupp", groupPro: "Grupp Pro", add: "Lägg till", edit: "Redigera", notes: "Anteckningar", write: "Skriv", preview: "Förhandsvisa", focus: "Fokus", session: "Pass", break: "Paus", start: "Starta", pause: "Paus", reset: "Återställ", skip: "Hoppa över", appearance: "Utseende", content: "Innehåll", search: "Sök", name: "Namn", yourName: "Ditt namn", language: "Språk", clock: "Klocka", digital: "Digital", analog: "Analog", theme: "Tema", automatic: "Automatiskt", light: "Ljust", dark: "Mörkt", background: "Bakgrund", weather: "Väder", quote: "Citat", weatherCity: "Väderstad", defaultCity: "Stockholm", refreshWeather: "Uppdatera väder", morning: "God morgon", afternoon: "God eftermiddag", evening: "God kväll", beauty: "Skönhet", everyDay: "Varje dag", save: "Spara", cancel: "Avbryt", delete: "Ta bort", newLink: "Ny länk", editLink: "Redigera länk", title: "Titel", popupTitle: "Öppna en ny flik.", popupBody: "Den positiva, minimala och privata panelen finns på ny flik.", newTab: "Ny flik", quotes: ["Idag räcker ett vänligt steg.", "Skönhet syns när du är närvarande.", "Gör plats för bättre andning.", "En enkel dag kan bli minnesvärd.", "Lugn är konkret energi."] },
    pl: { settings: "Ustawienia", searchPlaceholder: "Szukaj lub wpisz adres", go: "Idź", quickLinks: "Szybkie linki", import: "Importuj", group: "Grupa", groupPro: "Grupa Pro", add: "Dodaj", edit: "Edytuj", notes: "Notatki", write: "Pisz", preview: "Podgląd", focus: "Skupienie", session: "Sesja", break: "Przerwa", start: "Start", pause: "Pauza", reset: "Reset", skip: "Pomiń", appearance: "Wygląd", content: "Treść", search: "Szukaj", name: "Imię", yourName: "Twoje imię", language: "Język", clock: "Zegar", digital: "Cyfrowy", analog: "Analogowy", theme: "Motyw", automatic: "Automatyczny", light: "Jasny", dark: "Ciemny", background: "Tło", weather: "Pogoda", quote: "Cytat", weatherCity: "Miasto pogody", defaultCity: "Warszawa", refreshWeather: "Odśwież pogodę", morning: "Dzień dobry", afternoon: "Miłego popołudnia", evening: "Dobry wieczór", beauty: "Piękno", everyDay: "Codziennie", save: "Zapisz", cancel: "Anuluj", delete: "Usuń", newLink: "Nowy link", editLink: "Edytuj link", title: "Tytuł", popupTitle: "Otwórz nową kartę.", popupBody: "Pozytywny, minimalistyczny i prywatny panel mieszka na nowej karcie.", newTab: "Nowa karta", quotes: ["Dziś wystarczy jeden życzliwy krok.", "Piękno pojawia się, gdy jesteś obecny.", "Zrób miejsce na lepszy oddech.", "Prosty dzień może być pamiętny.", "Spokój to konkretna energia."] },
    ru: { settings: "Настройки", searchPlaceholder: "Поиск или адрес", go: "Перейти", quickLinks: "Быстрые ссылки", import: "Импорт", group: "Группа", groupPro: "Группа Pro", add: "Добавить", edit: "Изменить", notes: "Заметки", write: "Писать", preview: "Просмотр", focus: "Фокус", session: "Сессия", break: "Перерыв", start: "Старт", pause: "Пауза", reset: "Сброс", skip: "Пропустить", appearance: "Вид", content: "Контент", search: "Поиск", name: "Имя", yourName: "Ваше имя", language: "Язык", clock: "Часы", digital: "Цифровые", analog: "Аналоговые", theme: "Тема", automatic: "Авто", light: "Светлая", dark: "Темная", background: "Фон", weather: "Погода", quote: "Цитата", weatherCity: "Город", defaultCity: "Москва", refreshWeather: "Обновить погоду", morning: "Доброе утро", afternoon: "Добрый день", evening: "Добрый вечер", beauty: "Красота", everyDay: "Каждый день", save: "Сохранить", cancel: "Отмена", delete: "Удалить", newLink: "Новая ссылка", editLink: "Изменить ссылку", title: "Название", popupTitle: "Откройте новую вкладку.", popupBody: "Позитивная, минимальная и приватная панель живет на новой вкладке.", newTab: "Новая вкладка", quotes: ["Сегодня нужен всего один добрый шаг.", "Красота появляется, когда вы здесь.", "Освободите место для легкого дыхания.", "Простой день может стать памятным.", "Спокойствие - это энергия."] },
    uk: { settings: "Налаштування", searchPlaceholder: "Пошук або адреса", go: "Перейти", quickLinks: "Швидкі посилання", import: "Імпорт", group: "Група", groupPro: "Група Pro", add: "Додати", edit: "Редагувати", notes: "Нотатки", write: "Писати", preview: "Перегляд", focus: "Фокус", session: "Сесія", break: "Перерва", start: "Старт", pause: "Пауза", reset: "Скинути", skip: "Пропустити", appearance: "Вигляд", content: "Вміст", search: "Пошук", name: "Ім'я", yourName: "Ваше ім'я", language: "Мова", clock: "Годинник", digital: "Цифровий", analog: "Аналоговий", theme: "Тема", automatic: "Авто", light: "Світла", dark: "Темна", background: "Фон", weather: "Погода", quote: "Цитата", weatherCity: "Місто", defaultCity: "Київ", refreshWeather: "Оновити погоду", morning: "Доброго ранку", afternoon: "Добрий день", evening: "Добрий вечір", beauty: "Краса", everyDay: "Щодня", save: "Зберегти", cancel: "Скасувати", delete: "Видалити", newLink: "Нове посилання", editLink: "Редагувати посилання", title: "Назва", popupTitle: "Відкрийте нову вкладку.", popupBody: "Позитивна, мінімальна і приватна панель живе на новій вкладці.", newTab: "Нова вкладка", quotes: ["Сьогодні достатньо одного доброго кроку.", "Краса з'являється, коли ви присутні.", "Звільніть місце для кращого дихання.", "Простий день може стати пам'ятним.", "Спокій - це енергія."] },
    tr: { settings: "Ayarlar", searchPlaceholder: "Ara veya adres gir", go: "Git", quickLinks: "Hızlı bağlantılar", import: "İçe aktar", group: "Grup", groupPro: "Grup Pro", add: "Ekle", edit: "Düzenle", notes: "Notlar", write: "Yaz", preview: "Önizleme", focus: "Odak", session: "Oturum", break: "Mola", start: "Başlat", pause: "Duraklat", reset: "Sıfırla", skip: "Atla", appearance: "Görünüm", content: "İçerik", search: "Arama", name: "Ad", yourName: "Adınız", language: "Dil", clock: "Saat", digital: "Dijital", analog: "Analog", theme: "Tema", automatic: "Otomatik", light: "Açık", dark: "Koyu", background: "Arka plan", weather: "Hava", quote: "Alıntı", weatherCity: "Hava şehri", defaultCity: "İstanbul", refreshWeather: "Havayı yenile", morning: "Günaydın", afternoon: "İyi günler", evening: "İyi akşamlar", beauty: "Güzellik", everyDay: "Her gün", save: "Kaydet", cancel: "İptal", delete: "Sil", newLink: "Yeni bağlantı", editLink: "Bağlantıyı düzenle", title: "Başlık", popupTitle: "Yeni sekme aç.", popupBody: "Pozitif, minimal ve özel panel yeni sekmede yaşar.", newTab: "Yeni sekme", quotes: ["Bugün doğru yönde nazik bir adım yeter.", "Güzellik, anda olduğunda görünür.", "Daha iyi nefes almak için yer aç.", "Basit bir gün unutulmaz olabilir.", "Sakinlik somut bir enerjidir."] },
    ar: { settings: "الإعدادات", searchPlaceholder: "ابحث أو أدخل عنوانا", go: "اذهب", quickLinks: "روابط سريعة", import: "استيراد", group: "مجموعة", groupPro: "مجموعة Pro", add: "إضافة", edit: "تعديل", notes: "ملاحظات", write: "كتابة", preview: "معاينة", focus: "تركيز", session: "جلسة", break: "استراحة", start: "ابدأ", pause: "إيقاف مؤقت", reset: "إعادة", skip: "تخطي", appearance: "المظهر", content: "المحتوى", search: "بحث", name: "الاسم", yourName: "اسمك", language: "اللغة", clock: "الساعة", digital: "رقمية", analog: "تناظرية", theme: "السمة", automatic: "تلقائي", light: "فاتح", dark: "داكن", background: "الخلفية", weather: "الطقس", quote: "اقتباس", weatherCity: "مدينة الطقس", defaultCity: "دبي", refreshWeather: "تحديث الطقس", morning: "صباح الخير", afternoon: "مساء الخير", evening: "مساء الخير", beauty: "جمال", everyDay: "كل يوم", save: "حفظ", cancel: "إلغاء", delete: "حذف", newLink: "رابط جديد", editLink: "تعديل الرابط", title: "العنوان", popupTitle: "افتح تبويبا جديدا.", popupBody: "لوحة إيجابية وبسيطة وخاصة في صفحة التبويب الجديد.", newTab: "تبويب جديد", quotes: ["تكفي اليوم خطوة لطيفة واحدة.", "يظهر الجمال عندما تكون حاضرا.", "افسح مساحة لما يساعدك على التنفس.", "قد يصبح اليوم البسيط يوما لا ينسى.", "الهدوء طاقة عملية."] },
    hi: { settings: "सेटिंग्स", searchPlaceholder: "खोजें या पता लिखें", go: "जाएँ", quickLinks: "त्वरित लिंक", import: "आयात", group: "समूह", groupPro: "समूह Pro", add: "जोड़ें", edit: "संपादित करें", notes: "नोट्स", write: "लिखें", preview: "पूर्वावलोकन", focus: "फोकस", session: "सत्र", break: "विराम", start: "शुरू", pause: "रोकें", reset: "रीसेट", skip: "छोड़ें", appearance: "रूप", content: "सामग्री", search: "खोज", name: "नाम", yourName: "आपका नाम", language: "भाषा", clock: "घड़ी", digital: "डिजिटल", analog: "एनालॉग", theme: "थीम", automatic: "स्वचालित", light: "हल्का", dark: "गहरा", background: "पृष्ठभूमि", weather: "मौसम", quote: "उद्धरण", weatherCity: "मौसम शहर", defaultCity: "दिल्ली", refreshWeather: "मौसम अपडेट करें", morning: "सुप्रभात", afternoon: "शुभ दोपहर", evening: "शुभ संध्या", beauty: "सुंदरता", everyDay: "हर दिन", save: "सहेजें", cancel: "रद्द", delete: "हटाएँ", newLink: "नया लिंक", editLink: "लिंक संपादित करें", title: "शीर्षक", popupTitle: "नया टैब खोलें.", popupBody: "सकारात्मक, सरल और निजी डैशबोर्ड नए टैब में रहता है.", newTab: "नया टैब", quotes: ["आज सही दिशा में एक कोमल कदम काफी है.", "सुंदरता तब आती है जब आप उपस्थित होते हैं.", "बेहतर सांस के लिए जगह बनाएं.", "सरल दिन यादगार हो सकता है.", "शांति ठोस ऊर्जा है."] },
    zh_CN: { settings: "设置", searchPlaceholder: "搜索或输入地址", go: "前往", quickLinks: "快捷链接", import: "导入", group: "分组", groupPro: "Pro 分组", add: "添加", edit: "编辑", notes: "笔记", write: "书写", preview: "预览", focus: "专注", session: "专注", break: "休息", start: "开始", pause: "暂停", reset: "重置", skip: "跳过", appearance: "外观", content: "内容", search: "搜索", name: "姓名", yourName: "你的名字", language: "语言", clock: "时钟", digital: "数字", analog: "模拟", theme: "主题", automatic: "自动", light: "浅色", dark: "深色", background: "背景", weather: "天气", quote: "引语", weatherCity: "天气城市", defaultCity: "上海", refreshWeather: "刷新天气", morning: "早上好", afternoon: "下午好", evening: "晚上好", beauty: "美好", everyDay: "每天", save: "保存", cancel: "取消", delete: "删除", newLink: "新链接", editLink: "编辑链接", title: "标题", popupTitle: "打开新标签页。", popupBody: "积极、极简、私密的仪表盘就在新标签页。", newTab: "新标签页", quotes: ["今天只需要朝正确方向迈出温柔一步。", "当你专注当下，美好就会出现。", "为更好的呼吸留出空间。", "简单的一天也可以难忘。", "平静是一种具体的能量。"] },
    zh_TW: { settings: "設定", searchPlaceholder: "搜尋或輸入網址", go: "前往", quickLinks: "快速連結", import: "匯入", group: "群組", groupPro: "Pro 群組", add: "新增", edit: "編輯", notes: "筆記", write: "書寫", preview: "預覽", focus: "專注", session: "專注", break: "休息", start: "開始", pause: "暫停", reset: "重設", skip: "跳過", appearance: "外觀", content: "內容", search: "搜尋", name: "姓名", yourName: "你的名字", language: "語言", clock: "時鐘", digital: "數位", analog: "類比", theme: "主題", automatic: "自動", light: "淺色", dark: "深色", background: "背景", weather: "天氣", quote: "語錄", weatherCity: "天氣城市", defaultCity: "台北", refreshWeather: "重新整理天氣", morning: "早安", afternoon: "午安", evening: "晚安", beauty: "美好", everyDay: "每一天", save: "儲存", cancel: "取消", delete: "刪除", newLink: "新連結", editLink: "編輯連結", title: "標題", popupTitle: "開啟新分頁。", popupBody: "正向、極簡、私密的儀表板就在新分頁。", newTab: "新分頁", quotes: ["今天只需要朝正確方向溫柔前進一步。", "當你活在當下，美好就會出現。", "為更好的呼吸留出空間。", "簡單的一天也能難忘。", "平靜是一種具體的能量。"] },
    ja: { settings: "設定", searchPlaceholder: "検索またはアドレスを入力", go: "移動", quickLinks: "クイックリンク", import: "インポート", group: "グループ", groupPro: "グループ Pro", add: "追加", edit: "編集", notes: "メモ", write: "書く", preview: "プレビュー", focus: "集中", session: "セッション", break: "休憩", start: "開始", pause: "一時停止", reset: "リセット", skip: "スキップ", appearance: "外観", content: "内容", search: "検索", name: "名前", yourName: "あなたの名前", language: "言語", clock: "時計", digital: "デジタル", analog: "アナログ", theme: "テーマ", automatic: "自動", light: "ライト", dark: "ダーク", background: "背景", weather: "天気", quote: "引用", weatherCity: "天気の都市", defaultCity: "東京", refreshWeather: "天気を更新", morning: "おはようございます", afternoon: "こんにちは", evening: "こんばんは", beauty: "美しさ", everyDay: "毎日", save: "保存", cancel: "キャンセル", delete: "削除", newLink: "新しいリンク", editLink: "リンクを編集", title: "タイトル", popupTitle: "新しいタブを開きます。", popupBody: "前向きでミニマル、プライベートなダッシュボードは新しいタブにあります。", newTab: "新しいタブ", quotes: ["今日は正しい方向への優しい一歩で十分です。", "今ここにいるとき、美しさは現れます。", "深く呼吸できる余白を作りましょう。", "シンプルな一日も記憶に残ります。", "静けさは具体的なエネルギーです。"] },
    ko: { settings: "설정", searchPlaceholder: "검색하거나 주소 입력", go: "이동", quickLinks: "빠른 링크", import: "가져오기", group: "그룹", groupPro: "그룹 Pro", add: "추가", edit: "편집", notes: "노트", write: "쓰기", preview: "미리보기", focus: "집중", session: "세션", break: "휴식", start: "시작", pause: "일시정지", reset: "초기화", skip: "건너뛰기", appearance: "모양", content: "콘텐츠", search: "검색", name: "이름", yourName: "이름", language: "언어", clock: "시계", digital: "디지털", analog: "아날로그", theme: "테마", automatic: "자동", light: "라이트", dark: "다크", background: "배경", weather: "날씨", quote: "문구", weatherCity: "날씨 도시", defaultCity: "서울", refreshWeather: "날씨 새로고침", morning: "좋은 아침", afternoon: "좋은 오후", evening: "좋은 저녁", beauty: "아름다움", everyDay: "매일", save: "저장", cancel: "취소", delete: "삭제", newLink: "새 링크", editLink: "링크 편집", title: "제목", popupTitle: "새 탭을 여세요.", popupBody: "긍정적이고 미니멀하며 사적인 대시보드는 새 탭에 있습니다.", newTab: "새 탭", quotes: ["오늘은 올바른 방향의 다정한 한 걸음이면 충분합니다.", "현재에 있을 때 아름다움이 나타납니다.", "더 잘 숨쉴 공간을 만드세요.", "단순한 하루도 기억에 남을 수 있습니다.", "고요함은 실질적인 에너지입니다."] },
    id: { settings: "Pengaturan", searchPlaceholder: "Cari atau masukkan alamat", go: "Buka", quickLinks: "Tautan cepat", import: "Impor", group: "Grup", groupPro: "Grup Pro", add: "Tambah", edit: "Edit", notes: "Catatan", write: "Tulis", preview: "Pratinjau", focus: "Fokus", session: "Sesi", break: "Istirahat", start: "Mulai", pause: "Jeda", reset: "Reset", skip: "Lewati", appearance: "Tampilan", content: "Konten", search: "Cari", name: "Nama", yourName: "Nama Anda", language: "Bahasa", clock: "Jam", digital: "Digital", analog: "Analog", theme: "Tema", automatic: "Otomatis", light: "Terang", dark: "Gelap", background: "Latar", weather: "Cuaca", quote: "Kutipan", weatherCity: "Kota cuaca", defaultCity: "Jakarta", refreshWeather: "Perbarui cuaca", morning: "Selamat pagi", afternoon: "Selamat siang", evening: "Selamat malam", beauty: "Keindahan", everyDay: "Setiap hari", save: "Simpan", cancel: "Batal", delete: "Hapus", newLink: "Tautan baru", editLink: "Edit tautan", title: "Judul", popupTitle: "Buka tab baru.", popupBody: "Dasbor positif, minimal, dan privat ada di halaman tab baru.", newTab: "Tab baru", quotes: ["Hari ini cukup satu langkah baik.", "Keindahan hadir saat Anda sepenuhnya hadir.", "Beri ruang untuk bernapas lebih baik.", "Hari sederhana bisa menjadi berkesan.", "Ketenangan adalah energi nyata."] }
  };

  const aliases = {
    "pt-BR": "pt", "pt_BR": "pt", "pt-PT": "pt", "zh-CN": "zh_CN", "zh-Hans": "zh_CN", "zh-TW": "zh_TW", "zh-Hant": "zh_TW"
  };

  const supplements = {
    es: { appDescription: "Una nueva pestaña positiva, minimalista y productiva.", topActions: "Acciones", welcome: "Bienvenida", tools: "Herramientas", notesView: "Vista de notas", notesPlaceholder: "- [ ] Algo bonito para hacer hoy\n## Gratitud\nEscribe aquí.", close: "Cerrar", settingsSections: "Secciones de ajustes", proDescription: "Free incluye la experiencia minimalista, tiempo, notas, Pomodoro y hasta 8 enlaces. Pro desbloquea enlaces ilimitados, grupos, fondos por URL, CSS avanzado y personalización profunda.", licenseFineprint: "La comprobación de licencia en cliente es solo una demo. Para vender de verdad necesitas un backend de entitlement conectado a Stripe o ExtensionPay." },
    fr: { appDescription: "Un nouvel onglet positif, minimaliste et productif.", topActions: "Actions", welcome: "Bienvenue", tools: "Outils", notesView: "Vue des notes", notesPlaceholder: "- [ ] Une belle chose à faire aujourd’hui\n## Gratitude\nÉcrivez ici.", close: "Fermer", settingsSections: "Sections des réglages", proDescription: "Free inclut l’expérience minimale, la météo, les notes, Pomodoro et jusqu’à 8 liens. Pro débloque les liens illimités, les groupes, les arrière-plans URL, le CSS avancé et la personnalisation profonde.", licenseFineprint: "La vérification de licence côté client est seulement une démo. Pour vendre réellement, il faut un backend d’entitlement connecté à Stripe ou ExtensionPay." },
    de: { appDescription: "Ein positiver, minimalistischer und produktiver neuer Tab.", topActions: "Aktionen", welcome: "Willkommen", tools: "Werkzeuge", notesView: "Notizenansicht", notesPlaceholder: "- [ ] Eine schöne Sache für heute\n## Dankbarkeit\nHier schreiben.", close: "Schließen", settingsSections: "Einstellungsbereiche", proDescription: "Free enthält die minimale Erfahrung, Wetter, Notizen, Pomodoro und bis zu 8 Links. Pro schaltet unbegrenzte Links, Gruppen, URL-Hintergründe, erweitertes CSS und tiefe Anpassung frei.", licenseFineprint: "Die clientseitige Lizenzprüfung ist nur eine Demo. Für echte Verkäufe braucht es ein Entitlement-Backend mit Stripe oder ExtensionPay." },
    pt: { topActions: "Ações", focusMode: "Modo foco", welcome: "Bem-vindo", tools: "Ferramentas", notesView: "Vista de notas", notesPlaceholder: "- [ ] Uma coisa bonita para fazer hoje\n## Gratidão\nEscreva aqui.", close: "Fechar", settingsSections: "Secções de definições", positiveDynamic: "Dinâmico positivo", minimalColor: "Cor minimalista", customUrlPro: "URL personalizada Pro", backgroundUrl: "URL do fundo", backgroundIntensity: "Intensidade do fundo", blur: "Desfoque", subtleTexture: "Textura subtil", system: "Sistema", editorialSerif: "Serif editorial", cleanMono: "Mono limpo", customCssPro: "CSS personalizado Pro", engine: "Motor", custom: "Personalizado", customSearchUrl: "URL de pesquisa personalizada", proStatusFree: "Plano Free", proStatusActive: "Plano Pro ativo", proDescription: "Free inclui experiência minimalista, meteorologia, notas, Pomodoro e até 8 links. Pro desbloqueia links ilimitados, grupos, fundos por URL, CSS avançado e personalização profunda.", activatePro: "Ativar Pro", startTrial: "Iniciar teste local de 7 dias", licenseFineprint: "A verificação de licença no cliente é apenas uma demo.", freeLimit: "O plano Free inclui até 8 links rápidos.", proBackground: "Fundos por URL são uma função Pro.", proCss: "CSS personalizado é uma função Pro.", proGroups: "Grupos múltiplos são uma função Pro.", proMove: "Mover entre grupos é uma função Pro.", fillTitleUrl: "Insira título e URL.", noImport: "Nenhum link importável encontrado ou limite Free atingido.", imported: "{count} links importados.", weatherUpdating: "A atualizar meteorologia...", weatherUnavailable: "Meteorologia indisponível", cityNotFound: "Cidade não encontrada", weatherLabel: "meteorologia", invalidLicense: "Insira uma chave no formato cb_test_... ou cb_live_...", proActivated: "Pro ativado localmente.", trialStarted: "Teste local ativo por 7 dias.", sunny: "Sol", cloudy: "Nuvens", fog: "Nevoeiro", rain: "Chuva", showers: "Aguaceiros", storm: "Trovoada", groupName: "Nome do grupo", textualIcon: "Ícone de texto", calendar: "Calendário", newGroup: "Novo grupo" },
    nl: { topActions: "Acties", focusMode: "Focusmodus", welcome: "Welkom", tools: "Hulpmiddelen", notesView: "Notitieweergave", notesPlaceholder: "- [ ] Iets moois om vandaag te doen\n## Dankbaarheid\nSchrijf hier.", close: "Sluiten", settingsSections: "Instellingssecties", positiveDynamic: "Positief dynamisch", minimalColor: "Minimale kleur", customUrlPro: "Aangepaste URL Pro", backgroundUrl: "Achtergrond-URL", backgroundIntensity: "Achtergrondintensiteit", blur: "Vervagen", subtleTexture: "Subtiele textuur", system: "Systeem", editorialSerif: "Editorial serif", cleanMono: "Schone mono", customCssPro: "Aangepaste CSS Pro", engine: "Machine", custom: "Aangepast", customSearchUrl: "Aangepaste zoek-URL", proStatusFree: "Free-abonnement", proStatusActive: "Pro actief", proDescription: "Free bevat de minimale ervaring, weer, notities, Pomodoro en tot 8 links. Pro ontgrendelt onbeperkte links, groepen, URL-achtergronden, geavanceerde CSS en diepe personalisatie.", activatePro: "Pro activeren", startTrial: "Start lokale proef van 7 dagen", licenseFineprint: "Client-side licentiecontrole is alleen een demo. Voor echte verkoop is een entitlement-backend met Stripe of ExtensionPay nodig.", freeLimit: "Free bevat tot 8 snelle links.", proBackground: "URL-achtergronden zijn Pro.", proCss: "Aangepaste CSS is Pro.", proGroups: "Meerdere groepen zijn Pro.", proMove: "Verplaatsen tussen groepen is Pro.", fillTitleUrl: "Voer titel en URL in.", noImport: "Geen importeerbare links gevonden of Free-limiet bereikt.", imported: "{count} links geïmporteerd.", weatherUpdating: "Weer bijwerken...", weatherUnavailable: "Weer niet beschikbaar", cityNotFound: "Stad niet gevonden", weatherLabel: "weer", invalidLicense: "Voer een sleutel in met formaat cb_test_... of cb_live_...", proActivated: "Pro lokaal geactiveerd.", trialStarted: "Lokale proef 7 dagen actief.", sunny: "Zon", cloudy: "Bewolkt", fog: "Mist", rain: "Regen", showers: "Buien", storm: "Onweer", groupName: "Groepsnaam", textualIcon: "Teksticoon", calendar: "Agenda", newGroup: "Nieuwe groep" },
    sv: { topActions: "Åtgärder", focusMode: "Fokusläge", welcome: "Välkommen", tools: "Verktyg", notesView: "Anteckningsvy", notesPlaceholder: "- [ ] En vacker sak att göra idag\n## Tacksamhet\nSkriv här.", close: "Stäng", settingsSections: "Inställningssektioner", positiveDynamic: "Positiv dynamisk", minimalColor: "Minimal färg", customUrlPro: "Anpassad URL Pro", backgroundUrl: "Bakgrunds-URL", backgroundIntensity: "Bakgrundsintensitet", blur: "Oskärpa", subtleTexture: "Subtil textur", system: "System", editorialSerif: "Redaktionell serif", cleanMono: "Ren mono", customCssPro: "Anpassad CSS Pro", engine: "Motor", custom: "Anpassad", customSearchUrl: "Anpassad sök-URL", proStatusFree: "Free-plan", proStatusActive: "Pro aktiv", proDescription: "Free innehåller den minimala upplevelsen, väder, anteckningar, Pomodoro och upp till 8 länkar. Pro låser upp obegränsade länkar, grupper, URL-bakgrunder, avancerad CSS och djup anpassning.", activatePro: "Aktivera Pro", startTrial: "Starta lokal 7-dagars provperiod", licenseFineprint: "Klientbaserad licenskontroll är bara en demo. För verklig försäljning behövs en entitlement-backend med Stripe eller ExtensionPay.", freeLimit: "Free innehåller upp till 8 snabblänkar.", proBackground: "URL-bakgrunder är Pro.", proCss: "Anpassad CSS är Pro.", proGroups: "Flera grupper är Pro.", proMove: "Flytt mellan grupper är Pro.", fillTitleUrl: "Ange titel och URL.", noImport: "Inga importerbara länkar hittades eller Free-gränsen nådd.", imported: "{count} länkar importerade.", weatherUpdating: "Uppdaterar väder...", weatherUnavailable: "Väder ej tillgängligt", cityNotFound: "Stad hittades inte", weatherLabel: "väder", invalidLicense: "Ange en nyckel i formatet cb_test_... eller cb_live_...", proActivated: "Pro aktiverat lokalt.", trialStarted: "Lokal provperiod aktiv i 7 dagar.", sunny: "Sol", cloudy: "Moln", fog: "Dimma", rain: "Regn", showers: "Skurar", storm: "Åska", groupName: "Gruppnamn", textualIcon: "Textikon", calendar: "Kalender", newGroup: "Ny grupp" }
  };

  ["pl", "ru", "uk", "tr", "ar", "hi", "zh_CN", "zh_TW", "ja", "ko", "id"].forEach((lang) => {
    supplements[lang] = {
      topActions: dict[lang].settings || dict.en.topActions,
      focusMode: dict[lang].focus || dict.en.focusMode,
      welcome: dict[lang].morning || dict.en.welcome,
      tools: dict[lang].content || dict.en.tools,
      notesView: dict[lang].notes || dict.en.notesView,
      notesPlaceholder: dict[lang].quotes?.[0] || dict.en.notesPlaceholder,
      close: dict[lang].cancel || dict.en.close,
      settingsSections: dict[lang].settings || dict.en.settingsSections,
      positiveDynamic: dict[lang].background || dict.en.positiveDynamic,
      minimalColor: dict[lang].background || dict.en.minimalColor,
      customUrlPro: `URL Pro`,
      backgroundUrl: dict[lang].background || dict.en.backgroundUrl,
      backgroundIntensity: dict[lang].background || dict.en.backgroundIntensity,
      blur: dict.en.blur,
      subtleTexture: dict.en.subtleTexture,
      system: dict.en.system,
      editorialSerif: dict.en.editorialSerif,
      cleanMono: dict.en.cleanMono,
      customCssPro: "CSS Pro",
      engine: dict[lang].search || dict.en.engine,
      custom: dict[lang].custom || dict.en.custom,
      customSearchUrl: dict[lang].search || dict.en.customSearchUrl,
      proStatusFree: dict.en.proStatusFree,
      proStatusActive: dict.en.proStatusActive,
      proDescription: dict.en.proDescription,
      activatePro: dict.en.activatePro,
      startTrial: dict.en.startTrial,
      licenseFineprint: dict.en.licenseFineprint,
      freeLimit: dict.en.freeLimit,
      proBackground: dict.en.proBackground,
      proCss: dict.en.proCss,
      proGroups: dict.en.proGroups,
      proMove: dict.en.proMove,
      fillTitleUrl: dict.en.fillTitleUrl,
      noImport: dict.en.noImport,
      imported: dict.en.imported,
      weatherUpdating: dict.en.weatherUpdating,
      weatherUnavailable: dict.en.weatherUnavailable,
      cityNotFound: dict.en.cityNotFound,
      weatherLabel: dict[lang].weather || dict.en.weatherLabel,
      invalidLicense: dict.en.invalidLicense,
      proActivated: dict.en.proActivated,
      trialStarted: dict.en.trialStarted,
      sunny: dict.en.sunny,
      cloudy: dict.en.cloudy,
      fog: dict.en.fog,
      rain: dict.en.rain,
      showers: dict.en.showers,
      storm: dict.en.storm,
      groupName: dict[lang].group || dict.en.groupName,
      textualIcon: dict.en.textualIcon,
      calendar: dict[lang].calendar || dict.en.calendar,
      newGroup: dict[lang].group || dict.en.newGroup
    };
  });

  Object.entries(supplements).forEach(([lang, values]) => {
    dict[lang] = { ...values, ...dict[lang] };
  });
  Object.keys(dict).forEach((lang) => {
    dict[lang] = { ...dict.en, ...dict[lang] };
  });

  function normalize(code) {
    if (!code || code === "auto") return "auto";
    const direct = aliases[code] || code.replace("-", "_");
    if (dict[direct]) return direct;
    const base = direct.split("_")[0];
    return dict[base] ? base : "en";
  }

  function browserLanguage() {
    const raw = globalThis.chrome?.i18n?.getUILanguage?.() || navigator.language || "en";
    return normalize(raw) === "auto" ? "en" : normalize(raw);
  }

  function resolve(selected) {
    return selected && selected !== "auto" ? normalize(selected) : browserLanguage();
  }

  function t(key, params = {}, selected = null) {
    const lang = resolve(selected || globalThis.__ciaoBellezzaLanguage || "auto");
    const value = dict[lang]?.[key] ?? dict.en[key] ?? key;
    if (Array.isArray(value)) return value;
    return String(value).replace(/\{(\w+)\}/g, (_, token) => params[token] ?? "");
  }

  function translatePage(selected = "auto") {
    const lang = resolve(selected);
    globalThis.__ciaoBellezzaLanguage = selected || "auto";
    document.documentElement.lang = lang.replace("_", "-");
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n, {}, selected);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((node) => {
      node.dataset.i18nAttr.split(";").forEach((entry) => {
        const [attr, key] = entry.split(":");
        if (attr && key) node.setAttribute(attr, t(key, {}, selected));
      });
    });
  }

  return { languages, dict, normalize, resolve, t, translatePage };
})();
