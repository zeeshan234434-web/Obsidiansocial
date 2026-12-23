const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('#primary-nav a[href]').forEach((link) => {
  const page = link.getAttribute('href').split('#')[0];
  if (page === currentPage) link.setAttribute('aria-current', 'page');
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  const dictionary = translations[activeLanguage] || translations.en;
  menuButton.setAttribute('aria-label', dictionary[expanded ? 'menu.open' : 'menu.close']);
  nav?.classList.toggle('open', !expanded);
  if (expanded) setLanguageMenuOpen(false);
});

nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', translations[activeLanguage]?.['menu.open'] || 'Open navigation');
  nav.classList.remove('open');
  setLanguageMenuOpen(false);
}));

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const initialYear = document.querySelector('#year');
if (initialYear) initialYear.textContent = new Date().getFullYear();

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-status').textContent = translations[activeLanguage]['form.thanks'];
});

const translationKeys = `skip nav.home nav.about nav.services nav.work nav.contact nav.contactShort hero.eyebrow hero.title hero.description hero.work hero.contact hero.note hero.visual about.kicker about.title about.body1 about.body2 about.link about.stat1 about.stat2 about.stat3 about.aside services.kicker services.title services.description services.social.title services.social.body services.content.title services.content.body services.brand.title services.brand.body services.digital.title services.digital.body services.design.title services.design.body services.video.title services.video.body work.kicker work.title work.description work.platform.title work.platform.body work.platform.aria work.ux.title work.ux.body work.ux.aria work.automation.title work.automation.body work.automation.aria difference.kicker difference.title difference.description difference.cta difference.creative.title difference.creative.body difference.strategy.title difference.strategy.body difference.partner.title difference.partner.body testimonial.kicker testimonial.quote testimonial.name testimonial.placeholder testimonial.note contact.kicker contact.title contact.description contact.email contact.emailNote contact.formIntro contact.nameLabel contact.namePlaceholder contact.emailLabel contact.emailPlaceholder contact.messageLabel contact.messagePlaceholder contact.submit contact.formStatus footer.tagline footer.top footer.copyright footer.socialNote menu.open menu.close meta.title meta.description form.thanks`.split(' ');

const translations = {
  en: {},
  de: {

    'hero.visual':'Abstrakte Markenkomposition in Electric Blue',
    'work.platform.aria':'Projekt zu digitalen Plattformen und Webentwicklung besprechen',
    'work.ux.aria':'Projekt zu UI/UX-Design und Creative Technology besprechen',
    'work.automation.aria':'Projekt zu Softwarelösungen und Automatisierung besprechen',

    skip:'Zum Inhalt springen', 'nav.about':'Über uns', 'nav.services':'Leistungen', 'nav.work':'Projekte', 'nav.contact':'Kontakt aufnehmen <span>↗</span>', 'nav.contactShort':'KONTAKT',
    'hero.eyebrow':'UNABHÄNGIGES KREATIV- & SOCIAL-STUDIO', 'hero.title':'Wir machen Marken<br><span>unverwechselbar.</span>', 'hero.description':'Mehr Bedeutung. Mehr Dynamik. Wir helfen ambitionierten Marken, klar, kreativ und mit einer eigenen Haltung aufzutreten.', 'hero.work':'Unsere Arbeit ansehen <span>↗</span>', 'hero.contact':'Lassen Sie uns sprechen <span>→</span>', 'hero.note':'STARKE IDEEN, UNÜBERSEHBAR GEMACHT',
    'about.kicker':'<span>01</span> / ÜBER UNS', 'about.title':'Das Internet ist laut.<br><em>Wir machen Sie</em><br><span>unvergesslich.</span>', 'about.body1':'Obsidian Social ist ein unabhängiges Kreativ- und Digitalmarketingstudio für Marken, die bewusst wachsen wollen.', 'about.body2':'Wir verbinden klare Strategie mit durchdachter Kreativität – für eine unverwechselbare Stimme, relevante Inhalte und echte Verbindungen.', 'about.link':'Ein guter Anfang <span>↗</span>', 'about.stat1':'Klare Strategie', 'about.stat2':'Durchdachte Kreativität', 'about.stat3':'Raum zum Wachsen', 'about.aside':'KLEINES STUDIO.<br>GROSSE MARKENIDEEN.',
    'services.kicker':'<span>02</span> / UNSERE LEISTUNGEN', 'services.title':'Für das <span>große Ganze.</span>', 'services.description':'Alles, was Ihre Marke braucht, um überall authentisch aufzutreten.', 'services.social.title':'Social Media<br>Management', 'services.social.body':'Klare Planung, eine konsistente Stimme und eine lebendige Community.', 'services.content.title':'Content<br>Creation', 'services.content.body':'Frische Ideen und Inhalte, die Menschen gern entdecken.', 'services.brand.title':'Marken-<br>strategie', 'services.brand.body':'Positionierung und Orientierung für jeden nächsten Schritt.', 'services.digital.title':'Digitales<br>Marketing', 'services.digital.body':'Vernetzte Kampagnen für die richtigen Menschen zur richtigen Zeit.', 'services.design.title':'Kreativ-<br>design', 'services.design.body':'Einprägsame visuelle Systeme für einen unverwechselbaren Auftritt.', 'services.video.title':'Video-<br>schnitt', 'services.video.body':'Sorgfältig erzählte Bewegtbilder, bei denen jede Sekunde zählt.',
    'work.kicker':'<span>03</span> / AUSGEWÄHLTE PROJEKTE', 'work.title':'Mit <span>Absicht gestaltet.</span>', 'work.description':'Ideen, die Gestalt angenommen haben.<br><small>Konzeptprojekte zur Veranschaulichung.</small>', 'work.platform.title':'Digitale Plattformen &amp; Webentwicklung', 'work.platform.body':'Skalierbare Web-Erlebnisse für die nächste Entwicklungsstufe.', 'work.ux.title':'UI/UX-Design &amp; Creative Technology', 'work.ux.body':'Intuitive Oberflächen, konsequent auf Menschen ausgerichtet.', 'work.automation.title':'Softwarelösungen &amp; Automatisierung', 'work.automation.body':'Intelligente Systeme, die Teams Zeit zurückgeben.',
    'difference.kicker':'<span>04</span> / WARUM OBSIDIAN', 'difference.title':'Gute Arbeit.<br><em>Gute Menschen.</em><br><span>Gute Dinge</span><br>entstehen.', 'difference.description':'Wir verstehen den Kern Ihrer Marke und entwickeln, was sie voranbringt – sorgfältig, partnerschaftlich und immer mit Ihren Zielen im Blick.', 'difference.cta':'Lernen Sie Ihr neues Team kennen <span>↗</span>', 'difference.creative.title':'Kreativität mit eigener Haltung.', 'difference.creative.body':'Eigenständige Ideen, die aus Ihrer Marke entstehen – nicht aus dem nächsten Trend.', 'difference.strategy.title':'Strategie mit klarem Ziel.', 'difference.strategy.body':'Jede Entscheidung verbindet Ihre Zielgruppe mit einer konkreten Ambition.', 'difference.partner.title':'Persönliche Zusammenarbeit.', 'difference.partner.body':'Ein engagiertes, flexibles Team, das Ihre Marke ernst nimmt.',
    'testimonial.kicker':'<span>05</span> / LIEBE WORTE (DEMO)', 'testimonial.quote':'Obsidian hat unsere Marke <em>mehr nach uns</em> wirken lassen. Die Zusammenarbeit war durchdacht, partnerschaftlich und voller Ideen.', 'testimonial.name':'Kundenname', 'testimonial.placeholder':'Beispielhaftes Kundenfeedback', 'testimonial.note':'BEISPIELTEXT<br>VOR DEM START ERSETZEN',
    'contact.kicker':'<span>06</span> / IHR NÄCHSTES KAPITEL', 'contact.title':'Lassen Sie uns<br><em>etwas</em><br><span>bewegen.</span>', 'contact.description':'Eine erste Idee oder ein großer nächster Schritt? Erzählen Sie uns davon.', 'contact.email':'hello@example.com <span>↗</span>', 'contact.emailNote':'Platzhalter-E-Mail – vor dem Start aktualisieren', 'contact.formIntro':'ERZÄHLEN SIE UNS VON IHREM VORHABEN', 'contact.nameLabel':'Ihr Name', 'contact.namePlaceholder':'Alex Beispiel', 'contact.emailLabel':'E-Mail-Adresse', 'contact.emailPlaceholder':'alex@ihremark.de', 'contact.messageLabel':'Ein paar Worte zu Ihrem Projekt', 'contact.messagePlaceholder':'Die große Idee, die kleinen Details …', 'contact.submit':'Nachricht senden <span>↗</span>', 'contact.formStatus':'Demo-Formular: Vor dem Start einen Formulardienst verbinden.',
    'footer.tagline':'Setzen Sie ein Zeichen.<br><em>Machen Sie es bedeutend.</em>', 'footer.top':'NACH OBEN ↑', 'footer.copyright':'© <span id="year">2026</span> OBSIDIAN SOCIAL · KONZEPTSEITE', 'footer.socialNote':'Social-Links sind Platzhalter – bitte durch Ihre Profile ersetzen.', 'menu.open':'Navigation öffnen', 'menu.close':'Navigation schließen', 'meta.title':'Obsidian Social — Marken, die auffallen', 'meta.description':'Obsidian Social entwickelt starke Marken durch Social Media, kreative Inhalte und digitales Marketing.', 'form.thanks':'Vielen Dank! Dieses Demo-Formular ist noch nicht verbunden.'
  },
  es: {

    'hero.visual':'Abstracta composición visual de marca en azul eléctrico',
    'work.platform.aria':'Consultar el proyecto de plataformas digitales y desarrollo web',
    'work.ux.aria':'Consultar el proyecto de diseño UI/UX y tecnología creativa',
    'work.automation.aria':'Consultar el proyecto de software y automatización',

    skip:'Saltar al contenido', 'nav.about':'Nosotros', 'nav.services':'Servicios', 'nav.work':'Proyectos', 'nav.contact':'Hablemos <span>↗</span>', 'nav.contactShort':'CONTACTO',
    'hero.eyebrow':'ESTUDIO INDEPENDIENTE DE CREATIVIDAD Y REDES', 'hero.title':'Creamos marcas<br><span>imposibles de ignorar.</span>', 'hero.description':'Más significado. Más impulso. Ayudamos a marcas ambiciosas a comunicar con claridad, creatividad y personalidad.', 'hero.work':'Ver nuestro trabajo <span>↗</span>', 'hero.contact':'Hablemos <span>→</span>', 'hero.note':'IDEAS BRILLANTES QUE NO PASAN DESAPERCIBIDAS',
    'about.kicker':'<span>01</span> / SOBRE NOSOTROS', 'about.title':'Internet es ruidoso.<br><em>Hagamos que seas</em><br><span>inolvidable.</span>', 'about.body1':'Obsidian Social es un estudio independiente de creatividad y marketing digital para marcas que quieren crecer con intención.', 'about.body2':'Unimos estrategia y creatividad para crear una voz propia, contenido relevante y conexiones duraderas.', 'about.link':'Un buen comienzo <span>↗</span>', 'about.stat1':'Estrategia clara', 'about.stat2':'Creatividad cuidada', 'about.stat3':'Espacio para crecer', 'about.aside':'ESTUDIO PEQUEÑO.<br>GRANDES IDEAS DE MARCA.',
    'services.kicker':'<span>02</span> / LO QUE HACEMOS', 'services.title':'Pensado para el <span>conjunto.</span>', 'services.description':'Todo lo que tu marca necesita para expresarse con autenticidad en cada canal.', 'services.social.title':'Gestión de<br>redes sociales', 'services.social.body':'Planificación estratégica, voz coherente y una comunidad activa.', 'services.content.title':'Creación de<br>contenido', 'services.content.body':'Ideas frescas e historias que invitan a seguir mirando.', 'services.brand.title':'Estrategia<br>de marca', 'services.brand.body':'Posicionamiento y dirección para cada próximo paso.', 'services.digital.title':'Marketing<br>digital', 'services.digital.body':'Campañas conectadas para llegar a las personas adecuadas.', 'services.design.title':'Diseño<br>creativo', 'services.design.body':'Sistemas visuales distintivos que hacen reconocible tu marca.', 'services.video.title':'Edición de<br>vídeo', 'services.video.body':'Historias en movimiento donde cada segundo cuenta.',
    'work.kicker':'<span>03</span> / TRABAJO SELECCIONADO', 'work.title':'Creado con <span>intención.</span>', 'work.description':'Ideas hechas realidad.<br><small>Proyectos conceptuales de ejemplo.</small>', 'work.platform.title':'Plataformas digitales y desarrollo web', 'work.platform.body':'Experiencias web escalables preparadas para lo que viene.', 'work.ux.title':'Diseño UI/UX y tecnología creativa', 'work.ux.body':'Interfaces intuitivas diseñadas pensando en las personas.', 'work.automation.title':'Soluciones de software y automatización', 'work.automation.body':'Sistemas inteligentes que devuelven tiempo a los equipos.',
    'difference.kicker':'<span>04</span> / POR QUÉ OBSIDIAN', 'difference.title':'Buen trabajo.<br><em>Buena gente.</em><br><span>Buenas cosas</span><br>ocurren.', 'difference.description':'Entendemos el corazón de tu marca y creamos lo que necesita para avanzar: con cuidado, colaboración y tus objetivos presentes.', 'difference.cta':'Conoce a tu nuevo equipo <span>↗</span>', 'difference.creative.title':'Creatividad con personalidad.', 'difference.creative.body':'Ideas originales que nacen de tu marca, no de la tendencia del momento.', 'difference.strategy.title':'Estrategia con propósito.', 'difference.strategy.body':'Cada decisión conecta a tu audiencia con una meta clara.', 'difference.partner.title':'Colaboración cercana.', 'difference.partner.body':'Un equipo ágil e implicado que cuida de tu marca.',
    'testimonial.kicker':'<span>05</span> / LO QUE DICEN (EJEMPLO)', 'testimonial.quote':'Obsidian hizo que nuestra marca se sintiera <em>más como nosotros.</em> El proceso fue atento, colaborativo y lleno de ideas.', 'testimonial.name':'Nombre del cliente', 'testimonial.placeholder':'Testimonio de ejemplo', 'testimonial.note':'TEXTO DE EJEMPLO<br>REEMPLAZAR ANTES DE PUBLICAR',
    'contact.kicker':'<span>06</span> / TU PRÓXIMO CAPÍTULO', 'contact.title':'Hagamos<br><em>algo que</em><br><span>importe.</span>', 'contact.description':'¿Tienes una idea o un gran próximo paso? Cuéntanos un poco.', 'contact.email':'hello@example.com <span>↗</span>', 'contact.emailNote':'Correo de ejemplo: actualizar antes de publicar', 'contact.formIntro':'CUÉNTANOS QUÉ TIENES EN MENTE', 'contact.nameLabel':'Tu nombre', 'contact.namePlaceholder':'Alex Ejemplo', 'contact.emailLabel':'Correo electrónico', 'contact.emailPlaceholder':'alex@tumarca.com', 'contact.messageLabel':'Cuéntanos tu proyecto', 'contact.messagePlaceholder':'La gran idea, los pequeños detalles…', 'contact.submit':'Enviar mensaje <span>↗</span>', 'contact.formStatus':'Formulario de prueba: conecta un servicio antes de publicar.',
    'footer.tagline':'Deja tu huella.<br><em>Haz que importe.</em>', 'footer.top':'VOLVER ARRIBA ↑', 'footer.copyright':'© <span id="year">2026</span> OBSIDIAN SOCIAL · SITIO CONCEPTUAL', 'footer.socialNote':'Enlaces sociales de ejemplo: cámbialos por tus perfiles.', 'menu.open':'Abrir navegación', 'menu.close':'Cerrar navegación', 'meta.title':'Obsidian Social — Marcas que destacan', 'meta.description':'Obsidian Social crea marcas destacadas mediante estrategia social, contenido creativo y marketing digital.', 'form.thanks':'¡Gracias! Este formulario de demostración aún no está conectado.'
  },
  fr: {

    'hero.visual':'Composition abstraite de marque en bleu électrique',
    'work.platform.aria':'Parler du projet de plateformes numériques et développement web',
    'work.ux.aria':'Parler du projet de design UI/UX et technologies créatives',
    'work.automation.aria':'Parler du projet logiciel et automatisation',

    skip:'Aller au contenu', 'nav.about':'À propos', 'nav.services':'Services', 'nav.work':'Projets', 'nav.contact':'Parlons-en <span>↗</span>', 'nav.contactShort':'CONTACT',
    'hero.eyebrow':'STUDIO INDÉPENDANT DE CRÉATION & SOCIAL', 'hero.title':'Nous créons des marques<br><span>qui se démarquent.</span>', 'hero.description':'Plus de sens. Plus d’élan. Nous aidons les marques ambitieuses à s’exprimer avec clarté, créativité et caractère.', 'hero.work':'Découvrir nos projets <span>↗</span>', 'hero.contact':'Parlons-en <span>→</span>', 'hero.note':'DES IDÉES FORTES QUI NE PASSENT PAS INAPERÇUES',
    'about.kicker':'<span>01</span> / À PROPOS', 'about.title':'Internet fait du bruit.<br><em>Faisons de vous</em><br><span>une évidence.</span>', 'about.body1':'Obsidian Social est un studio indépendant de création et de marketing digital, au service des marques qui veulent grandir avec intention.', 'about.body2':'Nous réunissons stratégie et créativité pour construire une voix singulière, des contenus pertinents et des liens durables.', 'about.link':'Un bon point de départ <span>↗</span>', 'about.stat1':'Une stratégie claire', 'about.stat2':'Une création soignée', 'about.stat3':'De la place pour grandir', 'about.aside':'PETIT STUDIO.<br>GRANDE VISION DE MARQUE.',
    'services.kicker':'<span>02</span> / NOS SERVICES', 'services.title':'Pensé dans sa <span>globalité.</span>', 'services.description':'Tout ce qu’il faut à votre marque pour s’exprimer avec justesse, partout.', 'services.social.title':'Gestion des<br>réseaux sociaux', 'services.social.body':'Une stratégie claire, une voix cohérente et une communauté engagée.', 'services.content.title':'Création de<br>contenu', 'services.content.body':'Des idées fraîches et des récits qui captent l’attention.', 'services.brand.title':'Stratégie<br>de marque', 'services.brand.body':'Positionnement et cap pour guider chaque prochaine étape.', 'services.digital.title':'Marketing<br>digital', 'services.digital.body':'Des campagnes connectées pour toucher les bonnes personnes.', 'services.design.title':'Design<br>créatif', 'services.design.body':'Des univers visuels distinctifs qui rendent votre marque mémorable.', 'services.video.title':'Montage<br>vidéo', 'services.video.body':'Des histoires en mouvement où chaque seconde compte.',
    'work.kicker':'<span>03</span> / PROJETS CHOISIS', 'work.title':'Créé avec <span>intention.</span>', 'work.description':'Des idées devenues concrètes.<br><small>Projets conceptuels à titre d’exemple.</small>', 'work.platform.title':'Plateformes numériques &amp; développement web', 'work.platform.body':'Des expériences web évolutives, prêtes pour la suite.', 'work.ux.title':'Design UI/UX &amp; technologies créatives', 'work.ux.body':'Des interfaces intuitives conçues pour les personnes.', 'work.automation.title':'Solutions logicielles &amp; automatisation', 'work.automation.body':'Des systèmes intelligents qui libèrent du temps aux équipes.',
    'difference.kicker':'<span>04</span> / POURQUOI OBSIDIAN', 'difference.title':'Un beau travail.<br><em>De belles personnes.</em><br><span>Et de belles choses</span><br>arrivent.', 'difference.description':'Nous allons au cœur de votre marque pour imaginer ce qui la fera avancer, avec attention, en équipe et toujours selon vos objectifs.', 'difference.cta':'Rencontrons votre nouvelle équipe <span>↗</span>', 'difference.creative.title':'Une créativité qui a du caractère.', 'difference.creative.body':'Des idées originales ancrées dans votre marque, pas dans la tendance du moment.', 'difference.strategy.title':'Une stratégie qui a du sens.', 'difference.strategy.body':'Chaque décision relie votre public à une ambition concrète.', 'difference.partner.title':'Une collaboration à taille humaine.', 'difference.partner.body':'Une équipe agile et investie qui prend soin de votre marque.',
    'testimonial.kicker':'<span>05</span> / LEURS MOTS (EXEMPLE)', 'testimonial.quote':'Obsidian a rendu notre marque <em>plus fidèle à nous-mêmes.</em> La démarche était attentive, collaborative et pleine d’idées.', 'testimonial.name':'Nom du client', 'testimonial.placeholder':'Témoignage fictif', 'testimonial.note':'TEXTE D’EXEMPLE<br>À REMPLACER AVANT PUBLICATION',
    'contact.kicker':'<span>06</span> / LA SUITE DE L’HISTOIRE', 'contact.title':'Créons<br><em>quelque chose</em><br><span>qui compte.</span>', 'contact.description':'Une idée en tête ou un grand projet à venir ? Racontez-nous.', 'contact.email':'hello@example.com <span>↗</span>', 'contact.emailNote':'E-mail fictif : à modifier avant publication', 'contact.formIntro':'PARLEZ-NOUS DE VOTRE PROJET', 'contact.nameLabel':'Votre nom', 'contact.namePlaceholder':'Alex Exemple', 'contact.emailLabel':'Adresse e-mail', 'contact.emailPlaceholder':'alex@votremarque.fr', 'contact.messageLabel':'Quelques mots sur votre projet', 'contact.messagePlaceholder':'La grande idée, les petits détails…', 'contact.submit':'Envoyer votre message <span>↗</span>', 'contact.formStatus':'Formulaire de démonstration : connectez un service avant publication.',
    'footer.tagline':'Marquez les esprits.<br><em>Faites la différence.</em>', 'footer.top':'RETOUR EN HAUT ↑', 'footer.copyright':'© <span id="year">2026</span> OBSIDIAN SOCIAL · SITE CONCEPT', 'footer.socialNote':'Liens sociaux fictifs : remplacez-les par vos profils.', 'menu.open':'Ouvrir la navigation', 'menu.close':'Fermer la navigation', 'meta.title':'Obsidian Social — Des marques qui se distinguent', 'meta.description':'Obsidian Social crée des marques remarquables grâce à la stratégie sociale, au contenu créatif et au marketing numérique.', 'form.thanks':'Merci ! Ce formulaire de démonstration n’est pas encore connecté.'
  },
  it: {

    'hero.visual':'Composizione astratta del brand in blu elettrico',
    'work.platform.aria':'Parla del progetto di piattaforme digitali e sviluppo web',
    'work.ux.aria':'Parla del progetto di design UI/UX e tecnologie creative',
    'work.automation.aria':'Parla del progetto di software e automazione',

    skip:'Vai al contenuto', 'nav.about':'Chi siamo', 'nav.services':'Servizi', 'nav.work':'Progetti', 'nav.contact':'Parliamone <span>↗</span>', 'nav.contactShort':'CONTATTI',
    'hero.eyebrow':'STUDIO INDIPENDENTE DI CREATIVITÀ E SOCIAL', 'hero.title':'Costruiamo brand<br><span>che si distinguono.</span>', 'hero.description':'Più significato. Più slancio. Aiutiamo i brand ambiziosi a comunicare con chiarezza, creatività e personalità.', 'hero.work':'Scopri i nostri progetti <span>↗</span>', 'hero.contact':'Parliamone <span>→</span>', 'hero.note':'IDEE FORTI, IMPOSSIBILI DA IGNORARE',
    'about.kicker':'<span>01</span> / CHI SIAMO', 'about.title':'Internet è rumoroso.<br><em>Rendiamo il tuo brand</em><br><span>indimenticabile.</span>', 'about.body1':'Obsidian Social è uno studio indipendente di creatività e marketing digitale per brand che vogliono crescere con intenzione.', 'about.body2':'Uniamo strategia e creatività per costruire una voce distintiva, contenuti coinvolgenti e relazioni durature.', 'about.link':'Un buon punto di partenza <span>↗</span>', 'about.stat1':'Strategia chiara', 'about.stat2':'Creatività curata', 'about.stat3':'Spazio per crescere', 'about.aside':'PICCOLO STUDIO.<br>GRANDI IDEE DI BRAND.',
    'services.kicker':'<span>02</span> / COSA FACCIAMO', 'services.title':'Pensato per il <span>quadro completo.</span>', 'services.description':'Tutto ciò che serve al tuo brand per esprimersi al meglio, ovunque.', 'services.social.title':'Gestione dei<br>social media', 'services.social.body':'Pianificazione mirata, una voce coerente e una community coinvolta.', 'services.content.title':'Creazione di<br>contenuti', 'services.content.body':'Idee fresche e storie che catturano l’attenzione.', 'services.brand.title':'Strategia<br>di brand', 'services.brand.body':'Posizionamento e direzione per ogni prossima mossa.', 'services.digital.title':'Marketing<br>digitale', 'services.digital.body':'Campagne integrate per raggiungere le persone giuste.', 'services.design.title':'Design<br>creativo', 'services.design.body':'Sistemi visivi distintivi che rendono riconoscibile il brand.', 'services.video.title':'Montaggio<br>video', 'services.video.body':'Storie in movimento in cui ogni secondo conta.',
    'work.kicker':'<span>03</span> / PROGETTI SELEZIONATI', 'work.title':'Creato con <span>intenzione.</span>', 'work.description':'Idee trasformate in realtà.<br><small>Progetti concept a scopo illustrativo.</small>', 'work.platform.title':'Piattaforme digitali e sviluppo web', 'work.platform.body':'Esperienze web scalabili, pronte per il futuro.', 'work.ux.title':'Design UI/UX e tecnologie creative', 'work.ux.body':'Interfacce intuitive progettate per le persone.', 'work.automation.title':'Soluzioni software e automazione', 'work.automation.body':'Sistemi intelligenti che restituiscono tempo ai team.',
    'difference.kicker':'<span>04</span> / PERCHÉ OBSIDIAN', 'difference.title':'Ottimo lavoro.<br><em>Ottime persone.</em><br><span>Le cose belle</span><br>succedono.', 'difference.description':'Comprendiamo il cuore del tuo brand e creiamo ciò che lo fa avanzare, con cura, collaborazione e i tuoi obiettivi sempre presenti.', 'difference.cta':'Conosci il tuo nuovo team <span>↗</span>', 'difference.creative.title':'Creatività con una visione.', 'difference.creative.body':'Idee originali radicate nel tuo brand, non nell’ultima tendenza.', 'difference.strategy.title':'Strategia con uno scopo.', 'difference.strategy.body':'Ogni scelta collega il tuo pubblico a un obiettivo concreto.', 'difference.partner.title':'Collaborazione personale.', 'difference.partner.body':'Un team agile e coinvolto che si prende cura del tuo brand.',
    'testimonial.kicker':'<span>05</span> / PAROLE GENTILI (ESEMPIO)', 'testimonial.quote':'Obsidian ha reso il nostro brand <em>più simile a noi.</em> Il percorso è stato attento, collaborativo e ricco di idee.', 'testimonial.name':'Nome cliente', 'testimonial.placeholder':'Testimonianza di esempio', 'testimonial.note':'TESTO DIMOSTRATIVO<br>DA SOSTITUIRE PRIMA DEL LANCIO',
    'contact.kicker':'<span>06</span> / IL TUO PROSSIMO CAPITOLO', 'contact.title':'Creiamo<br><em>qualcosa</em><br><span>che conta.</span>', 'contact.description':'Hai un’idea o un grande prossimo passo in mente? Raccontacelo.', 'contact.email':'hello@example.com <span>↗</span>', 'contact.emailNote':'E-mail segnaposto: aggiorna prima del lancio', 'contact.formIntro':'RACCONTACI IL TUO PROGETTO', 'contact.nameLabel':'Il tuo nome', 'contact.namePlaceholder':'Alex Esempio', 'contact.emailLabel':'Indirizzo e-mail', 'contact.emailPlaceholder':'alex@tuobrand.it', 'contact.messageLabel':'Qualche dettaglio sul progetto', 'contact.messagePlaceholder':'L’idea grande, i piccoli dettagli…', 'contact.submit':'Invia il messaggio <span>↗</span>', 'contact.formStatus':'Modulo demo: collega un servizio prima del lancio.',
    'footer.tagline':'Lascia il segno.<br><em>Fallo contare.</em>', 'footer.top':'TORNA SU ↑', 'footer.copyright':'© <span id="year">2026</span> OBSIDIAN SOCIAL · SITO CONCEPT', 'footer.socialNote':'Link social segnaposto: sostituiscili con i tuoi profili.', 'menu.open':'Apri navigazione', 'menu.close':'Chiudi navigazione', 'meta.title':'Obsidian Social — Brand che si distinguono', 'meta.description':'Obsidian Social crea brand distintivi con strategia social, contenuti creativi e marketing digitale.', 'form.thanks':'Grazie! Questo modulo demo non è ancora collegato.'
  },
  pt: {

    'hero.visual':'Composição abstrata de marca em azul elétrico',
    'work.platform.aria':'Conversar sobre o projeto de plataformas digitais e desenvolvimento web',
    'work.ux.aria':'Conversar sobre o projeto de design UI/UX e tecnologia criativa',
    'work.automation.aria':'Conversar sobre o projeto de software e automação',

    skip:'Ir para o conteúdo', 'nav.about':'Sobre', 'nav.services':'Serviços', 'nav.work':'Projetos', 'nav.contact':'Vamos conversar <span>↗</span>', 'nav.contactShort':'CONTATO',
    'hero.eyebrow':'ESTÚDIO INDEPENDENTE DE CRIATIVIDADE E SOCIAL', 'hero.title':'Criamos marcas<br><span>que se destacam.</span>', 'hero.description':'Mais significado. Mais impulso. Ajudamos marcas ambiciosas a comunicar com clareza, criatividade e personalidade.', 'hero.work':'Conheça nosso trabalho <span>↗</span>', 'hero.contact':'Vamos conversar <span>→</span>', 'hero.note':'IDEIAS FORTES QUE NÃO PASSAM DESPERCEBIDAS',
    'about.kicker':'<span>01</span> / SOBRE NÓS', 'about.title':'A internet é barulhenta.<br><em>Vamos tornar sua marca</em><br><span>inesquecível.</span>', 'about.body1':'A Obsidian Social é um estúdio independente de criação e marketing digital para marcas que querem crescer com intenção.', 'about.body2':'Unimos estratégia e criatividade para construir uma voz própria, conteúdo relevante e conexões duradouras.', 'about.link':'Um bom começo <span>↗</span>', 'about.stat1':'Estratégia clara', 'about.stat2':'Criatividade cuidadosa', 'about.stat3':'Espaço para crescer', 'about.aside':'ESTÚDIO PEQUENO.<br>GRANDES IDEIAS DE MARCA.',
    'services.kicker':'<span>02</span> / O QUE FAZEMOS', 'services.title':'Feito para o <span>todo.</span>', 'services.description':'Tudo de que sua marca precisa para se expressar com autenticidade em qualquer canal.', 'services.social.title':'Gestão de<br>redes sociais', 'services.social.body':'Planejamento estratégico, voz consistente e uma comunidade ativa.', 'services.content.title':'Criação de<br>conteúdo', 'services.content.body':'Ideias frescas e histórias que prendem a atenção.', 'services.brand.title':'Estratégia<br>de marca', 'services.brand.body':'Posicionamento e direção para cada próximo passo.', 'services.digital.title':'Marketing<br>digital', 'services.digital.body':'Campanhas integradas para alcançar as pessoas certas.', 'services.design.title':'Design<br>criativo', 'services.design.body':'Sistemas visuais marcantes que tornam sua marca reconhecível.', 'services.video.title':'Edição de<br>vídeo', 'services.video.body':'Histórias em movimento em que cada segundo importa.',
    'work.kicker':'<span>03</span> / TRABALHOS SELECIONADOS', 'work.title':'Feito com <span>intenção.</span>', 'work.description':'Ideias que ganharam vida.<br><small>Projetos conceituais para ilustração.</small>', 'work.platform.title':'Plataformas digitais e desenvolvimento web', 'work.platform.body':'Experiências web escaláveis prontas para o futuro.', 'work.ux.title':'Design UI/UX e tecnologia criativa', 'work.ux.body':'Interfaces intuitivas criadas para pessoas.', 'work.automation.title':'Soluções de software e automação', 'work.automation.body':'Sistemas inteligentes que devolvem tempo às equipes.',
    'difference.kicker':'<span>04</span> / POR QUE OBSIDIAN', 'difference.title':'Bom trabalho.<br><em>Boas pessoas.</em><br><span>Coisas boas</span><br>acontecem.', 'difference.description':'Entendemos a essência da sua marca e criamos o que a faz avançar, com cuidado, colaboração e seus objetivos em foco.', 'difference.cta':'Conheça sua nova equipe <span>↗</span>', 'difference.creative.title':'Criatividade com personalidade.', 'difference.creative.body':'Ideias originais que vêm da sua marca, não da tendência da semana.', 'difference.strategy.title':'Estratégia com propósito.', 'difference.strategy.body':'Cada escolha conecta seu público a uma ambição clara.', 'difference.partner.title':'Parceria próxima e pessoal.', 'difference.partner.body':'Uma equipe ágil e comprometida que cuida da sua marca.',
    'testimonial.kicker':'<span>05</span> / PALAVRAS GENTIS (EXEMPLO)', 'testimonial.quote':'A Obsidian fez nossa marca parecer <em>mais com a gente.</em> O processo foi cuidadoso, colaborativo e cheio de ideias.', 'testimonial.name':'Nome do cliente', 'testimonial.placeholder':'Depoimento de exemplo', 'testimonial.note':'TEXTO DEMONSTRATIVO<br>SUBSTITUA ANTES DO LANÇAMENTO',
    'contact.kicker':'<span>06</span> / SEU PRÓXIMO CAPÍTULO', 'contact.title':'Vamos criar<br><em>algo</em><br><span>que importa.</span>', 'contact.description':'Tem uma ideia ou um grande próximo passo em mente? Conte um pouco para nós.', 'contact.email':'hello@example.com <span>↗</span>', 'contact.emailNote':'E-mail de exemplo: atualize antes do lançamento', 'contact.formIntro':'CONTE PARA NÓS O QUE ESTÁ PENSANDO', 'contact.nameLabel':'Seu nome', 'contact.namePlaceholder':'Alex Exemplo', 'contact.emailLabel':'Endereço de e-mail', 'contact.emailPlaceholder':'alex@sua marca.com', 'contact.messageLabel':'Um pouco sobre seu projeto', 'contact.messagePlaceholder':'A grande ideia, os pequenos detalhes…', 'contact.submit':'Enviar mensagem <span>↗</span>', 'contact.formStatus':'Formulário de demonstração: conecte um serviço antes de lançar.',
    'footer.tagline':'Deixe sua marca.<br><em>Faça valer.</em>', 'footer.top':'VOLTAR AO TOPO ↑', 'footer.copyright':'© <span id="year">2026</span> OBSIDIAN SOCIAL · SITE CONCEITUAL', 'footer.socialNote':'Links sociais de exemplo: troque pelos seus perfis.', 'menu.open':'Abrir navegação', 'menu.close':'Fechar navegação', 'meta.title':'Obsidian Social — Marcas que se destacam', 'meta.description':'A Obsidian Social cria marcas de destaque com estratégia social, conteúdo criativo e marketing digital.', 'form.thanks':'Obrigado! Este formulário de demonstração ainda não está conectado.'
  },
  ar: {

    'hero.visual':'تكوين بصري تجريدي للعلامة باللون الأزرق الكهربائي',
    'work.platform.aria':'استفسر عن مشروع المنصات الرقمية وتطوير الويب',
    'work.ux.aria':'استفسر عن مشروع تصميم UI/UX والتقنيات الإبداعية',
    'work.automation.aria':'استفسر عن مشروع الحلول البرمجية والأتمتة',

    skip:'انتقل إلى المحتوى', 'nav.about':'من نحن', 'nav.services':'خدماتنا', 'nav.work':'أعمالنا', 'nav.contact':'لنتحدث <span>↗</span>', 'nav.contactShort':'تواصل معنا',
    'hero.eyebrow':'استوديو مستقل للإبداع والتواصل الاجتماعي', 'hero.title':'نبني علامات تجارية<br><span>لا تُنسى.</span>', 'hero.description':'معنى أعمق وزخم أكبر. نساعد العلامات الطموحة على الظهور بوضوح وإبداع وشخصية مميزة.', 'hero.work':'استكشف أعمالنا <span>↗</span>', 'hero.contact':'لنتحدث <span>→</span>', 'hero.note':'أفكار مميزة يصعب تجاهلها',
    'about.kicker':'<span>01</span> / من نحن', 'about.title':'الإنترنت صاخب.<br><em>لنجعل علامتك</em><br><span>راسخة في الأذهان.</span>', 'about.body1':'أوبسيديان سوشال استوديو مستقل للإبداع والتسويق الرقمي، يعمل مع العلامات التي تسعى إلى نمو هادف.', 'about.body2':'نجمع بين الاستراتيجية والإبداع لصناعة صوت مميز ومحتوى قيّم وعلاقات تدوم.', 'about.link':'بداية موفقة <span>↗</span>', 'about.stat1':'استراتيجية واضحة', 'about.stat2':'إبداع مدروس', 'about.stat3':'مساحة للنمو', 'about.aside':'استوديو صغير.<br>أفكار كبيرة للعلامات.',
    'services.kicker':'<span>02</span> / خدماتنا', 'services.title':'رؤية <span>متكاملة.</span>', 'services.description':'كل ما تحتاجه علامتك للتعبير عن نفسها بوضوح وأصالة في كل مكان.', 'services.social.title':'إدارة<br>التواصل الاجتماعي', 'services.social.body':'تخطيط هادف وصوت متسق ومجتمع يشعر بالاهتمام.', 'services.content.title':'صناعة<br>المحتوى', 'services.content.body':'أفكار جديدة وحكايات تستحق المتابعة.', 'services.brand.title':'استراتيجية<br>العلامة التجارية', 'services.brand.body':'تموضع وتوجيه يمنحان كل خطوة تالية هدفاً.', 'services.digital.title':'التسويق<br>الرقمي', 'services.digital.body':'حملات مترابطة تصل إلى الجمهور المناسب في الوقت المناسب.', 'services.design.title':'التصميم<br>الإبداعي', 'services.design.body':'أنظمة بصرية مميزة تجعل علامتك معروفة فوراً.', 'services.video.title':'تحرير<br>الفيديو', 'services.video.body':'قصص متحركة تجعل لكل ثانية قيمة.',
    'work.kicker':'<span>03</span> / نماذج من أعمالنا', 'work.title':'صُنعت <span>بهدف.</span>', 'work.description':'أفكار تحولت إلى واقع.<br><small>مشاريع تصورية للتوضيح.</small>', 'work.platform.title':'المنصات الرقمية وتطوير الويب', 'work.platform.body':'تجارب ويب مرنة ومستعدة للمرحلة القادمة.', 'work.ux.title':'تصميم UI/UX والتقنيات الإبداعية', 'work.ux.body':'واجهات سهلة الاستخدام تتمحور حول الناس.', 'work.automation.title':'الحلول البرمجية والأتمتة', 'work.automation.body':'أنظمة ذكية تمنح الفرق وقتاً أكبر.',
    'difference.kicker':'<span>04</span> / لماذا أوبسيديان', 'difference.title':'عمل متقن.<br><em>أشخاص رائعون.</em><br><span>ونتائج جميلة</span><br>تتحقق.', 'difference.description':'نتعمق في جوهر علامتك ونبني ما يدفعها إلى الأمام، باهتمام وتعاون وتركيز دائم على أهدافك.', 'difference.cta':'تعرّف إلى فريقك الجديد <span>↗</span>', 'difference.creative.title':'إبداع له وجهة نظر.', 'difference.creative.body':'أفكار أصلية تنبع من علامتك، لا من صيحة عابرة.', 'difference.strategy.title':'استراتيجية ذات غاية.', 'difference.strategy.body':'كل قرار يربط جمهورك بطموح واضح.', 'difference.partner.title':'شراكة شخصية.', 'difference.partner.body':'فريق مرن ومخلص يعتني بعلامتك.',
    'testimonial.kicker':'<span>05</span> / كلمات طيبة (مثال)', 'testimonial.quote':'جعلت أوبسيديان علامتنا تبدو <em>أقرب إلى حقيقتها.</em> كانت التجربة مدروسة وتعاونية وغنية بالأفكار.', 'testimonial.name':'اسم العميل', 'testimonial.placeholder':'شهادة تجريبية', 'testimonial.note':'نص تجريبي<br>يُستبدل قبل الإطلاق',
    'contact.kicker':'<span>06</span> / خطوتك القادمة', 'contact.title':'لنصنع<br><em>شيئاً</em><br><span>له أثر.</span>', 'contact.description':'هل لديك فكرة أو خطوة كبيرة قادمة؟ أخبرنا ببعض التفاصيل.', 'contact.email':'hello@example.com <span>↗</span>', 'contact.emailNote':'بريد تجريبي — حدّثه قبل الإطلاق', 'contact.formIntro':'أخبرنا بما تفكر فيه', 'contact.nameLabel':'الاسم', 'contact.namePlaceholder':'الاسم الكامل', 'contact.emailLabel':'البريد الإلكتروني', 'contact.emailPlaceholder':'name@yourbrand.com', 'contact.messageLabel':'أخبرنا عن مشروعك', 'contact.messagePlaceholder':'الفكرة الكبيرة والتفاصيل الصغيرة…', 'contact.submit':'أرسل رسالتك <span>↗</span>', 'contact.formStatus':'نموذج تجريبي: اربطه بخدمة نماذج قبل الإطلاق.',
    'footer.tagline':'اترك بصمتك.<br><em>واجعلها مؤثرة.</em>', 'footer.top':'العودة إلى الأعلى ↑', 'footer.copyright':'© <span id="year">2026</span> أوبسيديان سوشال · موقع تصوري', 'footer.socialNote':'روابط اجتماعية تجريبية — استبدلها بحساباتك.', 'menu.open':'فتح قائمة التنقل', 'menu.close':'إغلاق قائمة التنقل', 'meta.title':'أوبسيديان سوشال — علامات تجارية بارزة', 'meta.description':'تبني أوبسيديان سوشال علامات مميزة عبر الاستراتيجية الاجتماعية والمحتوى الإبداعي والتسويق الرقمي.', 'form.thanks':'شكراً لك! لم يتم ربط نموذج العرض التوضيحي بعد.'
  }
};

const englishDictionary = Object.fromEntries(
  [...document.querySelectorAll('[data-i18n]')].map((element) => [element.dataset.i18n, element.innerHTML])
);
document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
  englishDictionary[element.dataset.i18nPlaceholder] = element.getAttribute('placeholder');
});
document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
  englishDictionary[element.dataset.i18nAria] = element.getAttribute('aria-label');
});
englishDictionary['meta.description'] = document.querySelector('[data-i18n-meta="meta.description"]')?.content || '';
englishDictionary['menu.open'] = 'Open navigation';
englishDictionary['menu.close'] = 'Close navigation';
englishDictionary['form.thanks'] = 'Thanks for the note! This demo form is not connected yet. Add a form service to receive submissions.';
translations.en = englishDictionary;
Object.assign(translations.de, { 'language.label':'Sprache auswählen', 'nav.label':'Hauptnavigation', 'footer.navLabel':'Fußnavigation', 'services.social.aria':'Social-Media-Management anfragen', 'services.content.aria':'Content-Erstellung anfragen', 'services.brand.aria':'Markenstrategie anfragen', 'services.digital.aria':'Digitales Marketing anfragen', 'services.design.aria':'Kreativdesign anfragen', 'services.video.aria':'Videoschnitt anfragen' });
Object.assign(translations.es, { 'language.label':'Seleccionar idioma', 'nav.label':'Navegación principal', 'footer.navLabel':'Navegación del pie', 'services.social.aria':'Consultar gestión de redes sociales', 'services.content.aria':'Consultar creación de contenido', 'services.brand.aria':'Consultar estrategia de marca', 'services.digital.aria':'Consultar marketing digital', 'services.design.aria':'Consultar diseño creativo', 'services.video.aria':'Consultar edición de vídeo' });
Object.assign(translations.fr, { 'language.label':'Choisir la langue', 'nav.label':'Navigation principale', 'footer.navLabel':'Navigation de pied de page', 'services.social.aria':'Demander la gestion des réseaux sociaux', 'services.content.aria':'Demander la création de contenu', 'services.brand.aria':'Demander une stratégie de marque', 'services.digital.aria':'Demander du marketing digital', 'services.design.aria':'Demander du design créatif', 'services.video.aria':'Demander du montage vidéo' });
Object.assign(translations.it, { 'language.label':'Seleziona la lingua', 'nav.label':'Navigazione principale', 'footer.navLabel':'Navigazione a piè di pagina', 'services.social.aria':'Richiedi gestione social media', 'services.content.aria':'Richiedi creazione di contenuti', 'services.brand.aria':'Richiedi strategia di brand', 'services.digital.aria':'Richiedi marketing digitale', 'services.design.aria':'Richiedi design creativo', 'services.video.aria':'Richiedi montaggio video' });
Object.assign(translations.pt, { 'language.label':'Selecionar idioma', 'nav.label':'Navegação principal', 'footer.navLabel':'Navegação do rodapé', 'services.social.aria':'Consultar gestão de redes sociais', 'services.content.aria':'Consultar criação de conteúdo', 'services.brand.aria':'Consultar estratégia de marca', 'services.digital.aria':'Consultar marketing digital', 'services.design.aria':'Consultar design criativo', 'services.video.aria':'Consultar edição de vídeo' });
Object.assign(translations.ar, { 'language.label':'اختيار اللغة', 'nav.label':'التنقل الرئيسي', 'footer.navLabel':'تنقل التذييل', 'services.social.aria':'استفسر عن إدارة التواصل الاجتماعي', 'services.content.aria':'استفسر عن صناعة المحتوى', 'services.brand.aria':'استفسر عن استراتيجية العلامة التجارية', 'services.digital.aria':'استفسر عن التسويق الرقمي', 'services.design.aria':'استفسر عن التصميم الإبداعي', 'services.video.aria':'استفسر عن تحرير الفيديو' });

Object.assign(translations.de, {
  'footer.eyebrow':'GUTE IDEEN BEGINNEN MIT EINEM GESPRÄCH', 'footer.ctaHeading':'Lassen Sie uns<br><span>gemeinsam Großes schaffen.</span>',
  'footer.brandDescription':'Ein unabhängiges Kreativstudio für eigenständige Marken und digitale Erlebnisse – klar, strategisch und zielgerichtet.', 'footer.tagline':'Digitale Erlebnisse gestalten.',
  'footer.navHeading':'ENTDECKEN', 'footer.talk':'Kontakt', 'footer.talkPlain':'Kontakt', 'footer.contactHeading':'KONTAKT',
  'footer.contactCopy':'Besuchen Sie unsere Kontaktseite, um Ihr Projekt zu beschreiben. Das Demo-Formular ist noch nicht verbunden.', 'footer.contactLink':'Kontaktformular öffnen <span aria-hidden="true">↗</span>',
  'footer.socialHeading':'SOCIAL MEDIA', 'footer.socialCopy':'Unsere Social-Profile werden hier nach Bestätigung verlinkt.', 'footer.socialNote':'Social-Links sind Platzhalter, bis die offiziellen Profile bestätigt sind.'
});
Object.assign(translations.es, {
  'footer.eyebrow':'LAS BUENAS IDEAS EMPIEZAN CON UNA CONVERSACIÓN', 'footer.ctaHeading':'Construyamos<br><span>algo grande juntos.</span>',
  'footer.brandDescription':'Estudio creativo independiente que construye marcas distintivas y experiencias digitales con claridad, estrategia y propósito.', 'footer.tagline':'Creamos experiencias digitales.',
  'footer.navHeading':'EXPLORAR', 'footer.talk':'Hablemos', 'footer.talkPlain':'Hablemos', 'footer.contactHeading':'CONTACTO',
  'footer.contactCopy':'Visita nuestra página de contacto para describir tu proyecto. El formulario de demostración aún no está conectado.', 'footer.contactLink':'Abrir el formulario <span aria-hidden="true">↗</span>',
  'footer.socialHeading':'SÍGUENOS', 'footer.socialCopy':'Enlazaremos aquí los perfiles sociales cuando estén confirmados.', 'footer.socialNote':'Los enlaces sociales son provisionales hasta confirmar los perfiles oficiales.'
});
Object.assign(translations.fr, {
  'footer.eyebrow':'LES BONNES IDÉES COMMENCENT PAR UNE CONVERSATION', 'footer.ctaHeading':'Créons ensemble<br><span>quelque chose de grand.</span>',
  'footer.brandDescription':'Studio créatif indépendant qui conçoit des marques distinctives et des expériences numériques avec clarté, stratégie et sens.', 'footer.tagline':'Créer des expériences numériques.',
  'footer.navHeading':'EXPLORER', 'footer.talk':'Parlons-en', 'footer.talkPlain':'Parlons-en', 'footer.contactHeading':'CONTACT',
  'footer.contactCopy':'Rendez-vous sur notre page de contact pour décrire votre projet. Le formulaire de démonstration n’est pas encore connecté.', 'footer.contactLink':'Ouvrir le formulaire <span aria-hidden="true">↗</span>',
  'footer.socialHeading':'SUIVEZ-NOUS', 'footer.socialCopy':'Les profils sociaux seront ajoutés ici après confirmation.', 'footer.socialNote':'Les liens sociaux sont provisoires jusqu’à la confirmation des profils officiels.'
});
Object.assign(translations.it, {
  'footer.eyebrow':'LE IDEE MIGLIORI NASCONO DA UNA CONVERSAZIONE', 'footer.ctaHeading':'Costruiamo insieme<br><span>qualcosa di grande.</span>',
  'footer.brandDescription':'Studio creativo indipendente che dà forma a brand distintivi ed esperienze digitali con chiarezza, strategia e visione.', 'footer.tagline':'Creiamo esperienze digitali.',
  'footer.navHeading':'ESPLORA', 'footer.talk':'Parliamone', 'footer.talkPlain':'Parliamone', 'footer.contactHeading':'CONTATTI',
  'footer.contactCopy':'Visita la pagina Contatti per descrivere il progetto. Il modulo dimostrativo non è ancora collegato.', 'footer.contactLink':'Apri il modulo <span aria-hidden="true">↗</span>',
  'footer.socialHeading':'SEGUICI', 'footer.socialCopy':'I profili social saranno collegati qui dopo la conferma.', 'footer.socialNote':'I link social sono provvisori finché non vengono confermati i profili ufficiali.'
});
Object.assign(translations.pt, {
  'footer.eyebrow':'BOAS IDEIAS COMEÇAM COM UMA CONVERSA', 'footer.ctaHeading':'Vamos criar juntos<br><span>algo incrível.</span>',
  'footer.brandDescription':'Estúdio criativo independente que constrói marcas distintas e experiências digitais com clareza, estratégia e propósito.', 'footer.tagline':'Criamos experiências digitais.',
  'footer.navHeading':'EXPLORAR', 'footer.talk':'Vamos conversar', 'footer.talkPlain':'Vamos conversar', 'footer.contactHeading':'CONTATO',
  'footer.contactCopy':'Visite a página de contato para descrever seu projeto. O formulário de demonstração ainda não está conectado.', 'footer.contactLink':'Abrir formulário <span aria-hidden="true">↗</span>',
  'footer.socialHeading':'ACOMPANHE', 'footer.socialCopy':'Os perfis sociais serão adicionados aqui após confirmação.', 'footer.socialNote':'Os links sociais são provisórios até a confirmação dos perfis oficiais.'
});
Object.assign(translations.ar, {
  'footer.eyebrow':'الأفكار الجيدة تبدأ بحوار', 'footer.ctaHeading':'لنبنِ معًا<br><span>شيئًا رائعًا.</span>',
  'footer.brandDescription':'استوديو إبداعي مستقل يبني علامات مميزة وتجارب رقمية بوضوح واستراتيجية وهدف.', 'footer.tagline':'نبني تجارب رقمية.',
  'footer.navHeading':'استكشف', 'footer.talk':'لنتحدث', 'footer.talkPlain':'لنتحدث', 'footer.contactHeading':'تواصل معنا',
  'footer.contactCopy':'زُر صفحة التواصل لوصف مشروعك. نموذج العرض التوضيحي غير متصل بعد.', 'footer.contactLink':'افتح نموذج التواصل <span aria-hidden="true">↗</span>',
  'footer.socialHeading':'تابعنا', 'footer.socialCopy':'ستُضاف روابط الحسابات الاجتماعية بعد تأكيدها.', 'footer.socialNote':'روابط الحسابات الاجتماعية مؤقتة حتى تأكيد الحسابات الرسمية.'
});

let activeLanguage = 'en';
const homeLabels = { en: 'Home', de: 'Startseite', es: 'Inicio', fr: 'Accueil', it: 'Home', pt: 'Início', ar: 'الرئيسية' };
const languagePicker = document.querySelector('.language-picker');
const languageTrigger = document.querySelector('.language-trigger');
const languageMenu = document.querySelector('#language-menu');
const selectedLanguage = document.querySelector('.selected-language');
const languageNames = { en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', pt: 'Português', ar: 'العربية' };
const languageOptions = [...(languageMenu?.querySelectorAll('[data-language]') || [])];

function setLanguageMenuOpen(isOpen) {
  if (!languagePicker || !languageTrigger || !languageMenu) return;
  languageMenu.hidden = !isOpen;
  languageTrigger.setAttribute('aria-expanded', String(isOpen));
  languagePicker.classList.toggle('open', isOpen);
  nav?.classList.toggle('language-open', isOpen);
}

languageTrigger?.addEventListener('click', () => {
  setLanguageMenuOpen(languageMenu?.hidden ?? true);
});
languageTrigger?.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    setLanguageMenuOpen(true);
    (languageOptions.find((option) => option.getAttribute('aria-checked') === 'true') || languageOptions[0])?.focus();
  }
});
languageOptions.forEach((option) => option.addEventListener('click', () => {
  applyLanguage(option.dataset.language);
  setLanguageMenuOpen(false);
  languageTrigger?.focus();
}));
languageMenu?.addEventListener('keydown', (event) => {
  const currentIndex = languageOptions.indexOf(document.activeElement);
  if (event.key === 'Escape') {
    setLanguageMenuOpen(false);
    languageTrigger?.focus();
  } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = (currentIndex + direction + languageOptions.length) % languageOptions.length;
    languageOptions[nextIndex]?.focus();
  } else if (event.key === 'Home') {
    event.preventDefault();
    languageOptions[0]?.focus();
  } else if (event.key === 'End') {
    event.preventDefault();
    languageOptions.at(-1)?.focus();
  }
});
document.addEventListener('click', (event) => {
  if (languagePicker && !languagePicker.contains(event.target)) setLanguageMenuOpen(false);
});

const applyLanguage = (language) => {
  const dictionary = translations[language] || translations.en;
  activeLanguage = language in translations ? language : 'en';
  dictionary['nav.home'] = homeLabels[activeLanguage] || 'Home';
  document.documentElement.lang = activeLanguage;
  document.documentElement.dir = activeLanguage === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (value !== undefined) element.innerHTML = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const value = dictionary[element.dataset.i18nPlaceholder];
    if (value !== undefined) element.setAttribute('placeholder', value);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const value = dictionary[element.dataset.i18nAria];
    if (value !== undefined) element.setAttribute('aria-label', value);
  });
  const metaDescription = document.querySelector('[data-i18n-meta="meta.description"]');
  if (metaDescription && dictionary['meta.description']) metaDescription.content = dictionary['meta.description'];
  menuButton?.setAttribute('aria-label', dictionary[menuButton.getAttribute('aria-expanded') === 'true' ? 'menu.close' : 'menu.open']);
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  if (selectedLanguage) selectedLanguage.textContent = languageNames[activeLanguage];
  languageOptions.forEach((option) => {
    const isCurrent = option.dataset.language === activeLanguage;
    option.setAttribute('aria-checked', String(isCurrent));
    option.classList.toggle('is-current', isCurrent);
  });
  try { localStorage.setItem('obsidian-language', activeLanguage); } catch {}
};

let storedLanguage = 'en';
try { storedLanguage = localStorage.getItem('obsidian-language') || 'en'; } catch {}
applyLanguage(storedLanguage);

