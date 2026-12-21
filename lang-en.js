// English translations for the Zetac website (see lang.js for how they are applied).
//
// The key is the German text exactly as it appears on the page (HTML text, alt/aria
// labels, page titles and descriptions, and the messages in site.js). Spacing, soft
// hyphens (&shy;), no-break spaces and no-break hyphens in the German do not matter.
// Text that is the same in both languages (brand names, personal names, e-mail
// addresses, "Dashboard", "Posts" ...) needs no entry. German text without an entry is
// shown in German, so add new copy here when it is added to a page.
//
//   strings   German -> English
//   contexts  the same German word translated differently inside an element marked
//             data-i18n-ctx="<name>" (e.g. "Kasse": shop checkout vs. the app's register)
//   patterns  text built from parts by scripts; $1 inserts a part as is, {1} translated
ZetacI18n.register('en', {
  strings: {
    // ---------- Shared: skip link, header, footer ----------
    'Zum Inhalt springen': 'Skip to content',
    'Zetac – zur Startseite': 'Zetac – go to homepage',
    'Hauptnavigation': 'Main navigation',
    'Sprache': 'Language',
    'Projekte': 'Projects',
    'Leistungen': 'Services',
    'Über uns': 'About us',
    'Kontakt': 'Contact',
    'Navigation': 'Navigation',
    'App-Entwicklung': 'App development',
    'Onlineshops & Google-SEO': 'Online shops & Google SEO',
    'Social Media': 'Social media',
    'Paderborn, Deutschland': 'Paderborn, Germany',
    'Rechtliches': 'Legal',
    'Impressum': 'Legal notice',
    'Datenschutz': 'Privacy policy',
    'Brotkrumen': 'Breadcrumb',
    'Schwerpunkte': 'Focus areas',
    'Funktionen': 'Features',
    'Karussell': 'carousel',
    'Folie': 'slide',
    'Galerie': 'gallery',
    'Schließen': 'Close',
    'Vorheriger Screenshot': 'Previous screenshot',
    'Nächster Screenshot': 'Next screenshot',
    'Screenshot vergrößert': 'Enlarged screenshot',
    'Screenshots vergrößert': 'Enlarged screenshots',
    'Screenshots, mit Pfeiltasten wechseln': 'Screenshots, use the arrow keys to browse',
    'Ganzes Projekt ansehen': 'View full project',
    'Ein ähnliches Projekt besprechen': 'Discuss a similar project',
    'Projekt besprechen': 'Discuss your project',
    'Unsere Apps': 'Our apps',
    'Unsere Webprojekte': 'Our web projects',
    'Einblicke in die App.': 'A look inside the app.',
    'Über die Anwendung': 'About the app',

    // ---------- Home (index.html) ----------
    'Zetac – Digitalstudio aus Paderborn': 'Zetac – Digital studio from Paderborn',
    'Wir sind Zetac, ein kleines Digitalstudio aus Paderborn. Wir bauen Apps, Onlineshops und Social-Media-Auftritte für Unternehmen.':
      'We are Zetac, a small digital studio from Paderborn, Germany. We build apps, online shops and social media presences for businesses.',
    'Individuelle Apps.': 'Custom apps.',
    'E-Commerce von A bis Z.': 'E\u2011commerce from A\u00a0to\u00a0Z.',
    'Social Media mit Konzept.': 'Social media with a plan.',
    'Von Design und technischer Umsetzung Ihres Onlineshops über maßgeschneiderte Apps bis zu Social-Media-Inhalten und Kampagnen – wir begleiten Ihr Unternehmen von der Idee bis zum Start.':
      'From the design and build of your online shop to tailor-made apps, social media content and campaigns – we support your business from the first idea to launch.',
    'Leistungen entdecken': 'Explore our services',
    'Alle Leistungen': 'All services',
    'Individuelle App-Entwicklung': 'Custom app development',
    'Apps für Web und Smartphone, die genau zu Ihren Abläufen passen – vom ersten Entwurf bis zum Launch und darüber hinaus.':
      'Apps for web and mobile that fit the way you work – from the first draft to launch and beyond.',
    'Zum Beispiel: Buchungssysteme, interne Tools, Kunden-Apps': 'For example: booking systems, internal tools, customer apps',
    'Onlineshops, die schnell laden, sich leicht pflegen lassen und bei Google gefunden werden.':
      'Online shops that load fast, are easy to maintain and get found on Google.',
    'Zum Beispiel: Shop-Aufbau, Produktseiten, lokale Suchmaschinenoptimierung': 'For example: shop setup, product pages, local search engine optimisation',
    'Social Media für Unternehmen': 'Social media for businesses',
    'Auftritte auf Instagram und Co., die zu Ihrem Unternehmen passen – Konzept, Inhalte und regelmäßige Betreuung.':
      'A presence on Instagram and other platforms that suits your business – strategy, content and ongoing management.',
    'Zum Beispiel: Content-Planung, Beiträge, Kanalbetreuung': 'For example: content planning, posts, channel management',
    'Machen Sie mehr aus Ihrer': 'Make more of your',
    'Idee.': 'idea.',
    'Wir entwickeln Apps und Onlineshops und betreuen Ihren Social-Media-Auftritt.':
      'We develop apps and online shops and manage your social media presence.',
    'Ausgewählte Projekte': 'Selected projects',
    'Eine App, die zu Ihrem Unternehmen passt.': 'An app that fits your business.',
    'Von der Onlinebuchung bis zum internen Aufgabenplaner: Wir entwickeln Apps für die Abläufe, die Ihr Team und Ihre Kunden täglich nutzen.':
      'From online booking to an internal task planner: we develop apps for the processes your team and your customers use every day.',
    'Zeiterfassung': 'Time tracking',
    'Kommunikation': 'Communication',
    'Verkaufsverwaltung': 'Sales management',
    'Lagerverwaltung': 'Inventory management',
    'App-Projekte ansehen': 'View app projects',
    'Einblicke in unsere Apps': 'A look inside our apps',
    'ZeitTrack: Dashboard mit Arbeits-Timer und Sitzungen von heute': 'ZeitTrack: dashboard with work timer and today’s sessions',
    'Verkaufsverwaltung: Märkte auswählen und als PDF exportieren': 'Sales management: select markets and export them as PDF',
    'Kommunikationsplattform: Benachrichtigungen und Kontakte': 'Communication platform: notifications and contacts',
    'StockFlow: Lagerübersicht mit Produkten und aktuellem Bestand': 'StockFlow: inventory overview with products and current stock',
    'Ein neuer Auftritt für den Onlineshop.': 'A new look for the online shop.',
    'Ziehen Sie den Regler nach links oder rechts, um Vorher und Nachher zu vergleichen.':
      'Drag the slider left or right to compare before and after.',
    'Vorher': 'Before',
    'Nachher': 'After',
    'Nachher: neuer Onlineshop von Perfekt Pfannen mit dunklem Pfannen-Hero': 'After: the new Perfekt Pfannen online shop with a dark frying-pan hero',
    'Vorher: alte blaue Website von Perfekt Pfannen': 'Before: the old blue Perfekt Pfannen website',
    'Die Produktseite im Vergleich.': 'The product page, before and after.',
    'Nachher: neue Produktseite der Bratpfanne mit Größenwahl und Deckeloptionen': 'After: the new frying pan product page with size selection and lid options',
    'Vorher: alte Produktseite der Bratpfanne mit Seitenleiste und Preistabelle': 'Before: the old frying pan product page with sidebar and price table',
    'Unser Team': 'Our team',
    'Beispielfoto': 'Sample photo',
    'Beispielfoto: Team bei der Arbeit an Laptops': 'Sample photo: team working on laptops',
    'Die Menschen hinter Zetac.': 'The people behind Zetac.',
    'Wir sind ein Digitalstudio aus Paderborn und entwickeln individuelle Apps und Onlineshops.':
      'We are a digital studio from Paderborn and develop custom apps and online shops.',
    'Bei uns sprechen Sie direkt mit den Menschen, die Ihr Projekt umsetzen.':
      'With us, you talk directly to the people who build your project.',
    'Lernen Sie uns kennen': 'Get to know us',
    'Sie haben ein Projekt im Kopf?': 'Have a project in mind?',

    // ---------- About (about.html) ----------
    'Über uns – Zetac': 'About us – Zetac',
    'Die Menschen hinter Zetac: ein Digitalstudio aus Paderborn für individuelle Apps, Onlineshops und Social Media.':
      'The people behind Zetac: a digital studio from Paderborn for custom apps, online shops and social media.',
    'Wir sind ein Digitalstudio aus Paderborn. Wir entwickeln individuelle Apps und Onlineshops und betreuen Social-Media-Auftritte für Unternehmen.':
      'We are a digital studio from Paderborn. We develop custom apps and online shops and manage social media presences for businesses.',
    'Teamfoto': 'Team photo',
    'Teamfoto folgt': 'Team photo coming soon',
    'Das Team': 'The team',
    'Porträt von Bedirhan Inanli': 'Portrait of Bedirhan Inanli',
    'Porträt von Ahmet Hakan Düger': 'Portrait of Ahmet Hakan Düger',
    'Porträt von Burak Özdemir': 'Portrait of Burak Özdemir',
    'Gründer ·': 'Founder ·',
    'Mitgründer ·': 'Co-founder ·',
    'Frontend-Entwicklung,': 'Front-end development,',
    'Design & Kundenbetreuung': 'design & client relations',
    'Mitgründer · Technische Entwicklung & Umsetzung': 'Co-founder · Technical development & implementation',
    'Social-Media-Management': 'Social media management',
    'Bedirhan verantwortet die Frontend-Entwicklung und das Design unserer Websites und Apps. Als direkter Ansprechpartner begleitet er unsere Kunden von der ersten Idee bis zum Start und übersetzt ihre Anforderungen in durchdachte, benutzerfreundliche Lösungen.':
      'Bedirhan is responsible for the front-end development and design of our websites and apps. As our clients’ direct point of contact, he guides them from the first idea to launch and turns their requirements into well-thought-out, user-friendly solutions.',
    'Ahmet verantwortet die technische Entwicklung und Umsetzung unserer Projekte. Er kümmert sich um die Funktionalität, die Integration von Systemen und eine zuverlässige technische Grundlage für unsere Websites und Apps.':
      'Ahmet is responsible for the technical development and implementation of our projects. He takes care of functionality, system integration and a reliable technical foundation for our websites and apps.',
    'Burak verantwortet die Planung und Betreuung der Social-Media-Auftritte unserer Kunden. Er entwickelt passende Inhalte für Posts, Reels und Stories und sorgt für einen regelmäßigen, professionellen Auftritt, der zum jeweiligen Unternehmen passt.':
      'Burak is responsible for planning and managing our clients’ social media presence. He creates content for posts, reels and stories and ensures a consistent, professional presence that suits each business.',

    // ---------- Contact (contact.html) + form messages (site.js) ----------
    'Kontakt – Zetac': 'Contact – Zetac',
    'Schreiben Sie uns: info@zetac.de': 'Write to us: info@zetac.de',
    'Lassen Sie uns über Ihr Projekt sprechen.': 'Let’s talk about your project.',
    'Hinterlassen Sie Ihre Kontaktdaten und erzählen Sie uns kurz von Ihrem Vorhaben. Wir melden uns persönlich bei Ihnen.':
      'Leave your contact details and tell us briefly about your plans. We will get back to you personally.',
    '(Instagram, öffnet in neuem Tab)': '(Instagram, opens in a new tab)',
    'Ihr Projekt beginnt hier.': 'Your project starts here.',
    'Unternehmen': 'Company',
    'E-Mail-Adresse': 'Email address',
    'Telefonnummer': 'Phone number',
    'Ihre Nachricht': 'Your message',
    'Informationen zur Verarbeitung Ihrer Daten finden Sie in unserer': 'For information on how we process your data, please see our',
    'Datenschutzerklärung': 'privacy policy',
    'Anfrage senden': 'Send enquiry',
    'Wird gesendet …': 'Sending …',
    'Bitte geben Sie Ihren Namen ein.': 'Please enter your name.',
    'Bitte geben Sie Ihren vollständigen Namen ein.': 'Please enter your full name.',
    'Bitte geben Sie Ihre E-Mail-Adresse ein.': 'Please enter your email address.',
    'Bitte geben Sie eine gültige E-Mail-Adresse ein, z. B. name@firma.de.': 'Please enter a valid email address, e.g. name@company.com.',
    'Bitte geben Sie Ihre Telefonnummer ein.': 'Please enter your phone number.',
    'Bitte geben Sie eine gültige Telefonnummer ein (Ziffern, Leerzeichen sowie + - / und Klammern).':
      'Please enter a valid phone number (digits, spaces, + - / and brackets).',
    'Ihre Nachricht ist zu lang (höchstens 5.000 Zeichen).': 'Your message is too long (5,000 characters at most).',
    'Bitte prüfen Sie das markierte Feld.': 'Please check the highlighted field.',
    'Vielen Dank für Ihre Anfrage!': 'Thank you for your enquiry!',
    'Sie ist bei uns eingegangen. Wir melden uns so bald wie möglich persönlich bei Ihnen.':
      'We have received it and will get back to you personally as soon as possible.',
    'Ihre Anfrage wird gesendet …': 'Sending your enquiry …',
    // Error messages: the e-mail link and the final full stop follow as separate parts.
    'Sie haben in kurzer Zeit mehrere Anfragen gesendet. Bitte versuchen Sie es in einigen Minuten erneut oder schreiben Sie uns direkt an':
      'You have sent several enquiries in a short time. Please try again in a few minutes or email us directly at',
    'Einige Angaben konnten nicht verarbeitet werden. Bitte prüfen Sie Ihre Eingaben oder schreiben Sie uns direkt an':
      'Some of your details could not be processed. Please check your entries or email us directly at',
    'Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie uns direkt an':
      'Unfortunately, your enquiry could not be sent. Please try again later or email us directly at',
    'Ihre Anfrage konnte nicht gesendet werden – bitte prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut oder schreiben Sie uns direkt an':
      'Your enquiry could not be sent – please check your internet connection and try again, or email us directly at',

    // ---------- Services (services.html) ----------
    'Leistungen – Zetac': 'Services – Zetac',
    'Individuelle App-Entwicklung, Onlineshops & Google-SEO und Social Media für Unternehmen.':
      'Custom app development, online shops & Google SEO and social media for businesses.',
    'Wir entwickeln Apps für Ihre Kunden und Ihr Team. Von der Onlinebuchung bis zum internen Werkzeug.':
      'We develop apps for your customers and your team. From online booking to internal tools.',
    'Mehr erfahren': 'Learn more',
    ': Individuelle App-Entwicklung': ': Custom app development',
    ': Onlineshops & Google-SEO': ': Online shops & Google SEO',
    ': Social Media für Unternehmen': ': Social media for businesses',
    'Wir erstellen Ihren Onlineshop und helfen, Ihre Produkte bei Google besser auffindbar zu machen.':
      'We build your online shop and help your products get found more easily on Google.',
    'Wir planen Inhalte, erstellen Beiträge und betreuen Ihre Social-Media-Kanäle.':
      'We plan content, create posts and manage your social media channels.',
    'Ihr Sortiment verdient einen eigenen Onlineshop.': 'Your products deserve an online shop of their own.',
    'Wir bauen Ihren Shop und helfen, Ihre Produkte bei Google sichtbar zu machen.':
      'We build your shop and help make your products visible on Google.',
    'Shop-Projekt besprechen': 'Discuss your shop project',
    'Ihre Idee. Eine App, die zu Ihnen passt.': 'Your idea. An app that fits you.',
    'Wir entwickeln Apps, mit denen Ihre Kunden buchen und Ihr Team den Überblick behält.':
      'We develop apps that let your customers make bookings and keep your team on top of things.',
    'App-Projekt besprechen': 'Discuss your app project',
    'Frau im hellblauen Hemd an einem Holztisch vor einer Backsteinwand; vorne ein Laptop mit einer Onlineshop-Produktseite: Sneaker Court 01 für 89,00 €, Größenauswahl und Button „In den Warenkorb“':
      'Woman in a light blue shirt at a wooden table in front of a brick wall; in the foreground a laptop showing an online shop product page: Sneaker Court 01 for €89.00, size selection and an “Add to cart” button',
    'Person im blau gemusterten Hemd mit Smartphone, von hinten gesehen; davor ein großes Smartphone mit einer Buchungs-App: „Platz buchen“ mit freien Zeiten für Padel und Tennis und dem Button „Termin wählen“':
      'Person in a blue patterned shirt holding a smartphone, seen from behind; in front, a large smartphone with a booking app: “Book a court” with available times for padel and tennis and a “Choose a time” button',

    // ---------- Service: app development ----------
    'Individuelle App-Entwicklung – Leistungen – Zetac': 'Custom app development – Services – Zetac',
    'Individuelle App-Entwicklung von Zetac: Apps für Ihr Unternehmen, Ihr Team oder Ihre Kunden – intern genutzt oder öffentlich verfügbar.':
      'Custom app development by Zetac: apps for your business, your team or your customers – for internal use or publicly available.',
    'Eine App, die zu Ihren Abläufen passt.': 'An app that fits the way you work.',
    'Für Ihr Unternehmen, Ihr Team oder Ihre Kunden – individuell entwickelt und passend eingesetzt.':
      'For your business, your team or your customers – custom-built and put to work where it fits.',
    'App-Idee besprechen': 'Discuss your app idea',
    'Zwei Smartphones auf Steinsockeln mit den Apps ZeitTrack (laufender Arbeits-Timer) und StockFlow (Lagerübersicht)':
      'Two smartphones on stone pedestals showing the apps ZeitTrack (running work timer) and StockFlow (inventory overview)',
    'Intern genutzt. Oder öffentlich verfügbar.': 'For internal use. Or publicly available.',
    'Interne Anwendungen': 'Internal applications',
    'Zugriff nur für Sie und berechtigte Mitarbeitende. Auf Wunsch mit bestehenden Systemen verbunden.':
      'Access only for you and authorised staff. Connected to your existing systems if required.',
    'Apps für Ihre Kunden': 'Apps for your customers',
    'Öffentlich nutzbare Anwendungen mit begleiteter Veröffentlichung im App Store und bei Google Play.':
      'Public apps, with our support for publishing them on the App Store and Google Play.',
    'Ablauf': 'How it works',
    'Idee verstehen': 'Understand the idea',
    'Wir besprechen Ihre Anforderungen, Ziele und Abläufe.': 'We discuss your requirements, goals and processes.',
    'Individuell entwickeln': 'Custom development',
    'Wir konzipieren, gestalten und entwickeln eine App, die zu Ihrem Vorhaben passt.':
      'We plan, design and develop an app that fits your project.',
    'Testen & veröffentlichen': 'Test & publish',
    'Wir testen die Anwendung gemeinsam und begleiten die Bereitstellung – intern oder bei Bedarf in den App Stores.':
      'We test the app together and support the rollout – internally or, if needed, in the app stores.',
    'Unsere Apps ansehen': 'View our apps',
    'Sie haben eine App-Idee?': 'Have an idea for an app?',
    'Lassen Sie uns darüber sprechen und die passende Lösung entwickeln.': 'Let’s talk about it and develop the right solution.',

    // ---------- Service: online shops & SEO ----------
    'Onlineshops & SEO – Leistungen – Zetac': 'Online shops & SEO – Services – Zetac',
    'Onlineshops & SEO von Zetac: Konzeption, Design, Entwicklung und Suchmaschinenoptimierung – von der Idee bis zum Start.':
      'Online shops & SEO by Zetac: concept, design, development and search engine optimisation – from the idea to launch.',
    'Onlineshops & SEO': 'Online shops & SEO',
    'Ihr Onlineshop. Von der Idee bis zum Start.': 'Your online shop. From the idea to launch.',
    'Sie erzählen uns, was Sie vorhaben. Wir übernehmen Konzeption, Design, Entwicklung und SEO.':
      'You tell us what you have in mind. We take care of concept, design, development and SEO.',
    'Laptop und Smartphone auf einem Holztisch, beide mit der Startseite eines von uns umgesetzten Onlineshops für Kochgeschirr':
      'Laptop and smartphone on a wooden table, both showing the homepage of a cookware online shop we built',
    'Sie haben die Idee. Wir kümmern uns um die Umsetzung.': 'You have the idea. We take care of the rest.',
    'Wünsche besprechen': 'Discuss your wishes',
    'Wir klären Ihre Ziele, Anforderungen und alles, was Ihnen wichtig ist.': 'We clarify your goals, requirements and everything that matters to you.',
    'Shop gestalten & entwickeln': 'Design & build the shop',
    'Wir erstellen ein passendes Design und setzen Ihren Onlineshop technisch um.':
      'We create a design that suits you and build your online shop.',
    'Mit SEO online gehen': 'Go live with SEO',
    'Wir bereiten Ihren Shop suchmaschinenfreundlich vor und bringen ihn live.':
      'We make your shop search-engine-friendly and take it live.',
    'Unsere Leistungen für Ihren Onlineshop': 'Our services for your online shop',
    'Individuelles Shop-Design': 'Custom shop design',
    'Ein Design, das zu Ihrem Unternehmen und Ihren Produkten passt.': 'A design that suits your business and your products.',
    'Technische Einrichtung': 'Technical setup',
    'Wir richten Ihren Onlineshop vollständig und zuverlässig ein.': 'We set up your online shop completely and reliably.',
    'Produkte & Kaufprozess': 'Products & checkout process',
    'Wir pflegen Ihre Produkte ein und gestalten einen einfachen, sicheren Bestellprozess.':
      'We add your products and design a simple, secure ordering process.',
    'Suchmaschinenoptimierung': 'Search engine optimisation',
    'Wir optimieren Ihren Shop für eine bessere Auffindbarkeit in Suchmaschinen.':
      'We optimise your shop so it is easier to find in search engines.',
    'Bereit für Ihren eigenen Onlineshop?': 'Ready for your own online shop?',

    // ---------- Service: social media ----------
    'Social Media für Unternehmen – Leistungen – Zetac': 'Social media for businesses – Services – Zetac',
    'Social Media für Unternehmen von Zetac: Posts, Reels und Stories, die zu Ihrem Unternehmen passen – geplant, gestaltet und veröffentlicht.':
      'Social media for businesses by Zetac: posts, reels and stories that suit your business – planned, designed and published.',
    'Ihr Unternehmen. Regelmäßig sichtbar.': 'Your business. Consistently visible.',
    'Wir erstellen Posts, Reels und Stories, die zu Ihrem Unternehmen passen.':
      'We create posts, reels and stories that suit your business.',
    'Social Media besprechen': 'Discuss social media',
    'Plattformen': 'Platforms',
    'Inhalte mit einem klaren Plan.': 'Content with a clear plan.',
    'Aussagekräftige Beiträge mit relevanten Themen für Ihre Zielgruppe.': 'Meaningful posts on topics that matter to your audience.',
    'Kurze Videos, die Ihr Unternehmen, Ihre Produkte oder Ihre Leistungen zeigen.':
      'Short videos that showcase your business, your products or your services.',
    'Aktuelle Einblicke, Aktionen und kurze Updates aus Ihrem Unternehmen.':
      'Behind-the-scenes moments, promotions and quick updates from your business.',
    'Unsere Leistungen': 'Our services',
    'Content-Planung': 'Content planning',
    'Gestaltung & Produktion': 'Design & production',
    'Regelmäßige Veröffentlichung': 'Regular publishing',
    'Kampagnen nach Bedarf': 'Campaigns as needed',
    'So läuft die Zusammenarbeit ab.': 'How we work together.',
    'Abstimmen': 'Align',
    'Gemeinsam legen wir Themen, Formate und Schwerpunkte fest.': 'Together, we define topics, formats and priorities.',
    'Erstellen': 'Create',
    'Wir gestalten die passenden Inhalte für Ihre Kanäle.': 'We design the right content for your channels.',
    'Veröffentlichen': 'Publish',
    'Nach Ihrer Freigabe veröffentlichen wir die Inhalte zum vereinbarten Zeitpunkt.':
      'Once you approve, we publish the content at the agreed time.',
    'Lassen Sie uns Ihre Social-Media-Präsenz stärken.': 'Let’s strengthen your social media presence.',
    'Gemeinsam entwickeln wir einen passenden Auftritt für Ihr Unternehmen.': 'Together, we develop the right presence for your business.',

    // ---------- Projects overview (projekte.html) ----------
    'Projekte – Zetac': 'Projects – Zetac',
    'Eine Auswahl der Projekte von Zetac.': 'A selection of projects by Zetac.',
    'Kontakt aufnehmen': 'Get in touch',
    'Projektkategorien': 'Project categories',
    'Individuelle Anwendungen für Web und Smartphone.': 'Custom applications for web and mobile.',
    'Einblicke in die Websites und Onlineshops, die wir umsetzen.': 'A look at the websites and online shops we build.',
    'Von der Idee bis zum Start.': 'From the idea to launch.',
    'Kennenlernen': 'Get to know each other',
    'Wir sprechen über Ihre Idee und klären, was Sie erreichen möchten.': 'We talk about your idea and clarify what you want to achieve.',
    'Entwerfen': 'Design',
    'Sie sehen einen ersten Entwurf und geben Feedback, bevor wir ihn umsetzen.': 'You see a first draft and give feedback before we build it.',
    'Umsetzen & starten': 'Build & launch',
    'Wir bauen, testen und stimmen den Start mit Ihnen ab.': 'We build, test and plan the launch with you.',
    'Produkte, Bestände und Lagerbewegungen übersichtlich verwalten.': 'Manage products, stock levels and stock movements at a glance.',
    'Arbeitszeiten einfach erfassen und laufende Sitzungen im Blick behalten.': 'Track working hours easily and keep an eye on running sessions.',
    'Kommunikationsplattform': 'Communication platform',
    'Nachrichten und Kontakte für die Zusammenarbeit an einem Ort bündeln.': 'Bring messages and contacts for collaboration together in one place.',
    'Markt- & Verkaufsverwaltung': 'Market & sales management',
    'Märkte, Produkte und Verkäufe zentral organisieren und verwalten.': 'Organise and manage markets, products and sales in one place.',
    'Onlineshop': 'Online shop',
    'Ein Onlineshop, den wir für einen Kunden umgesetzt haben.': 'An online shop we built for a client.',
    // Carousel slide labels (also shown as lightbox captions)
    'Startseite': 'Homepage',
    'Kollektion': 'Collection',
    'Warenkorb': 'Cart',
    'Kasse': 'Checkout',
    'Produkt': 'Product',
    'Größe und Deckel': 'Size and lid',
    'Produktdetails': 'Product details',
    'Empfehlungen': 'Recommendations',
    'Übersicht': 'Overview',
    'Produkte': 'Products',
    'Lagerbewegungen': 'Stock movements',
    'Laufender Timer': 'Running timer',
    'Anmeldung': 'Sign-in',
    'Kontakte': 'Contacts',
    'Mein Kalender': 'My calendar',
    'Ausgaben': 'Expenses',
    // Screenshot descriptions
    'StockFlow: Produktverwaltung mit Produktkatalog, PDF-Export und Produkttabelle': 'StockFlow: product management with product catalogue, PDF export and product table',
    'StockFlow: Übersicht mit Produkten gesamt, aktuellem Bestand und letzten Lagerbewegungen': 'StockFlow: overview with total products, current stock and recent stock movements',
    'ZeitTrack: Dashboard mit Arbeits-Timer und abgeschlossenen Sitzungen': 'ZeitTrack: dashboard with work timer and completed sessions',
    'ZeitTrack: laufender Timer mit aktueller Arbeitszeit, Pause und Stopp': 'ZeitTrack: running timer with current working time, pause and stop',
    'Kommunikationsplattform: Anmeldung mit E-Mail-Adresse und Passwort': 'Communication platform: sign-in with email address and password',
    'Markt- & Verkaufsverwaltung: Kasse mit Marktauswahl, Zeitraumfiltern und PDF-Export je Markt': 'Market & sales management: register with market selection, date filters and PDF export per market',
    'Markt- & Verkaufsverwaltung: Produktverwaltung mit Verkaufs- und Einkaufspreis': 'Market & sales management: product management with selling and purchase prices',
    'Startseite des Onlineshops: Hero „Flexibel auf jedem Herd – schnell auf Temperatur“ mit Pfanne auf dem Induktionsfeld':
      'Online shop homepage: hero “Flexibel auf jedem Herd – schnell auf Temperatur” (works on any hob, heats up fast) with a pan on an induction hob',
    'Kollektionsseite des Onlineshops: Kategorien Bratpfanne, Hochrandpfanne, Eckig und Wok':
      'Online shop collection page: categories frying pan, deep pan, square and wok',
    'Warenkorb des Onlineshops: Bratpfanne 20 cm, Menge, Bestellübersicht und Button „Weiter zur Kasse“':
      'Online shop cart: 20 cm frying pan, quantity, order summary and a “Proceed to checkout” button',
    'Kasse des Onlineshops: Express-Kasse, Kontakt- und Lieferadresse sowie Bestellübersicht':
      'Online shop checkout: express checkout, contact and delivery address, and order summary',

    // ---------- Our apps (projekte-apps.html) ----------
    'Unsere Apps – Projekte – Zetac': 'Our apps – Projects – Zetac',
    'Unsere Apps: StockFlow, ZeitTrack, Kommunikationsplattform sowie Markt- & Verkaufsverwaltung – individuelle Lösungen für den Arbeitsalltag.':
      'Our apps: StockFlow, ZeitTrack, Communication platform and Market & sales management – custom solutions for everyday work.',
    'Individuelle Lösungen für den Arbeitsalltag.': 'Custom solutions for everyday work.',
    'Ihr Lager. Klar organisiert.': 'Your inventory. Clearly organised.',
    'Bestände': 'Stock levels',
    'StockFlow bündelt Produkte, Bestände und Lagerbewegungen an einem Ort. Unternehmen können ihren Produktkatalog pflegen, Bestandsänderungen erfassen und Lageraktivitäten nachvollziehen. Eine zentrale Übersicht erleichtert den täglichen Umgang mit Waren und Beständen.':
      'StockFlow brings products, stock levels and stock movements together in one place. Businesses can maintain their product catalogue, record stock changes and track warehouse activity. A central overview makes day-to-day handling of goods and stock easier.',
    'StockFlow: Lagerbewegungen mit neuer Buchung – Produkt, aktueller Bestand, Wareneingang oder Warenausgang, Menge und Buchungsdatum':
      'StockFlow: stock movements with a new entry – product, current stock, goods in or goods out, quantity and entry date',
    'Arbeitszeiten einfach im Blick.': 'Working hours at a glance.',
    'Arbeitssitzungen': 'Work sessions',
    'Zeitübersicht': 'Time overview',
    'Mit ZeitTrack lassen sich Arbeitszeiten per Timer oder manuell erfassen. Arbeitssitzungen können gestartet, pausiert und beendet werden. Abgeschlossene Sitzungen und erfasste Zeiten werden übersichtlich dargestellt.':
      'With ZeitTrack, working hours can be recorded with a timer or manually. Work sessions can be started, paused and ended. Completed sessions and recorded times are displayed clearly.',
    'ZeitTrack: Anmeldung mit E-Mail und Passwort': 'ZeitTrack: sign-in with email and password',
    'Admin Dashboard': 'Admin dashboard',
    'ZeitTrack: Admin Dashboard mit aktiven Mitarbeitern, Stunden heute und diese Woche sowie Stunden pro Mitarbeiter und Baustelle':
      'ZeitTrack: admin dashboard with active employees, hours today and this week, and hours per employee and site',
    'Nachrichten und Kontakte an einem Ort.': 'Messages and contacts in one place.',
    'Nachrichten': 'Messages',
    'Benachrichtigungen': 'Notifications',
    'Die Kommunikationsplattform bündelt Nachrichten, Kontakte und Benachrichtigungen in einer übersichtlichen Anwendung. Nutzer können sich anmelden und auf ihre Kontakte und den persönlichen Austausch zugreifen.':
      'The communication platform brings messages, contacts and notifications together in one clear application. Users can sign in and access their contacts and personal conversations.',
    'Kommunikationsplattform: Mein Kalender mit Monatsansicht September 2026, freien und belegten Tagen sowie Zeit eintragen':
      'Communication platform: My calendar with a monthly view of September 2026, free and booked days, and time entry',
    'Märkte und Verkäufe zentral verwalten.': 'Manage markets and sales in one place.',
    'Märkte': 'Markets',
    'Verkäufe': 'Sales',
    'Die Anwendung unterstützt die Organisation von Märkten, Produkten, Verkäufen und Ausgaben. Markttermine lassen sich auswählen und zugehörige Informationen zentral verwalten. So bleiben die verschiedenen Bereiche des Verkaufsalltags übersichtlich zusammengeführt.':
      'The app helps organise markets, products, sales and expenses. Market dates can be selected and the related information managed in one place, so every part of day-to-day selling stays clearly organised.',
    'Markt- & Verkaufsverwaltung: Ausgaben erfassen mit Betrag, Kategorie und Markt sowie Liste der Ausgaben je Markt':
      'Market & sales management: recording expenses with amount, category and market, plus a list of expenses per market',
    'Markt- & Verkaufsverwaltung Logo': 'Market & sales management logo',
    'Eine App für Ihr Unternehmen?': 'An app for your business?',

    // ---------- Web projects (projekte-web.html) ----------
    'Unsere Webprojekte – Projekte – Zetac': 'Our web projects – Projects – Zetac',
    'Webprojekte': 'Web projects',
    'Ein Onlineshop, den wir umgesetzt haben.': 'An online shop we built.',
    'Klare Struktur. Übersichtliche Produkte. Auf jedem Gerät.': 'Clear structure. Well-presented products. On every device.',
    'Webdesign': 'Web design',
    'Startseite des Onlineshops: Navigation und Hero „Mehr Freude am Kochen.“ mit Bratpfanne':
      'Online shop homepage: navigation and hero “Mehr Freude am Kochen.” (more joy in cooking) with a frying pan',
    'Projektumfang': 'Project scope',
    'Was wir umgesetzt haben.': 'What we delivered.',
    'Von der Gestaltung bis zu automatisierten Abläufen.': 'From design to automated workflows.',
    'Shop-Aufbau': 'Shop setup',
    'Konzeption und Umsetzung eines modernen Onlineshops für Kochgeschirr.': 'Concept and build of a modern online shop for cookware.',
    'Produktseiten': 'Product pages',
    'Klare Produktinformationen und eine übersichtliche Darstellung des Sortiments.': 'Clear product information and a well-organised presentation of the range.',
    'Mobile Ansicht': 'Mobile view',
    'Optimierte Darstellung und einfache Bedienung auf Smartphones.': 'Optimised layout and easy navigation on smartphones.',
    'Struktur, Inhalte und technische Grundlagen für eine bessere Auffindbarkeit.': 'Structure, content and technical foundations for better visibility in search.',
    'Zielgruppenanalyse': 'Target audience analysis',
    'Kundengruppen und Bedürfnisse als Grundlage für Inhalte und Ansprache.': 'Customer groups and their needs as the basis for content and messaging.',
    'Nutzerführung & Kaufprozess': 'User journey & checkout',
    'Vom passenden Produkt bis zum unkomplizierten Bestellabschluss.': 'From finding the right product to a hassle-free checkout.',
    'E-Mail-Marketing': 'Email marketing',
    'Automatisierte Informationen zu Angeboten und neuen Produkten für angemeldete Kunden.': 'Automated updates on offers and new products for subscribed customers.',
    'Shop-Automatisierung': 'Shop automation',
    'Automatisierte Abläufe für wiederkehrende Aufgaben und Kundenkommunikation.': 'Automated workflows for recurring tasks and customer communication.',
    'Vom ersten Eindruck bis zur Produktauswahl.': 'From first impression to product selection.',
    'Mobile Ansichten des Onlineshops': 'Mobile views of the online shop',
    'Mobile Screenshots, mit Pfeiltasten wechseln': 'Mobile screenshots, use the arrow keys to browse',
    'Startseite mobil: Hero „Mehr Freude am Kochen.“ mit Bratpfanne': 'Mobile homepage: hero “Mehr Freude am Kochen.” (more joy in cooking) with a frying pan',
    'Produktseite mobil: Bratpfanne mit Bildergalerie und Vorschaubildern': 'Mobile product page: frying pan with image gallery and thumbnails',
    'Produktseite mobil: Preis, Größenwahl und Deckeloptionen': 'Mobile product page: price, size selection and lid options',
    'Warenkorb mobil: Bratpfanne 20 cm, Menge und Preis': 'Mobile cart: 20 cm frying pan, quantity and price',
    'Kasse mobil: Bestellübersicht mit Zwischensumme und Gesamtsumme': 'Mobile checkout: order summary with subtotal and total',
    'Vorherige mobile Ansicht': 'Previous mobile view',
    'Mobile Ansicht wählen': 'Choose mobile view',
    'Nächste mobile Ansicht': 'Next mobile view',
    'Desktop-Ansichten des Onlineshops': 'Desktop views of the online shop',
    'Desktop-Screenshots, mit Pfeiltasten wechseln': 'Desktop screenshots, use the arrow keys to browse',
    'Produktseite der Bratpfanne: technische Daten, Größen- und Deckelwahl, Warenkorb sowie Apple Pay und Google Pay':
      'Frying pan product page: technical details, size and lid selection, cart, plus Apple Pay and Google Pay',
    'Produktempfehlungen „Das könnte Ihnen gefallen“: Light Flachpfanne, Grillpfanne eckig, Bratpfanne eckig und Hochrandpfanne':
      'Product recommendations “Das könnte Ihnen gefallen” (you might also like): Light shallow pan, square grill pan, square frying pan and deep pan',

    // ---------- Social media campaigns (projekte-social-media.html) ----------
    'Unsere Social-Media-Kampagnen – Projekte – Zetac': 'Our social media campaigns – Projects – Zetac',
    'Hier zeigen wir künftig ausgewählte Kampagnen.': 'Selected campaigns will be shown here soon.',
    'Unsere Social-Media-Kampagnen': 'Our social media campaigns',

    // ---------- App detail pages (projects/app-0*.html) ----------
    'StockFlow – Projekte – Zetac': 'StockFlow – Projects – Zetac',
    'StockFlow: Produkte, Bestände und Lagerbewegungen übersichtlich verwalten.': 'StockFlow: manage products, stock levels and stock movements at a glance.',
    'Bestand': 'Stock',
    'Produkte gesamt, aktueller Bestand und die letzten Lagerbewegungen auf einen Blick.': 'Total products, current stock and the latest stock movements at a glance.',
    'Produktkatalog mit Preisen, PDF-Export und Bearbeitung.': 'Product catalogue with prices, PDF export and editing.',
    'StockFlow: Übersicht mit Produkten gesamt (34), aktuellem Bestand (1.201 Einheiten) und Schaltflächen zum Hinzufügen, Buchen und PDF-Export':
      'StockFlow: overview with total products (34), current stock (1,201 units) and buttons for adding, booking and PDF export',
    'StockFlow: Produktverwaltung mit Produktkatalog, Datumsauswahl, PDF-Export und Produkttabelle':
      'StockFlow: product management with product catalogue, date selection, PDF export and product table',
    'ZeitTrack – Projekte – Zetac': 'ZeitTrack – Projects – Zetac',
    'ZeitTrack: Arbeitszeiten einfach erfassen und laufende Sitzungen im Blick behalten.': 'ZeitTrack: track working hours easily and keep an eye on running sessions.',
    'Sitzungen': 'Sessions',
    'Arbeits-Timer mit der Timer-Zeit von heute und den abgeschlossenen Sitzungen.': 'Work timer with today’s tracked time and completed sessions.',
    'Aktuelle Arbeitszeit einer laufenden Sitzung, mit Pause und Stopp.': 'Current working time of a running session, with pause and stop.',
    'ZeitTrack: Dashboard mit Arbeits-Timer, Schaltfläche „Neue Sitzung starten“ und abgeschlossenen Sitzungen von heute':
      'ZeitTrack: dashboard with work timer, a “Start new session” button and today’s completed sessions',
    'ZeitTrack: laufender Arbeits-Timer (Sitzung 3) mit aktueller Arbeitszeit, Pause- und Stopp-Schaltfläche und Segmenten':
      'ZeitTrack: running work timer (session 3) with current working time, pause and stop buttons, and segments',
    'Kommunikationsplattform – Projekte – Zetac': 'Communication platform – Projects – Zetac',
    'Kommunikationsplattform: Nachrichten und Kontakte für die Zusammenarbeit an einem Ort bündeln.': 'Communication platform: bring messages and contacts for collaboration together in one place.',
    'Anmeldung mit E-Mail-Adresse und Passwort, um auf die eigenen Nachrichten zuzugreifen.': 'Sign in with email address and password to access your own messages.',
    'Benachrichtigungen und Kontakte mit der jeweils letzten Nachricht.': 'Notifications and contacts, each with the latest message.',
    'Kommunikationsplattform: Anmeldeseite „Willkommen zurück“ mit E-Mail-Adresse, Passwort und Schaltfläche „Anmelden“':
      'Communication platform: “Welcome back” sign-in page with email address, password and a “Sign in” button',
    'Kommunikationsplattform: Startansicht mit Benachrichtigungen und Kontaktliste': 'Communication platform: start screen with notifications and contact list',
    'Markt- & Verkaufsverwaltung – Projekte – Zetac': 'Market & sales management – Projects – Zetac',
    'Markt- & Verkaufsverwaltung: Märkte, Produkte und Verkäufe zentral organisieren und verwalten.': 'Market & sales management: organise and manage markets, products and sales in one place.',
    'Markt wählen, nach Zeitraum filtern und Märkte als PDF exportieren.': 'Select a market, filter by date range and export markets as PDF.',
    'Produkte mit Verkaufs- und Einkaufspreis anlegen, bearbeiten und löschen.': 'Create, edit and delete products with selling and purchase prices.',
    'Alle Apps ansehen': 'View all apps',
    'Onlineshop – Projekte – Zetac': 'Online shop – Projects – Zetac',
    'Projekt Onlineshop von Zetac.': 'Online shop project by Zetac.'
  },

  contexts: {
    // Inside the Markt- & Verkaufsverwaltung app, "Kasse" is the sales register tab.
    app: {
      'Kasse': 'Register'
    }
  },

  patterns: [
    [/^(\d+) von (\d+): (.+)$/, '$1 of $2: {3}'],
    [/^Vergrößern: (.+)$/, 'Enlarge: {1}'],
    [/^(.+), vergrößert$/, '{1}, enlarged'],
    [/^Ansicht (\d+)$/, 'View $1'],
    [/^Screenshots (.+), mit Pfeiltasten wechseln$/, '{1} screenshots, use the arrow keys to browse'],
    [/^Screenshots (.+)$/, '{1} screenshots'],
    [/^Vorheriger Screenshot: (.+)$/, 'Previous screenshot: {1}'],
    [/^Nächster Screenshot: (.+)$/, 'Next screenshot: {1}'],
    [/^Screenshot wählen: (.+)$/, 'Choose screenshot: {1}'],
    [/^Ganzes Projekt ansehen: (.+)$/, 'View full project: {1}'],
    [/^Nächste App: (.+)$/, 'Next app: {1}'],
    [/^(\d+) % Vorher, (\d+) % Nachher$/, '$1% before, $2% after'],
    [/^Bitte prüfen Sie die (\d+) markierten Felder\.$/, 'Please check the $1 highlighted fields.']
  ]
});
