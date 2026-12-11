/* ==========================================================================
   LINUX SMA - DATA-DRIVEN STATIC ENGINE (100% HTML/CSS/JS)
   Always loads fresh data/content.json on HTTP servers (Nginx/localhost),
   supports file:// fallback without CORS errors, and live preview via postMessage.
   ========================================================================== */

let siteData = null;
let currentLang = localStorage.getItem('linuxsma_lang') || 'es';
let currentTheme = localStorage.getItem('linuxsma_theme') || 'dark';
let currentDistro = 'modern';

const fallbackData = {"meta": {"version": "1.0", "lastUpdated": "2026-12-10", "meetup": {"dateISOStart": "20261216T160000", "dateISOEnd": "20261216T180000", "summaryEs": "Reunión Linux SMA - Geek & Coffee", "summaryEn": "Linux SMA Gathering - Geek & Coffee", "location": "Geek & Coffee, Calz de La Aurora Local 3, Santa Cecilia, 37700 San Miguel de Allende, Gto."}}, "translations": {"es": {"nav_home": "Inicio", "nav_start": "Empezando", "nav_resources": "Recursos", "nav_news": "Noticias", "nav_flyer": "Flyer / Reunión", "hero_badge": "Próxima reunión: 16 de Diciembre • 4:00 PM • Geek & Coffee, SMA", "hero_title": "Linux SMA<br>Grupo de Usuarios de Linux", "hero_subtitle": "Linux es una alternativa gratuita al sistema operativo Windows de Microsoft y es muy utilizado por los profesionales de las tecnologías de la información en todo el mundo. Linux SMA es un grupo de usuarios de San Miguel de Allende dedicado a ayudar a los usuarios cotidianos a descubrir cómo puede satisfacer sus necesidades.", "cta_meetup": "Ver detalles de la reunión (16 Dic)", "cta_start": "Guía: Empezando con Linux", "privacy_note": "Cero rastreadores • Cero cookies de terceros", "why_title": "¿Por qué considerar Linux?", "why_desc": "Una alternativa gratuita, segura y flexible para los usuarios cotidianos en San Miguel de Allende.", "c1_t": "Extiende la vida útil de laptops usadas", "c1_d": "Muchas versiones diferentes son excelentes para los usuarios cotidianos que buscan una computadora portátil usada de bajo costo o quieren extender la vida de una máquina vieja que se vuelve cada vez más lenta. Incluso un sistema nuevo puede evitar el alto costo de las licencias.", "c2_t": "Gratuito y con soporte en Español e Inglés", "c2_d": "A diferencia de Windows, Linux es gratuito y recibe respaldo de una comunidad de millones de personas en todo el mundo. Es muy fácil cambiar de idioma entre el español y el inglés, lo que resulta útil aquí en San Miguel de Allende.", "quiz_t": "¿Qué distribución me conviene?", "quiz_d": "Selecciona el perfil de tu equipo para ver una recomendación:", "q_modern": "Laptop moderna / Uso general", "q_old": "Laptop antigua con pocos recursos", "q_win": "Acostumbrado a Windows", "c4_t": "Seguridad y herramientas incluidas", "c4_d": "Muchos usuarios piensan que es un sistema difícil sólo para expertos, pero la verdad es que es fácil de usar, incluye <strong>LibreOffice</strong> y es más seguro que Windows contra virus y malware.", "meetup_pill": "Unidos en Amistad • United in Friendship", "meetup_t": "Próxima Reunión Linux SMA — 16 de Diciembre", "meetup_d": "Acompáñanos en nuestra próxima reunión en San Miguel de Allende para resolver dudas, conocer otras personas interesadas en Linux o recibir ayuda con tu laptop.", "btn_ics": "📅 Guardar en Calendario (.ics)", "btn_flyer": "🖨️ Ver Flyer Imprimible", "start_badge": "Guía para usuarios nuevos de Ubuntu", "start_title": "Empezando con tu computadora Linux", "start_lead": "Has conseguido una computadora portátil vieja y alguien ha instalado Ubuntu en ella. Si eres usuario de Windows o Mac, quizás te preguntes por dónde empezar.", "s1_t": "1. Conoce el Tablero (Dock) y la Ayuda de Ubuntu", "s1_d": "Al iniciar sesión verás el tablero en el lado izquierdo con las aplicaciones más utilizadas: Firefox, Archivos, LibreOffice y Configuración. En la parte inferior izquierda está el menú de aplicaciones y el icono azul de <strong>Ayuda (?)</strong> con la guía oficial de Ubuntu.", "s2_t": "2. Cambia tu contraseña inicial", "s2_d": "Si la persona que instaló Ubuntu configuró una contraseña temporal, cámbiala por una propia siguiendo estos pasos:", "s2_l1": "Haz clic en los iconos de la esquina superior derecha para abrir el menú del sistema y selecciona <strong>Configuración</strong>.", "s2_l2": "En el panel izquierdo de Configuración, selecciona <strong>Usuarios</strong>.", "s2_l3": "Haz clic en el botón <strong>Desbloquear...</strong> en la esquina superior derecha e ingresa la contraseña temporal.", "s2_l4": "Haz clic en la fila de <strong>Contraseña</strong> para escribir y confirmar tu nueva contraseña personal.", "s3_t": "3. Cómo instalar aplicaciones", "s3_d": "Usa <strong>Ubuntu Software</strong> (el icono de la maleta naranja en el tablero) para explorar, buscar e instalar aplicaciones gratuitas como Zoom, VLC, GIMP o navegadores alternativos con un clic.", "s4_t": "4. ¿Necesito un programa antivirus?", "s4_d": "En general no necesitas comprar ni instalar antivirus comerciales como en Windows, ya que Linux cuenta con una arquitectura de permisos sólida y repositorios oficiales verificados. Mantén las actualizaciones del sistema activadas y usa contraseñas seguras.", "res_badge": "Enlaces, Distribuciones y Terminal", "res_title": "Recursos útiles sobre Linux", "res_lead": "Sitios oficiales donde puedes aprender más, descargar distribuciones de Linux, obtener LibreOffice y consultar comandos básicos.", "r_distros_t": "Distribuciones de Linux recomendadas", "r_ubuntu_d": "La distribución que solemos instalar por su facilidad de uso, estabilidad (versiones LTS) y gran comunidad de soporte.", "r_mx_d": "Alternativa ligera y muy estable recomendada por miembros de Linux SMA con casos de éxito comprobados rescatando laptops antiguas de pocos recursos.", "r_mint_d": "Muy popular entre quienes vienen de Windows por su diseño familiar, además de ofrecer ediciones ligeras para equipos antiguos.", "r_office_t": "LibreOffice (Alternativa gratuita a Microsoft Office)", "r_office_d": "LibreOffice viene incluido en Ubuntu y es compatible con documentos de Word, Excel y PowerPoint. También puedes descargarlo gratis para Windows y Mac.", "r_term_t": "Instalar archivos .deb desde la Terminal", "r_term_d": "Algunos programas ofrecen descargas directas como archivos <code>.deb</code> (similares a los <code>.exe</code> de Windows). Puedes instalarlos abriendo la Terminal con estos comandos:", "cmd1_label": "Actualizar la lista de paquetes y el sistema:", "cmd2_label": "Instalar un archivo .deb desde tu carpeta Descargas:", "copy_btn": "Copiar", "news_badge": "Bitácora Comunitaria • Eventos y Crónicas", "news_title": "Noticias y Reuniones de Linux SMA", "news_lead": "Crónicas de nuestras reuniones presenciales, avances del grupo y próximos encuentros en San Miguel de Allende.", "flyer_badge": "Aviso de Reunión • Material Imprimible", "flyer_title": "Reunión del Grupo de Usuarios Linux SMA", "flyer_lead": "Comparte esta invitación o imprímela para invitar a otras personas en San Miguel de Allende interesadas en conocer Linux.", "f_card_title": "Descubre Linux en San Miguel de Allende", "f_card_sub": "Una alternativa gratuita, rápida y segura para tu computadora", "f_b1": "💻 <strong>Para usuarios cotidianos:</strong> No necesitas ser experto en informática. Aprende cómo usar Linux para navegar, escribir documentos y correo.", "f_b2": "♻️ <strong>Aprovecha equipos usados:</strong> Dale nueva vida a una laptop vieja y lenta con sistemas como Ubuntu o MX Linux sin gastar en licencias.", "f_b3": "🌐 <strong>Bilingüe (Español / Inglés):</strong> Reunión abierta para conversar, resolver dudas y compartir experiencias.", "f_date_label": "FECHA Y HORA:", "f_date_val": "Miércoles 16 de Diciembre de 2026 • A partir de las 4:00 PM", "f_loc_label": "LUGAR:", "f_loc_val": "Geek & Coffee (Calz. de La Aurora Local 3, Santa Cecilia, San Miguel de Allende, Gto.)", "f_comm_title": "Comunidad en línea", "f_comm_desc": "Próximamente abriremos nuestro grupo comunitario para mantenernos en contacto entre reuniones:", "btn_print": "🖨️ Imprimir Flyer", "footer_copy": "&copy; 2026 Richard Trimble &bull; Actualizado por Richard Trimble y EMT", "footer_tux": "Imagen de Tux por <a href='https://en.wikipedia.org/wiki/Tux_(mascot)' target='_blank' rel='noopener'>Larry Ewing, Simon Budig y Garrett LeSage</a> (Wikipedia).", "meetup_meta_loc": "📍 Geek & Coffee, SMA", "meetup_meta_date": "📅 16 Dic 2026 • 4:00 PM"}, "en": {"nav_home": "Home", "nav_start": "Getting Started", "nav_resources": "Resources", "nav_news": "News", "nav_flyer": "Flyer / Meetup", "hero_badge": "Next gathering: December 16 • 4:00 PM • Geek & Coffee, SMA", "hero_title": "Linux SMA<br>Linux Users Group", "hero_subtitle": "Linux is a free alternative to Microsoft's Windows operating system and is widely used by information technology professionals around the world. Linux SMA is a San Miguel de Allende user group dedicated to helping everyday users discover how it can meet their needs.", "cta_meetup": "View Dec 16 Meetup Details", "cta_start": "Guide: Getting Started", "privacy_note": "Zero trackers • Zero third-party cookies", "why_title": "Why consider Linux?", "why_desc": "A free, secure, and flexible alternative for everyday users in San Miguel de Allende.", "c1_t": "Extend the life of used laptops", "c1_d": "Many different versions are great for everyday users looking for an inexpensive used laptop or wanting to extend the life of an older machine that is getting slower and slower. Even a new system can avoid the high cost of licenses.", "c2_t": "Free & easy to switch between Spanish and English", "c2_d": "Unlike Windows, Linux is free and backed by a community of millions of people worldwide. It is very easy to switch languages between Spanish and English, which is useful here in San Miguel de Allende.", "quiz_t": "Which distribution fits your laptop?", "quiz_d": "Select your computer profile to see a recommendation:", "q_modern": "Modern laptop / General use", "q_old": "Older laptop with low resources", "q_win": "Used to Windows layout", "c4_t": "Security & office tools included", "c4_d": "Many users think it is a difficult system only for experts, but the truth is that it is easy to use, includes <strong>LibreOffice</strong>, and is safer than Windows against viruses and malware.", "meetup_pill": "United in Friendship • Unidos en Amistad", "meetup_t": "Next Linux SMA Gathering — December 16", "meetup_d": "Join us at our next gathering in San Miguel de Allende to ask questions, meet other people interested in Linux, or get help with your laptop.", "btn_ics": "📅 Add to Calendar (.ics)", "btn_flyer": "🖨️ View Printable Flyer", "start_badge": "Welcome Guide for New Ubuntu Users", "start_title": "Getting started with your Linux laptop", "start_lead": "So you've gotten an old laptop and someone has installed Ubuntu on it. If you're a Windows or Mac user, you may be wondering where to start.", "s1_t": "1. Know the Dock and Ubuntu Help", "s1_d": "When you log in, you'll see the dock on the left side with your most-used apps: Firefox, Files, LibreOffice, and Settings. At the bottom-left is the App Menu and the blue <strong>Help (?)</strong> icon containing the official Ubuntu desktop guide.", "s2_t": "2. Change your initial password", "s2_d": "If the person who installed Ubuntu set up a temporary password, change it to your own following these steps:", "s2_l1": "Click the system icons in the top-right corner to open the system menu and select <strong>Settings</strong>.", "s2_l2": "In the left sidebar of Settings, select <strong>Users</strong>.", "s2_l3": "Click the <strong>Unlock...</strong> button in the top-right corner and enter the temporary password.", "s2_l4": "Click the <strong>Password</strong> row to type and confirm your new personal password.", "s3_t": "3. How to install applications", "s3_d": "Use <strong>Ubuntu Software</strong> (the orange suitcase icon on the dock) to browse, search, and install free applications such as Zoom, VLC, GIMP, or alternative web browsers with one click.", "s4_t": "4. Do I need an anti-virus program?", "s4_d": "In general, you do not need to buy or install commercial anti-virus programs like on Windows, as Linux has a strong permission model and verified official repositories. Simply keep system updates enabled and use strong passwords.", "res_badge": "Links, Distributions & Terminal", "res_title": "Useful Linux Resources", "res_lead": "Official websites where you can learn more, download Linux distributions, get LibreOffice, and check basic terminal commands.", "r_distros_t": "Recommended Linux Distributions", "r_ubuntu_d": "The distribution we typically install for its ease of use, stability (LTS releases), and large support community.", "r_mx_d": "Lightweight and rock-solid alternative recommended by Linux SMA members with proven success stories reviving low-resource laptops.", "r_mint_d": "Very popular for those coming from Windows thanks to its familiar layout, plus lightweight editions for older laptops.", "r_office_t": "LibreOffice (Free alternative to Microsoft Office)", "r_office_d": "LibreOffice comes pre-installed on Ubuntu and works with Word, Excel, and PowerPoint files. You can also download it for free on Windows and Mac.", "r_term_t": "Installing .deb files from Terminal", "r_term_d": "Some programs provide direct downloads as <code>.deb</code> files (similar to <code>.exe</code> files on Windows). You can install them by opening Terminal and running:", "cmd1_label": "Update package list and system:", "cmd2_label": "Install a downloaded .deb file from your Downloads folder:", "copy_btn": "Copy", "news_badge": "Community Log • Events & Recaps", "news_title": "Linux SMA News & Gatherings", "news_lead": "Recaps of our in-person meetups, group milestones, and upcoming gatherings in San Miguel de Allende.", "flyer_badge": "Meetup Announcement • Printable Flyer", "flyer_title": "Linux SMA Users Group Gathering", "flyer_lead": "Share this invitation or print it out to invite others in San Miguel de Allende interested in learning about Linux.", "f_card_title": "Discover Linux in San Miguel de Allende", "f_card_sub": "A free, fast, and secure alternative for your computer", "f_b1": "💻 <strong>For everyday users:</strong> You don't need to be an IT expert. Learn how to use Linux for web browsing, documents, and email.", "f_b2": "♻️ <strong>Make the most of used hardware:</strong> Breathe new life into a slow, older laptop with Ubuntu or MX Linux without paying for expensive licenses.", "f_b3": "🌐 <strong>Bilingual (Spanish / English):</strong> Open gathering to chat, ask questions, and share experiences.", "f_date_label": "DATE & TIME:", "f_date_val": "Wednesday, December 16, 2026 • Starting at 4:00 PM", "f_loc_label": "LOCATION:", "f_loc_val": "Geek & Coffee (Calz. de La Aurora Local 3, Santa Cecilia, San Miguel de Allende, Gto.)", "f_comm_title": "Online Community", "f_comm_desc": "We will soon open our community group to stay in touch between gatherings:", "btn_print": "🖨️ Print Flyer", "footer_copy": "&copy; 2026 Richard Trimble &bull; Updated by Richard Trimble and EMT", "footer_tux": "Tux image by <a href='https://en.wikipedia.org/wiki/Tux_(mascot)' target='_blank' rel='noopener'>Larry Ewing, Simon Budig, and Garrett LeSage</a> (Wikipedia).", "meetup_meta_loc": "📍 Geek & Coffee, SMA", "meetup_meta_date": "📅 Dec 16, 2026 • 4:00 PM"}}, "distroRecommendations": {"es": {"modern": "<strong>Ubuntu Desktop:</strong> La opción que recomendamos por su facilidad de uso, excelente documentación y soporte.", "old": "<strong>MX Linux:</strong> Alternativa ligera y muy estable recomendada por miembros de Linux SMA, con casos de éxito comprobados reviviendo laptops antiguas con pocos recursos.", "win": "<strong>Linux Mint (Cinnamon):</strong> Ofrece un menú de inicio y barra inferior muy familiares para usuarios de Windows."}, "en": {"modern": "<strong>Ubuntu Desktop:</strong> Our go-to recommendation for ease of use, thorough documentation, and community support.", "old": "<strong>MX Linux:</strong> Lightweight and rock-solid alternative recommended by Linux SMA members, with proven success stories reviving older low-resource laptops.", "win": "<strong>Linux Mint (Cinnamon):</strong> Offers a classic start menu and bottom taskbar familiar to Windows users."}}, "newsPosts": [{"id": "post-18-nov-2026", "image": "assets/reunion-18-nov-2026.webp", "showCalendarBtn": false, "es": {"tag": "Primera Reunión", "date": "18 de Noviembre, 2026 • San Miguel de Allende", "caption": "Encuentro inaugural de Linux SMA en San Miguel de Allende (18 de noviembre de 2026).", "title": "Primera reunión presencial de Linux SMA: arrancamos comunidad en San Miguel de Allende", "paragraphs": ["El pasado <strong>18 de noviembre de 2026</strong> celebramos nuestra primera reunión presencial de <strong>Linux SMA</strong> en San Miguel de Allende, marcando el inicio formal de este espacio abierto para compartir experiencias y ayudar a usuarios cotidianos a aprovechar Linux.", "Durante la charla intercambiamos experiencias reales sobre la recuperación de laptops antiguas con distribuciones ligeras como <strong>MX Linux</strong> y <strong>Ubuntu</strong>, el soporte bilingüe (español e inglés) y la importancia de acercar el software libre sin barreras técnicas a cualquier persona interesada.", "Gracias a quienes asistieron e hicieron posible este primer encuentro. ¡Nos vemos en la próxima sesión del <strong>16 de diciembre</strong>!"], "ctaText": "Ver convocatoria para el 16 de Diciembre →", "ctaLink": "flyer.html"}, "en": {"tag": "First Meetup", "date": "November 18, 2026 • San Miguel de Allende", "caption": "Inaugural Linux SMA gathering in San Miguel de Allende (November 18, 2026).", "title": "First in-person Linux SMA meetup: launching our community in San Miguel de Allende", "paragraphs": ["On <strong>November 18, 2026</strong>, we held our very first in-person <strong>Linux SMA</strong> gathering in San Miguel de Allende, marking the start of an open space to share experiences and help everyday users get the most out of Linux.", "During our conversation, we shared real-world experiences reviving older laptops with lightweight distributions like <strong>MX Linux</strong> and <strong>Ubuntu</strong>, bilingual support (Spanish and English), and making free software approachable without technical barriers.", "Thank you to everyone who joined and made this first gathering happen. See you at our next session on <strong>December 16</strong>!"], "ctaText": "View December 16 Meetup Details →", "ctaLink": "flyer.html"}}, {"id": "post-16-dic-2026", "image": "", "showCalendarBtn": true, "es": {"tag": "Próximo Evento", "date": "16 de Diciembre, 2026 • 4:00 PM • Geek & Coffee, SMA", "caption": "", "title": "Segunda reunión abierta: diagnóstico de laptops y primeros pasos", "paragraphs": ["Nos reuniremos este <strong>miércoles 16 de diciembre a partir de las 4:00 PM</strong> en <strong>Geek & Coffee</strong> (Calz. de La Aurora Local 3, Santa Cecilia, San Miguel de Allende) para hacer comunidad, compartir experiencias, resolver dudas y charlar sobre Linux.", "La entrada es libre y sin costo; agradecemos apoyar a la cafetería con un consumo mínimo por prestarnos el espacio."], "ctaText": "🖨️ Ver Flyer Imprimible", "ctaLink": "flyer.html"}, "en": {"tag": "Upcoming Event", "date": "December 16, 2026 • 4:00 PM • Geek & Coffee, SMA", "caption": "", "title": "Second open gathering: laptop checkups and getting started", "paragraphs": ["Join us this <strong>Wednesday, December 16 starting at 4:00 PM</strong> at <strong>Geek & Coffee</strong> (Calz. de La Aurora Local 3, Santa Cecilia, San Miguel de Allende) to build community, share experiences, answer questions, and chat about Linux.", "Free admission—we kindly suggest ordering a drink or snack to thank our host café for the space."], "ctaText": "🖨️ View Printable Flyer", "ctaLink": "flyer.html"}}]};

async function loadSiteData() {
  // On file:// protocol browsers block fetch() due to CORS; use fallbackData directly
  if (window.location.protocol === 'file:') {
    siteData = fallbackData;
    applyLanguage(currentLang);
    return;
  }

  // On Nginx / localhost, always fetch the latest data/content.json bypassing browser cache
  try {
    const response = await fetch('data/content.json?v=' + Date.now(), { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    siteData = await response.json();
  } catch (err) {
    siteData = fallbackData;
  }
  applyLanguage(currentLang);
}

// Live preview receiver from local_editor/admin.html
window.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'LINUXSMA_PREVIEW_DATA' && event.data.payload) {
    siteData = event.data.payload;
    if (event.data.lang) currentLang = event.data.lang;
    if (event.data.theme) applyTheme(event.data.theme);
    applyLanguage(currentLang);
  }
});

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('linuxsma_lang', lang);
  document.documentElement.lang = lang;
  const langLabel = document.getElementById('langLabel');
  if (langLabel) langLabel.textContent = lang === 'es' ? 'EN' : 'ES';

  if (!siteData) return;

  const dict = siteData.translations[lang] || {};
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  const distroOut = document.getElementById('distroOutput');
  if (distroOut && siteData.distroRecommendations && siteData.distroRecommendations[lang]) {
    distroOut.innerHTML = siteData.distroRecommendations[lang][currentDistro] || '';
  }

  renderNewsFeed();
}

function renderNewsFeed() {
  const feedContainer = document.getElementById('dynamicNewsFeed');
  if (!feedContainer || !siteData || !siteData.newsPosts) return;

  const dict = siteData.translations[currentLang] || {};
  feedContainer.innerHTML = siteData.newsPosts.map(post => {
    const p = post[currentLang] || post.es;
    const mediaHtml = post.image
      ? `<div class="blog-media"><img src="${post.image}" alt="${p.title}" loading="lazy"></div>`
      : '';
    const captionHtml = (post.image && p.caption)
      ? `<div class="blog-caption">${p.caption}</div>`
      : '';
    const paragraphsHtml = (p.paragraphs || []).map(txt => `<p>${txt}</p>`).join('');
    const icsBtn = post.showCalendarBtn
      ? `<button class="btn-primary" onclick="downloadICS()">${dict.btn_ics || '📅 .ics'}</button>`
      : '';
    const ctaBtn = (p.ctaText && p.ctaLink)
      ? `<a href="${p.ctaLink}" class="btn-secondary">${p.ctaText}</a>`
      : '';

    return `
      <article class="blog-post" id="${post.id}">
        ${mediaHtml}
        ${captionHtml}
        <div class="blog-body">
          <div class="blog-meta">
            <span class="blog-tag">${p.tag}</span>
            <span>${p.date}</span>
          </div>
          <h2>${p.title}</h2>
          ${paragraphsHtml}
          <div style="margin-top: 20px; display: flex; flex-wrap: wrap; gap: 10px;">
            ${icsBtn}
            ${ctaBtn}
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('linuxsma_theme', theme);
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('themeIcon');
  if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  loadSiteData();

  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLanguage(currentLang === 'es' ? 'en' : 'es');
    });
  }

  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }
});

function selectDistro(type, btn) {
  currentDistro = type;
  document.querySelectorAll('.quiz-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  const out = document.getElementById('distroOutput');
  if (out && siteData) {
    out.innerHTML = siteData.distroRecommendations[currentLang][type];
  }
}

function copyCommand(cmdId, btnId) {
  const cmd = document.getElementById(cmdId).textContent;
  navigator.clipboard.writeText(cmd).then(() => {
    const label = document.querySelector(`#${btnId} span`);
    const original = label.textContent;
    label.textContent = currentLang === 'es' ? '¡Copiado!' : 'Copied!';
    setTimeout(() => { label.textContent = original; }, 1800);
  });
}

function downloadICS() {
  const m = (siteData && siteData.meta && siteData.meta.meetup) ? siteData.meta.meetup : fallbackData.meta.meetup;
  const summary = currentLang === 'es' ? m.summaryEs : m.summaryEn;
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Linux SMA//User Group//ES",
    "BEGIN:VEVENT",
    "DTSTART:" + m.dateISOStart,
    "DTEND:" + m.dateISOEnd,
    "SUMMARY:" + summary,
    "DESCRIPTION:Linux SMA - Unidos en Amistad / United in Friendship.",
    "LOCATION:" + m.location,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "Linux_SMA_Meetup.ics";
  link.click();
}
