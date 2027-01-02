// Panamanian Spanish (es-PA) translation pack for Personal Cybersecurity Plan
// Lazy-loaded on demand by window.CyberI18n (in site.js) when Spanish is active or selected.
(function () {
  if (!window.CyberI18n || typeof window.CyberI18n.registerPack !== "function") return;

  const UI_ES = {
    brandTitle: "Plan Personal de Ciberseguridad",
    brandSub: "Pasos tranquilos y claros para tu casa y tus cuentas",
    mobileBrand: "Plan de Ciberseguridad",
    menuBtn: "Menú",
    closeBtn: "Cerrar",
    overviewLink: "Resumen del Plan",
    areasDone: (done, total) => `${done} de ${total} áreas listas`,
    sidebarFooter: "Tu progreso se guarda en privado en tu navegador — nada se envía a ningún servidor.",
    legalLink: "Términos de Servicio y Aviso Legal",
    footerDisclaimer: 'Guía educativa solamente — se ofrece "tal cual" sin garantía. Tu progreso se guarda en privado en tu navegador.',
    groups: {
      start: "Empieza Aquí",
      guides: "Guías de Protección",
      resources: "Recursos"
    },
    pages: {
      overview: "Resumen del Plan",
      calm: "¡Tú Puedes Hacerlo!",
      router: "Protege tu Router",
      "isp-risks": "Riesgos del Router del Proveedor",
      "buying-router": "Comprar tu Propio Router",
      "configure-router": "Configurar tu Router",
      "configure-isp": "Configurar Router del Proveedor",
      passwords: "Gestores de Contraseñas",
      scans: "Escaneos de Seguridad",
      preparedness: "Preparación ante Apagones",
      "identity-defense": "Bloqueo de Crédito y SIM",
      "boost-mobile": "Guía de Boost Mobile",
      "yubikey-guide": "Guía Paso a Paso de YubiKey",
      "bank-protection": "Seguro Bancario vs. Fraude",
      hacked: "¡Creo que Me Hackearon!",
      "dns-hijacking": "Secuestro DNS (Visual 1 Pág.)",
      "firewall-behind-isp": "Firewall Tras Caja ISP (1 Pág.)",
      "video-help": "Ayuda en YouTube"
    },
    steps: {
      hacked: [
        "Desconectar y cambiar de equipo",
        "Llamar detrás de tu tarjeta",
        "Cambiar correo y contraseñas",
        "Revisar puertas traseras ocultas",
        "Escanear, congelar y avisar"
      ],
      "identity-defense": [
        "Congelar crédito / Alertas APC",
        "PIN de portabilidad y SIM",
        "Dejar atrás códigos SMS",
        "Revisar reenvíos de correo"
      ],
      "configure-router": [
        "Retirar router del proveedor",
        "Configurar tu router nuevo",
        "Actualizaciones y acceso remoto"
      ],
      "configure-isp": [
        "Cambiar clave de administrador",
        "Nombre y clave Wi-Fi",
        "Apagar acceso remoto, WPS y UPnP",
        "Recordatorio mensual"
      ],
      passwords: [
        "Elegir gestor de contraseñas",
        "Frase maestra y respaldos",
        "Proteger tus 3 cuentas clave",
        "Apagar guardado del navegador"
      ],
      scans: [
        "Revisar filtraciones de correo",
        "Revisar Wi-Fi y router",
        "Escaneo de malware y sistema",
        "Guardar VirusTotal"
      ],
      preparedness: [
        "Respaldo financiero",
        "Guardar documentos offline",
        "Reserva de 3 a 7 días",
        "Ignorar estafas de apagones"
      ]
    },
    levels: {
      basic: "Básico",
      intermediate: "Intermedio",
      advanced: "Avanzado"
    },
    levelMeta: {
      basic: "Solo los pasos esenciales y fáciles para empezar",
      intermediate: "Agrega controles más fuertes de red, privacidad y Modo Puente",
      advanced: "Protección completa: Firewalla, KeePassXC, lista MAC y cinta térmica"
    },
    levelChecklists: {
      basic: {
        eyebrow: "Nivel Básico &bull; Empieza Aquí",
        title: "5 guías principales — haz una a la vez",
        note: "Cada fila abre 1 guía con sus propios 4 pasos cortos y guarda tu avance automáticamente.",
        items: [
          "Asegura el Wi-Fi de tu Casa (Guía de Router)",
          "Gestores de Contraseñas y 2 Pasos (2FA)",
          "Congelar Crédito y Defensa de tu SIM",
          "Escaneos de Seguridad y Revisión Mensual",
          "Preparación ante Caídas (Plan 3 Días)"
        ]
      },
      intermediate: {
        eyebrow: "Nivel Intermedio &bull; Suma sobre Básico",
        title: "4 mejoras útiles cuando te sientas listo",
        note: "Incluye todo lo de Básico, más estos refuerzos para tu hogar y respaldos.",
        items: [
          "Pon la caja del proveedor en Modo Puente detrás de tu router",
          "Separa Wi-Fi de Invitados/Smart-Home y usa DNS seguro",
          "Imprime respaldos de emergencia sin rotular (etiquetadora)",
          "Revisa puertos abiertos del router y limpia apps viejas"
        ]
      },
      advanced: {
        eyebrow: "Nivel Avanzado &bull; Opciones Extra",
        title: "4 defensas opcionales de máxima privacidad",
        note: "Totalmente opcional — para quienes buscan privacidad y hardware extra.",
        items: [
          "Agrega un firewall dedicado Firewalla con cuarentena",
          "Usa una bóveda 100% local sin nube (KeePassXC)",
          "Agrega llaves físicas de seguridad (YubiKey)",
          "Activa lista blanca MAC y destrucción de cinta térmica"
        ]
      }
    },
    calmPill: "Respiro tranquilo",
    calmPillTitle: "¿Te sientes nervioso? Prueba técnicas de calma de 1 minuto",
    calmRibbonHtml: `<span><strong>¡Tú puedes hacerlo!</strong> ¿Te sientes un poco nervioso o abrumado con temas de tecnología?</span><a class="calm-ribbon-link" href="you-can-do-this.html" data-calm-link="true">Prueba técnicas rápidas de calma &rarr;</a>`,
    resetBtn: "Reiniciar",
    printBtn: "Imprimir / Guardar PDF",
    helpBtn: "¿Cómo me ayuda esto?",
    glossary: {
      ip: {
        title: "Dirección IP del Router (ej., 192.168.0.1)",
        body: "Piensa en esto como la extensión telefónica interna de tu router. Escribir esos números en Chrome o Safari abre la pantalla de ajustes de tu router dentro de tu casa (nunca sale a internet)."
      },
      rj45: {
        title: "Cable RJ45 (Cable de Red Ethernet)",
        body: "Es el cable de internet estándar con conector cuadrado que hace clic — se parece a un enchufe viejo de teléfono fijo, solo un poquito más ancho."
      },
      ssid: {
        title: "SSID (Nombre de tu Wi-Fi)",
        body: "Es simplemente la palabra técnica para el nombre de tu red Wi-Fi — el que ves cuando conectas tu celular."
      },
      wpa3: {
        title: "WPA3 / WPA2 (Cerradura de tu Wi-Fi)",
        body: "Es la cerradura moderna que cifra tu Wi-Fi para que nadie afuera pueda leer lo que haces. Elige siempre WPA3 o WPA2/WPA3 cuando aparezca."
      },
      wps: {
        title: "WPS (Botón Rápido de Wi-Fi)",
        body: "Un atajo viejo con botón para conectar equipos sin escribir clave. Los atacantes pueden adivinar su código rápido — apagarlo mantiene fuera a extraños."
      },
      upnp: {
        title: "UPnP (Apertura Automática de Puertos)",
        body: "Una función que deja que apps abran puertas en tu firewall sin preguntarte. Apagarlo impide que un virus abra puertas ocultas en tu red."
      },
      bridge: {
        title: "Modo Puente (Bridge Mode)",
        body: "Apaga el cerebro y el Wi-Fi de la caja del proveedor para que actúe solo como un tubo directo hacia tu propio router seguro."
      },
      dns: {
        title: "DNS (La Guía Telefónica de Internet)",
        body: "Traduce nombres de sitios a direcciones de red. Cambiarlo a Quad9 o Cloudflare bloquea páginas conocidas de estafas y virus automáticamente."
      },
      mac: {
        title: "Dirección MAC",
        body: "Es un número de serie único grabado en cada celular, laptop o televisor — como la placa única de cada dispositivo en tu Wi-Fi."
      },
      "2fa": {
        title: "Verificación en 2 Pasos (2FA)",
        body: "Un segundo candado en tu cuenta: aunque alguien robe tu contraseña, igual necesitaría un código temporal de 6 dígitos en tu celular para entrar."
      },
      cgnat: {
        title: "CGNAT (IP Residencial Compartida)",
        body: "Cuando tu compañía de internet comparte una sola dirección pública entre varias casas a la vez — muy común en planes residenciales de Tigo y +Móvil."
      },
      tr069: {
        title: "TR-069 (Control Remoto del Proveedor)",
        body: "El canal técnico que usan las compañías de internet para entrar a distancia a los módems alquilados, enviar cambios o reiniciarlos desde su oficina."
      },
      simswap: {
        title: "SIM-Swapping (Robo de tu Número Celular)",
        body: "Cuando un estafador engaña a tu operadora celular para pasar tu número a su propio chip SIM y así recibir los códigos SMS de tu banco en vez de ti."
      },
      creditfreeze: {
        title: "Congelación de Crédito (Credit Freeze)",
        body: "Un candado gratuito en tu buró de crédito que impide abrir tarjetas o préstamos nuevos a tu nombre — sin afectar tus tarjetas actuales ni tu puntaje."
      }
    },
    helpModal: {
      eyebrow: "Beneficios Reales &bull; Sin Tecnicismos",
      title: "¿Cómo Me Ayuda Esto?",
      intro: "No tienes que hacerlo todo para estar mucho más protegido. Incluso completar <strong>solo 1 o 2 pasos rápidos</strong> bloquea la gran mayoría de los ataques del día a día.",
      partialHeading: "Incluso si solo haces algunos consejos",
      partialItems: [
        ["Protege toda tu casa de una sola vez", "Asegurar o cambiar el router del proveedor cuida a la vez cada celular, computadora y televisor en tu Wi-Fi."],
        ["Frena el efecto dominó en tus cuentas", "Claves únicas + verificación en 2 pasos en tu correo y banco evitan que una filtración pequeña abra acceso a tu dinero."],
        ["Detecta fugas y enlaces falsos a tiempo", "Chequeos gratuitos de 2 minutos te avisan si tu correo se filtró o si un archivo sospechoso trae virus."]
      ],
      allHeading: "Si completas las 5 guías rápidas",
      allItems: [
        ["Tranquilidad ante apagones bancarios o de servicios", "Un segundo banco, documentos guardados fuera de línea y una reserva de 3–7 días convierten una caída de días en una molestia menor."],
        ["Cero estrés técnico ni programas pesados", "Avanzas a tu ritmo (Básico, Intermedio o Avanzado) usando herramientas confiables, en su mayoría gratuitas y sin cuotas ocultas."],
        ["100% privado y listo para compartir en familia", "Nada de lo que marcas sale de tu navegador, y puedes imprimir cualquier guía para hacerla con calma junto a tu familia."]
      ],
      closeBtn: "¡Entendido — vamos allá!",
      overviewBtn: "Ir al Resumen del Plan &rarr;"
    },
    progressComplete: (done, total) => `${done} de ${total} ${total === 1 ? "paso listo" : "pasos listos"}`,
    bonusCount: (done, total) => `${done} de ${total} opcionales`,
    stepperShowAll: "Mostrar todos los pasos",
    stepperOneAtATime: "Un paso a la vez",
    stepperPrev: "\u2190 Paso anterior",
    stepperNext: "Siguiente paso \u2192",
    stepperQuickCheck: "Ir a la verificación rápida \u2193",
    stepperOf: (cur, total) => `Paso ${cur} de ${total}<span class="stepper-kbd-hint">(&larr;/&rarr;)</span>`,
    completionTitle: "¡Guía completada — excelente trabajo!",
    completionSub: "Tu progreso quedó guardado y tu casa está mucho más segura hoy.",
    nextByPage: {
      "configure-router": "Siguiente: Gestores de Contraseñas \u2192",
      "configure-isp": "Siguiente: Gestores de Contraseñas \u2192",
      passwords: "Siguiente: Bloqueo de Crédito y SIM \u2192",
      "identity-defense": "Siguiente: Escaneos de Seguridad \u2192",
      scans: "Siguiente: Preparación ante Apagones \u2192",
      preparedness: "Ver Resumen del Plan \u2192",
      hacked: "Ir a Bloqueo de Crédito y SIM \u2192"
    }
  };

  // Page-by-page Panamanian Spanish translations (selectors target text/innerHTML containers without touching <input> nodes)
  const PAGE_ES = {
    "isp-risks": {
      docTitle: "Riesgos del Router del Proveedor — Protege tu Router",
      html: [
        [".top-bar .eyebrow", "Protege tu Router &bull; Parte 1 de 3"],
        [".top-bar h1", "Riesgos del Router del Proveedor"],
        [".top-bar .subtitle", "Por qué el router que te entrega la compañía de internet es el punto más débil de tu red en casa — y cómo elegir tu siguiente paso."],
        [".section-title", 0, "Por Qué Esto Importa"],
        [".risk-card.high .badge", "Riesgo Alto"],
        [".risk-card.high h2", "Router del Proveedor (Tigo / +Móvil)"],
        [".risk-card.high p", "Los equipos del proveedor incluyen una puerta trasera de acceso remoto para soporte técnico y suelen recibir actualizaciones de seguridad lentas. Incluso si cambias tus ajustes, el proveedor puede seguir entrando o reiniciar el equipo a distancia."],
        [".risk-card.low .badge", "Riesgo Muy Bajo"],
        [".risk-card.low h2", "Tu Propio Router (Sin Caja del Proveedor)"],
        [".risk-card.low p", "Devolver el router del proveedor elimina esa puerta trasera por completo. Tu propio router maneja tu Wi-Fi, se actualiza automáticamente y bloquea cualquier control externo."],
        [".scenario-box", `<strong>¿Qué pasa si hackean a Tigo o +Móvil?</strong> Como sus sistemas de soporte mantienen acceso remoto a cada router alquilado, los atacantes que entren a Tigo o +Móvil también podrían tomar control de tu router en casa sin que te des cuenta. Desde ahí podrían intentar redirigirte a páginas falsas de tu banco o correo, ver qué sitios visita tu familia o sondear los celulares y computadoras en tu Wi-Fi. <strong>Incluso después de que el proveedor descubra y expulse a los atacantes</strong>, los cambios de DNS, cuentas ocultas o firmware alterado en routers alquilados pueden seguir activos hasta reiniciar de fábrica o reemplazar el equipo. <em>Dato tranquilo:</em> el cifrado HTTPS igual les impide leer sesiones activas de tu banco o correo directamente. Reemplazar el router del proveedor es la única forma de proteger cada app y equipo en tu Wi-Fi y frenar el sondeo interno &mdash; y si aún no puedes cambiarlo, activar <a href="configure-isp.html#ispBrowserShieldBox"><strong>DNS Seguro + Solo HTTPS</strong></a> en tu navegador con un gestor de contraseñas igual protege tu navegador contra redirecciones falsas (aunque el DNS del navegador por sí solo no protege otras apps, televisores/impresoras ni impide que un router hackeado sondee tu Wi-Fi).`],
        ["#dnsInfographicBanner", `<span><strong>Guía Visual de 1 Página: Por Qué &ldquo;amazon.com&rdquo; No Existe</strong> &mdash; Mira cómo los dominios son claves de búsqueda, cómo un hackeo al proveedor secuestra tu DNS y 4 formas de frenarlo.</span><a class="btn-link primary" href="dns-hijacking.html">Abrir Infografía (1 Pág.) &rarr;</a>`],
        ["#firewallInfographicBanner", `<span><strong>Guía Visual de 1 Página: Firewall Detrás de la Caja del ISP</strong> &mdash; ¿No puedes quitar el router del proveedor? Mira sus pros, contras y si poner tu propio router detrás te protege igual.</span><a class="btn-link primary" href="firewall-behind-isp.html">Abrir Guía (1 Pág.) &rarr;</a>`],
        [".section-title", 1, "Elige tu Camino"],
        ['[data-choice="replace"] .path-pill', "Mejor Opción &bull; Riesgo Muy Bajo"],
        ['[data-choice="replace"] h3', "Puedo Reemplazar el Router del Proveedor"],
        ['[data-choice="replace"] p', `Desconecta y devuelve la caja del proveedor, compra tu propio router seguro y conecta tu cable de internet (<span class="jargon-tip" data-term="rj45">RJ45</span>) directamente en él.`],
        ['[data-choice="replace"] .path-choice-cta', "Siguiente: Comprar tu Propio Router &rarr;"],
        ['[data-choice="keep-isp"] .path-pill', "Plan Alterno &bull; Riesgo Moderado"],
        ['[data-choice="keep-isp"] h3', "Tengo que Quedarme con el Router del Proveedor"],
        ['[data-choice="keep-isp"] p', `Refuerza la configuración del router del proveedor — o ponlo en <span class="jargon-tip" data-term="bridge">Modo Puente</span> estricto (Bridge Mode) detrás de tu propio router.`],
        ['[data-choice="keep-isp"] .path-choice-cta', "Ir a: Configurar Router del Proveedor &rarr;"]
      ]
    },

    "buying-router": {
      docTitle: "Comprar tu Propio Router — Protege tu Router",
      html: [
        [".top-bar .eyebrow", "Protege tu Router &bull; Parte 2 de 3"],
        [".top-bar h1", "Comprar tu Propio Router"],
        [".top-bar .subtitle", "Elige un router confiable, con actualizaciones activas, control local y cero cuotas mensuales obligatorias."],
        [".section-title", 0, "Routers Validados por Seguridad"],
        [".pick-card.featured .path-pill", "Mejor Equilibrio General"],
        [".pick-card.featured h2", `<span class="router-tip" tabindex="0" role="button" aria-expanded="false">Ubiquiti UniFi<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Ubiquiti UniFi &mdash; Mejor Equilibrio General</strong><ul><li>Confiabilidad sólida y actualizaciones rápidas de seguridad</li><li>Control local &mdash; sin puerta trasera obligatoria ni pagos mensuales</li><li>Opciones simples todo-en-uno: <em>Express 7</em> (apartamentos/casas pequeñas) o <em>Dream Router 7</em> (casas grandes)</li></ul></span></span>`],
        [".pick-card.featured > p", "La mejor opción para la mayoría de los hogares — confiabilidad profesional en una app limpia y fácil de usar."],
        [".pick-card.featured .pick-list li:nth-child(1)", "Actualizaciones automáticas rápidas y excelente soporte a largo plazo"],
        [".pick-card.featured .pick-list li:nth-child(2)", "Control local — sin puerta trasera del proveedor y <strong>sin suscripciones mensuales</strong>"],
        [".pick-card.featured .pick-list li:nth-child(3)", "Separación integrada para Wi-Fi de Invitados y dispositivos inteligentes (IoT)"],
        [".pick-card.featured .pick-models", "<strong>Opciones simples de una sola caja:</strong> <em>UniFi Express 7</em> (apartamentos / casas pequeñas) o <em>UniFi Dream Router 7</em> (casas más grandes / más puertos Ethernet)."],
        ['.pick-card[data-min-level="advanced"] .path-pill', "Máxima Seguridad &bull; Avanzado"],
        ['.pick-card[data-min-level="advanced"] h2', `<span class="router-tip" tabindex="0" role="button" aria-expanded="false">Firewalla<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Firewalla &mdash; Máxima Seguridad Pura</strong><ul><li>Firewall residencial reforzado con superficie de ataque mínima</li><li>Bloquea amenazas automáticamente y pone en cuarentena dispositivos desconocidos</li><li>Sin pagos mensuales; se combina con un punto de acceso Wi-Fi (como Firewalla AP7)</li></ul></span></span>`],
        ['.pick-card[data-min-level="advanced"] > p', "Firewall de seguridad diseñado especialmente para hogares que buscan máxima visibilidad y defensa."],
        ['.pick-card[data-min-level="advanced"] .pick-list li:nth-child(1)', "Superficie de ataque mínima diseñada estrictamente para seguridad"],
        ['.pick-card[data-min-level="advanced"] .pick-list li:nth-child(2)', "Bloquea amenazas automáticamente y aísla equipos desconocidos"],
        ['.pick-card[data-min-level="advanced"] .pick-list li:nth-child(3)', "App móvil sencilla con <strong>cero cuotas mensuales</strong>"],
        ['.pick-card[data-min-level="advanced"] .pick-models', "<strong>Configuración típica:</strong> <em>Firewalla Purple</em> o <em>Gold</em> combinado con un punto de acceso Wi-Fi (como <em>Firewalla AP7</em>)."],
        [".future-box", `<span><strong>¿Quieres un firewall dedicado aparte?</strong> Explora nuestra opción de 2 equipos con máxima seguridad (Firewalla).</span><button type="button" class="level-upgrade-btn adv" data-select-level="advanced" data-scroll-to=".pick-grid">Ver Firewalla (Avanzado) &rarr;</button>`],
        [".section-title", 1, "Tu Paso de Acción"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Elige y compra tu propio router"],
        [".steps > li:nth-child(1) .step-desc", "Compra un router nuevo y con soporte activo de <strong>Ubiquiti UniFi</strong> o <strong>Firewalla</strong> (evita equipos viejos o usados que ya no reciben parches de seguridad)."],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Devolver o Borrar un Error?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>¿Cambiaste de opinión antes de instalarlo?</strong> Todavía no se ha tocado nada en tu Wi-Fi de casa &mdash; simplemente cancela el pedido o devuelve la caja sin abrir, y sigue usando tu internet normal.</li><li><strong>¿Compraste un router que no coincide con el cable de tu pared?</strong> Si tu pared trae cable coaxial o fibra directa en vez de Ethernet (RJ45), igual puedes poner tu router detrás de la caja del proveedor en Modo Puente (ver <a href="configure-isp.html">Configurar Router del Proveedor</a>), o devolverlo/cambiarlo antes de abrirlo.</li><li><strong>Borrar tu nota guardada:</strong> Borra el recuadro de texto abajo o toca <strong>Reiniciar</strong> arriba a la derecha para limpiar la nota guardada en tu navegador.</li></ul>`],
        [".box h3", "Anota tu Elección (Se Guarda Automáticamente)"],
        ['label[for="router"]', "Marca / Modelo del Router"],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Riesgos del Router del Proveedor"],
        [".page-pager a:nth-child(2)", "Siguiente: Configurar tu Router &rarr;"]
      ],
      placeholders: [
        ["#router", "ej., UniFi Express 7, Dream Router 7, Firewalla"]
      ]
    },

    "configure-router": {
      docTitle: "Configurar tu Router — Protege tu Router",
      html: [
        [".top-bar .eyebrow", "Protege tu Router &bull; Parte 3 de 3"],
        [".top-bar h1", "Configurar tu Router"],
        [".top-bar .subtitle", "Cambia la caja del proveedor, crea una contraseña Wi-Fi fuerte y activa las actualizaciones automáticas."],
        [".diagram-card figcaption", "<strong>Cómo se conecta:</strong> Cable de internet de la pared (RJ45) &rarr; directo a <strong>tu propio router</strong> &rarr; Wi-Fi para tus dispositivos. El router viejo del proveedor va de vuelta en su caja."],
        [".section-title", 0, "Pasos de Configuración"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Retira (o pon en Modo Puente) el router del proveedor"],
        [".steps > li:nth-child(1) .step-desc", `Si a tu casa entra un cable de red Ethernet (<span class="jargon-tip" data-term="rj45">RJ45</span>), desconecta el router del proveedor, devuélvelo y conecta ese cable RJ45 directo al puerto WAN de tu router nuevo &mdash; eliminando por completo la puerta trasera del proveedor. <em>(Si tu conexión es cable coaxial de rosca o fibra directa en vez de RJ45, necesitarás dejar un módem/ONT sencillo en <span class="jargon-tip" data-term="bridge">Modo Puente</span> &mdash; ver <a href="configure-isp.html">Configurar Router del Proveedor</a>.)</em>`],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Configura tu router nuevo"],
        [".steps > li:nth-child(2) .step-desc", `Enciende tu router nuevo y sigue su app para crear un <strong>nombre nuevo de Wi-Fi</strong> y una <span class="router-tip" tabindex="0" role="button" aria-expanded="false">contraseña fuerte<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Reglas de Contraseña (UniFi y Firewalla)</strong><ul><li><strong>Ubiquiti UniFi (Express 7 / Dream Router 7):</strong> Acepta <strong>12&ndash;128 caracteres</strong> (mayúsculas + minúsculas + números/símbolos). Usa 20 caracteres generados + <strong>2FA</strong> en tu cuenta admin.</li><li><strong>Firewalla (Purple / Gold):</strong> Usa <strong>autenticación por app móvil vinculada</strong> (código QR + bloqueo biométrico del celular) en vez de una clave web fija.</li><li><strong>Clave Wi-Fi:</strong> Elige 4 palabras al azar + un número (ej., <code>sol-mango-puente-42</code>) para escribirla fácil en televisores.</li></ul></span></span> (usando <span class="jargon-tip" data-term="wpa3">WPA3</span> o WPA2/WPA3).`],
        ["#videoRouterSetup", `<div class="video-walkthrough-label">¿Prefieres verlo en video? Guías verificadas en YouTube (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=TiW2EPzWEm8" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Configuración Inicial de UniFi</span><span class="video-pill-meta">Crosstalk Solutions &bull; 28 min &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=nU9KgZn3YPY" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Guía Rápida de UniFi Express</span><span class="video-pill-meta">Poseidwn Tech &bull; 11 min &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=lBZ0PoHWHzs" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Recorrido por la App de Firewalla</span><span class="video-pill-meta">Firewalla Oficial &bull; 7 min &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(3) .step-title", "Paso 3: Activa Actualizaciones Automáticas y bloquea el acceso remoto"],
        [".steps > li:nth-child(3) .step-desc", "En la app o configuración de tu router nuevo, asegúrate de que las <strong>Actualizaciones Automáticas</strong> estén ENCENDIDAS y la <strong>Administración Remota</strong> esté APAGADA. Si compras o tienes otro router que no ofrece actualizaciones automáticas, pon un recordatorio el primero de cada mes para descargar las actualizaciones más recientes."],
        ["#lockdownUpgradePrompt", `<span><strong>¿Quieres ajustes extra para blindar tu Wi-Fi?</strong> Red de Invitados/IoT, DNS seguro y alertas.</span><button type="button" class="level-upgrade-btn" data-select-level="intermediate" data-open-drawer="#lockdownDrawer" data-scroll-to="#lockdownDrawer">Activar Blindaje Extra (Intermedio) &rarr;</button>`],
        ["#macUpgradePrompt", `<span><strong>¿Buscas Lista Blanca de Direcciones MAC?</strong> Permite solo equipos previamente aprobados en tu Wi-Fi.</span><button type="button" class="level-upgrade-btn adv" data-select-level="advanced">Ver Ajuste Avanzado &rarr;</button>`],
        [".lockdown-eyebrow", "Opcional &bull; Nivel 2 de Protección"],
        [".lockdown-heading", "Ajustes Extra para Blindar tu Router"],
        [".lockdown-sub", "5 formas adicionales de reforzar tu Wi-Fi (red de invitados/IoT, DNS seguro, lista blanca MAC y más)"],
        [".lockdown-list > li:nth-child(1) .lockdown-item-title", `Separa el Wi-Fi de Invitados y Smart-Home (IoT) <span class="lvl-tag rec">Recomendado</span>`],
        [".lockdown-list > li:nth-child(1) .lockdown-item-desc", "Coloca visitas, televisores inteligentes, cámaras y enchufes Wi-Fi en una red separada de <strong>Invitados / IoT</strong> con <em>Aislamiento de Clientes</em> activado para que nunca puedan llegar a tus celulares ni computadoras personales."],
        [".lockdown-list > li:nth-child(2) .lockdown-item-title", `Usa DNS que Bloquea Malware <span class="lvl-tag rec">Recomendado</span>`],
        [".lockdown-list > li:nth-child(2) .lockdown-item-desc", `En los ajustes de internet/<span class="jargon-tip" data-term="dns">DNS</span> de tu router, cambia el DNS del proveedor por <strong>Quad9 (<code>9.9.9.9</code>)</strong> o <strong>Cloudflare Security (<code>1.1.1.2</code>)</strong> para bloquear automáticamente sitios conocidos de estafas (phishing) y virus en toda la casa. <strong>Extra (protege también en viajes):</strong> activa <a href="configure-isp.html#ispBrowserShieldBox"><strong>DNS Seguro (DNS-over-HTTPS) y Solo HTTPS</strong></a> en Chrome, Brave, Edge o Firefox &mdash; y si una página real muestra <strong>“La conexión no es privada”</strong>, detente y cierra la pestaña (nunca toques Continuar).`],
        [".lockdown-list > li:nth-child(3) .lockdown-item-title", `Apaga UPnP, WPS y Archivos por USB <span class="lvl-tag rec">Recomendado</span>`],
        [".lockdown-list > li:nth-child(3) .lockdown-item-desc", `Desactiva <span class="jargon-tip" data-term="upnp">UPnP</span> (impide que apps abran puertos del firewall en silencio), <span class="jargon-tip" data-term="wps">WPS</span> (botón vulnerable de conexión rápida) y cualquier opción de compartir archivos por <strong>USB</strong> que no uses.`],
        [".lockdown-list > li:nth-child(4) .lockdown-item-title", `Activa Alertas de Dispositivos Nuevos (o Cuarentena) <span class="lvl-tag rec">Recomendado</span>`],
        [".lockdown-list > li:nth-child(4) .lockdown-item-desc", "Activa avisos en tu celular cada vez que un equipo desconocido se conecte a tu Wi-Fi. En <strong>Firewalla</strong>, enciende <em>New Device Quarantine</em> para bloquear desconocidos hasta que tú los apruebes."],
        [".lockdown-list > li:nth-child(5) .lockdown-item-title", `Lista Blanca de Direcciones MAC <span class="lvl-tag adv">Avanzado</span>`],
        [".lockdown-list > li:nth-child(5) .lockdown-item-desc", `Restringe tu Wi-Fi para que solo puedan conectarse equipos con su identificador físico (<span class="jargon-tip" data-term="mac">MAC</span>) aprobado previamente.<span class="mac-note"><strong>Ojo antes de activarlo:</strong> Los iPhones y Androids modernos cambian su dirección MAC al azar (&ldquo;Dirección Wi-Fi privada&rdquo;). Apaga esa opción <strong>solo para el Wi-Fi de tu casa</strong> en cada celular de la familia primero para que nadie quede afuera &mdash; y recuerda que esto es una capa extra, nunca reemplaza una contraseña WPA3 fuerte.</span>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Revertir o Reiniciar un Error?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>¿No entra internet tras cambiar de router? (reversión inmediata):</strong> Desconecta tu router nuevo y vuelve a enchufar el cable de la pared directo a tu router viejo del proveedor (espera 2 minutos hasta que las luces queden fijas) &mdash; tu Wi-Fi original vuelve enseguida.</li><li data-min-level="intermediate"><strong>Deshacer un solo ajuste de Nivel 2 (DNS, Invitados/IoT, UPnP o alertas):</strong> Abre la app de tu router y revierte solo ese interruptor &mdash; devuelve el DNS a <strong>Automático (ISP)</strong>, vuelve a <strong>APAGAR</strong> Wi-Fi de Invitados/IoT o borra cualquier entrada accidental.</li><li><strong>¿Te quedaste bloqueado fuera de tu router nuevo?</strong> Con el router encendido, presiona con un clip el pequeño agujero hundido de <strong>Reset</strong> atrás durante <strong>10 segundos</strong> hasta que parpadeen las luces. Eso borra el error limpiamente y devuelve el router a fábrica para configurarlo otra vez.</li><li data-min-level="advanced"><strong>Revertir cambios de MAC en tu celular (si probaste Lista Blanca MAC):</strong> Apaga de nuevo la Lista Blanca MAC en la app de tu router y vuelve a encender <strong>Dirección Wi-Fi privada / MAC aleatoria</strong> en los ajustes Wi-Fi de tu celular para tu red de casa.</li></ul>`],
        [".section-title", 1, "Verificación Rápida y Mis Notas"],
        [".bottom-grid .box:nth-child(1) h3", "Cómo Sabes que Funcionó"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Mi celular y mi computadora funcionan en mi <strong>nuevo</strong> Wi-Fi."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "El nombre viejo del Wi-Fi del proveedor ya no aparece."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "La caja vieja del proveedor está desconectada para devolver, o en Modo Puente con su Wi-Fi APAGADO."],
        [".bottom-grid .box:nth-child(2) h3", "Notas de mi Configuración"],
        ['label[for="isp"]', "Proveedor de Internet"],
        ['label[for="router"]', "Marca / Modelo del Router"],
        ['label[for="date"]', "Fecha Completada"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Guarda las contraseñas de tu router y Wi-Fi en un gestor de contraseñas, no en un papelito pegado."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Comprar tu Propio Router"],
        [".page-pager a:nth-child(2)", "Siguiente: Gestores de Contraseñas &rarr;"]
      ],
      placeholders: [
        ["#isp", "ej., Tigo, +Móvil o tu proveedor"],
        ["#router", "ej., UniFi Express 7, Dream Router 7"],
        ["#date", "DD / MM / AAAA"]
      ]
    },

    "configure-isp": {
      docTitle: "Configurar Router del Proveedor — Protege tu Router",
      html: [
        [".top-bar .eyebrow", "Protege tu Router &bull; Plan Alterno"],
        [".top-bar h1", "Configurar Router del Proveedor"],
        [".top-bar .subtitle", "Cómo asegurar la caja de tu proveedor de internet — o convertirla en un equipo estrictamente en Modo Puente (Bridge Mode)."],
        [".backup-note", `<strong>Nota honesta:</strong> Asegurar tu router del proveedor baja el riesgo, pero <strong>no elimina la puerta trasera de soporte remoto del proveedor</strong> &mdash; y si el proveedor sufre un hackeo, los cambios de DNS o firmware alterado en equipos alquilados pueden sobrevivir incluso después de expulsar a los atacantes hasta restablecer de fábrica o cambiar el equipo. Apenas puedas cambiar a tu propio router, visita <a href="buying-router.html" style="color:#92400e; font-weight:700;">Comprar tu Propio Router</a>.`],
        ["#ispGotchasDrawer .isp-gotchas-summary > span:first-child", `<span aria-hidden="true">&#128161;</span> <strong>Detalles Comunes en Routers</strong> (Guardar &rarr; Aplicar, WAN Setup, Largo de Clave y Más)`],
        ["#ispGotchasDrawer .gotchas-list", `<li><strong>Segundo botón &ldquo;Aplicar&rdquo; (Guardar &rarr; Aplicar):</strong> Tocar <strong>Guardar</strong> dentro del cuadro de contraseña a veces te devuelve a una pantalla donde también debes tocar <strong>Aplicar</strong> &mdash; si no, el router regresa silenciosamente a la clave vieja.</li><li><strong>No toques claves en WAN Setup / PPPoE:</strong> Si ves Usuario y Contraseña dentro de <strong>WAN Setup</strong> (como <code>PPPoE+Vlan20</code>), no lo cambies &mdash; es tu conexión con el proveedor, <em>no</em> tu clave de Admin.</li><li><strong>Largo y medidores de &ldquo;Débil&rdquo;:</strong> Usa <strong>14&ndash;16 caracteres</strong> con mayúsculas, minúsculas, números y <strong>1&ndash;2 símbolos simples</strong> (<code>! @ - _</code>) para pasar medidores estrictos sin recortes silenciosos.</li><li><strong>Tu gestor dice &ldquo;No se encontró inicio de sesión&rdquo; en 192.168.x.x:</strong> Verifica que la URL guardada empiece con <code>http://</code> (no <code>https://</code>), apaga y vuelve a encender la extensión del navegador una vez, o simplemente copia y pega.</li><li><strong>El Wi-Fi se desconecta al guardar:</strong> Totalmente normal al cambiar la clave Wi-Fi &mdash; ¡significa que tu candado nuevo funcionó! Reconecta tu celular y computadora con la nueva clave.</li>`],
        [".section-title", 0, "Blindaje en 4 Pasos (Si Usas el Router del Proveedor Directamente)"],
        ["#bridgeQuickSkip", `<span><strong>¿Vas a poner tu propio router detrás de esta caja en Modo Puente?</strong> Salta los Pasos 1&ndash;4 (no hace falta crear un Wi-Fi nuevo del proveedor) y baja directo al Modo Puente.</span><button type="button" class="level-upgrade-btn" data-select-level="intermediate" data-scroll-to=".passthrough-card">Ir a Modo Puente &darr;</button>`],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Cambia la Contraseña de Administrador de fábrica"],
        [".steps > li:nth-child(1) .step-desc", `Abre la app o página de administración de tu router (mira la calcomanía debajo o detrás del equipo para ver la dirección y el usuario). Cambia la <strong>Contraseña de Administrador</strong> de fábrica por una <span class="router-tip" tabindex="0" role="button" aria-expanded="false">clave fuerte y única<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>¿Cómo Debe Ser la Contraseña de Administrador?</strong><ul><li><strong>Largo ideal en routers (14&ndash;16 caracteres):</strong> Usa mayúsculas + minúsculas + números + <strong>1&ndash;2 símbolos simples</strong> (<code>! @ - _</code>) para que no marque &ldquo;Débil&rdquo; y no se recorte a 15/16 caracteres.</li><li><strong>Evita símbolos conflictivos:</strong> Sin espacios ni <code>&lt; &gt; &quot; ' &amp; \\ $</code>. (Mira el aviso exacto de tu modelo abajo.)</li><li><strong>Ojo con Guardar &rarr; Aplicar:</strong> Guárdala primero en tu bóveda y revisa si hay un segundo botón <strong>Aplicar</strong> tras Guardar.</li></ul></span></span> &mdash; nunca repitas aquí la contraseña de tu Wi-Fi.`],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Pon un nombre nuevo de Wi-Fi y contraseña fuerte"],
        [".steps > li:nth-child(2) .step-desc", `Cambia el nombre y la contraseña de Wi-Fi que venían en la etiqueta. Escoge seguridad <span class="jargon-tip" data-term="wpa3">WPA3</span> (o <strong>WPA2/WPA3</strong>) si aparece, y apaga cualquier red pública de hotspot del proveedor si la ves.`],
        [".steps > li:nth-child(3) .step-title", "Paso 3: Apaga funciones riesgosas de acceso remoto y compartir"],
        [".steps > li:nth-child(3) .step-desc", `En el menú del router, <strong>APAGA</strong> las opciones de <strong>Administración Remota</strong> (entrar desde fuera de casa), <span class="jargon-tip" data-term="wps">WPS</span> (conexión rápida con botón) y <span class="jargon-tip" data-term="upnp">UPnP</span> (apertura automática de puertos).`],
        [".steps > li:nth-child(4) .step-title", "Paso 4: Pon un recordatorio el 1.º de cada mes para reiniciar y actualizar"],
        [".steps > li:nth-child(4) .step-desc", "Crea un recordatorio mensual para el <strong>1.º de cada mes</strong> para revisar actualizaciones y desconectar el router de la corriente por 30 segundos (ayuda a recibir parches y limpia amenazas temporales en memoria RAM &mdash; ten en cuenta que cambios persistentes de DNS o cuentas ocultas requieren reinicio de fábrica o cambiar el equipo)."],
        [".section-title", 1, "Guías Visuales: Routers de Tigo, +Móvil y Starlink"],
        ["#bridgeUpgradePrompt", `<span><strong>¿Vas a poner tu propio router detrás de la caja del proveedor?</strong> Deja el equipo del proveedor en Modo Puente estricto.</span><button type="button" class="level-upgrade-btn" data-select-level="intermediate" data-scroll-to=".passthrough-card">Activar Modo Puente (Intermedio) &rarr;</button>`],
        [".passthrough-card h3", "Opción Más Fuerte (Intermedio): Dejar la Caja del Proveedor en Modo Puente Estricto (Bridge Mode)"],
        [".passthrough-card > p", `Si tienes que mantener el equipo del proveedor pero puedes poner tu propio router <strong>Ubiquiti UniFi</strong> o <strong>Firewalla</strong> detrás, reduce la caja del proveedor al mínimo (<a href="firewall-behind-isp.html" style="font-weight:700; text-decoration:underline;">ver nuestra Guía de 1 Página con Pros y Contras &rarr;</a>):`],
        [".passthrough-card figcaption", "<strong>Configuración Modo Puente:</strong> Caja del proveedor (Wi-Fi APAGADO) &rarr; <strong>1 solo cable Ethernet</strong> &rarr; tu propio router &rarr; Wi-Fi para tus dispositivos."],
        [".passthrough-list li:nth-child(1)", "<strong>Activa Modo Puente (Bridge Mode / IP Passthrough):</strong> Cámbialo en el menú del proveedor (o pídelo a soporte) para que la caja deje de enrutar y entregue internet directo a tu router."],
        [".passthrough-list li:nth-child(2)", "<strong>Apaga TODAS las señales inalámbricas:</strong> Desactiva 2.4 GHz, 5 GHz, 6 GHz, Wi-Fi de Invitados y cualquier hotspot público para que la caja no emita nada de Wi-Fi."],
        [".passthrough-list li:nth-child(3)", "<strong>Apaga servicios sobrantes de red:</strong> Desactiva <strong>Servidor DHCP</strong>, <strong>UPnP</strong>, <strong>WPS</strong>, <strong>DNS proxy</strong> y compartir archivos por <strong>USB</strong> (si siguen activos)."],
        [".passthrough-list li:nth-child(4)", "<strong>Cierra accesos de administración remota:</strong> Pon una <strong>Contraseña de Administrador</strong> fuerte y apaga <strong>Administración Remota / WAN Admin</strong>, <strong>Telnet / SSH</strong>, <strong>SNMP</strong> y respuestas de ping externo donde sea posible."],
        [".passthrough-list li:nth-child(5)", "<strong>Limítalo a 1 solo cable físico:</strong> Desconecta todo de la caja del proveedor excepto <strong>un cable Ethernet</strong> desde el <strong>Puerto LAN 1</strong> hacia el puerto <strong>WAN / Internet</strong> de tu propio router."],
        [".passthrough-list li:nth-child(6)", "<strong>Reinicia en orden y verifica:</strong> Reinicia primero la caja del proveedor, espera 2 minutos y luego enciende tu router. Confirma que el Wi-Fi viejo desapareció y todos en casa se conectan solo a tu router."],
        ["#ispBrowserShieldBox", `<div class="browser-shield-head">&#128737; Escudo Esencial en tu Navegador (Clave con Routers del Proveedor)</div><div class="browser-shield-p"><strong>1. Activa DNS Seguro (DNS-over-HTTPS) y Modo Solo HTTPS:</strong> Muchas cajas del proveedor bloquean el DNS o pueden cambiarse a distancia. Pasa el cursor o toca tu navegador para ver los pasos exactos &mdash; <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Chrome<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Google Chrome &mdash; Pasos Exactos</strong><ul><li><strong>Forma más rápida:</strong> Copia <code>chrome://settings/security</code> abajo y pégalo en la barra superior de Chrome.</li><li><strong>O por menú:</strong> &#8942; Menú &rarr; Configuración &rarr; Privacidad y seguridad &rarr; Seguridad.</li><li>Enciende <strong>Usar DNS seguro</strong> &rarr; elige <strong>Quad9</strong> o <strong>Cloudflare (1.1.1.1)</strong>.</li><li>Enciende <strong>Usar siempre conexiones seguras</strong>.</li></ul></span></span>, <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Edge<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Microsoft Edge &mdash; Pasos Exactos</strong><ul><li><strong>Forma más rápida:</strong> Copia <code>edge://settings/privacy/security</code> abajo y pégalo en la barra superior de Edge.</li><li><strong>O por menú:</strong> &hellip; Menú &rarr; Configuración &rarr; Privacidad, búsqueda y servicios &rarr; Seguridad.</li><li>Enciende <strong>Usar DNS seguro</strong> &rarr; <em>Elegir proveedor</em> &rarr; <strong>Quad9</strong> o <strong>Cloudflare</strong>.</li><li>Enciende <strong>HTTPS automático</strong>.</li></ul></span></span>, <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Brave<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Brave &mdash; Pasos Exactos</strong><ul><li><strong>Paso A (DNS):</strong> Copia <code>brave://settings/security</code> abajo, pégalo arriba en Brave y enciende <strong>Usar DNS seguro</strong> (<strong>Quad9</strong> o <strong>Cloudflare</strong>).</li><li><strong>Paso B (HTTPS):</strong> Abre <code>brave://settings/shields</code> &rarr; pon <strong>Actualizar conexiones a HTTPS</strong> en <strong>Estricto</strong> (o Estándar).</li><li><strong>O por menú:</strong> &#9776; Menú &rarr; Configuración &rarr; Privacidad y seguridad &rarr; Seguridad.</li></ul></span></span> o <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Firefox<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Mozilla Firefox &mdash; Pasos Exactos</strong><ul><li><strong>Forma más rápida:</strong> Copia <code>about:preferences#privacy</code> abajo y pégalo en la barra superior de Firefox.</li><li><strong>O por menú:</strong> &#9776; Menú &rarr; Ajustes &rarr; Privacidad y seguridad (baja casi al final).</li><li>En <strong>DNS sobre HTTPS</strong>, elige <strong>Protección aumentada</strong> (o Máxima) &rarr; <strong>Cloudflare</strong> o <strong>Quad9</strong>.</li><li>En <strong>Modo solo HTTPS</strong>, activa <strong>en todas las ventanas</strong>.</li></ul></span></span>. Esto cifra tus consultas incluso en routers del proveedor o Wi-Fi de hoteles. <strong>Límite importante:</strong> El DNS Seguro del navegador protege <em>solo tu navegación web</em> &mdash; no protege otras apps, actualizaciones del sistema, televisores inteligentes ni impresoras, ni impide que un router del proveedor hackeado sondee tus dispositivos en casa (por eso tener tu propio router sigue siendo lo mejor).</div><div class="dns-shortcut-row" aria-label="Copiar accesos directos del navegador"><span class="dns-shortcut-label">Acceso rápido para copiar <em>(los navegadores bloquean abrir enlaces internos solos &mdash; toca para copiar y pega arriba)</em>:</span><div class="dns-shortcut-chips"><button type="button" class="dns-shortcut-chip" data-copy-shortcut="chrome://settings/security"><strong>Chrome:</strong> <code>chrome://settings/security</code> &#128203;</button><button type="button" class="dns-shortcut-chip" data-copy-shortcut="edge://settings/privacy/security"><strong>Edge:</strong> <code>edge://settings/privacy/security</code> &#128203;</button><button type="button" class="dns-shortcut-chip" data-copy-shortcut="brave://settings/security"><strong>Brave:</strong> <code>brave://settings/security</code> &#128203;</button><button type="button" class="dns-shortcut-chip" data-copy-shortcut="about:preferences#privacy"><strong>Firefox:</strong> <code>about:preferences#privacy</code> &#128203;</button></div></div><p class="browser-shield-warn"><strong>2. Alerta Seria &mdash; “La conexión no es privada”:</strong> Aunque ver “No es seguro” en la dirección interna <code>192.168.x.x</code> de tu router en casa es normal, ver <strong>“La conexión no es privada”</strong> en una <strong>página real</strong> (tu banco, correo o tienda) es una <strong>señal grave</strong> de que tu router o Wi-Fi podría estar interceptando tu tráfico. <strong>DETENTE y cierra la pestaña al instante &mdash; nunca toques Avanzado &rarr; Continuar.</strong> <a href="dns-hijacking.html" style="font-weight:700; text-decoration:underline;">Ver nuestra Infografía de 1 Página sobre Secuestro DNS &rarr;</a></p>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Revertir o Reiniciar el Router del Proveedor?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>¿Olvidaste tu nueva clave de Admin/Wi-Fi o perdiste el Wi-Fi tras cambiar ajustes?</strong> Presiona con un clip el agujero hundido de <strong>Reset</strong> detrás de la caja del proveedor durante <strong>10&ndash;15 segundos</strong> hasta que todas las luces parpadeen. En 2&ndash;3 minutos vuelve exactamente al nombre de Wi-Fi y contraseña de fábrica impresos en su calcomanía.</li><li><strong>Deshacer Modo Puente / Bypass (devolver el Wi-Fi normal a la caja del proveedor):</strong> En <strong>Starlink</strong>, abre la app de Starlink para <strong>APAGAR el Modo Bypass</strong> (o reinicia de fábrica el router Starlink: desconecta y reconecta la corriente 6 veces seguidas en Gen 2, o mantén presionado el botón Reset en Gen 3 / Mini). En <strong>Tigo o +Móvil</strong>, escribe al chat de Mi Tigo o al WhatsApp de soporte de +Móvil para volverlo a <em>Modo Router</em> normal si el botón Reset no reactiva el Wi-Fi.</li><li><strong>Deshacer un solo interruptor (WPS, UPnP o Administración Remota):</strong> Entra de nuevo a la página de administración (ej., <code>192.168.0.1</code>, <code>192.168.1.1</code> o <code>192.168.100.1</code>) y regresa ese ajuste.</li><li><strong>Deshacer DNS Seguro / Solo HTTPS en tu navegador:</strong> Abre los ajustes de <em>Seguridad</em> de tu navegador y regresa <strong>Usar DNS seguro</strong> a <strong>Automático</strong> (o apaga Solo HTTPS) en 10 segundos si alguna web antigua no cargara.</li><li><strong>Borrar el recordatorio mensual:</strong> Simplemente elimina el recordatorio del 1.º de cada mes en tu calendario cuando reemplaces el equipo del proveedor.</li></ul>`],
        [".section-title", 2, "Verificación Rápida y Mis Notas"],
        [".bottom-grid .box:nth-child(1) h3", "Cómo Sabes que Funcionó"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Cambié la Contraseña de Administrador de fábrica de la etiqueta."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Mis equipos se conectan a mi nuevo nombre de Wi-Fi y contraseña fuerte."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Apagué las funciones riesgosas y puse mi recordatorio mensual de reinicio."],
        [".bottom-grid .box:nth-child(2) h3", "Notas de mi Configuración"],
        ['label[for="isp"]', "Proveedor de Internet"],
        ['label[for="router"]', "Modelo del Router del Proveedor"],
        ['label[for="date"]', "Fecha Completada"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Guarda las contraseñas de tu router y Wi-Fi en un gestor de contraseñas, no en un papelito pegado."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Riesgos del Router del Proveedor"],
        [".page-pager a:nth-child(2)", "Siguiente: Gestores de Contraseñas &rarr;"]
      ],
      placeholders: [
        ["#isp", "ej., Tigo, +Móvil, Starlink o tu proveedor"],
        ["#router", "ej., Arris TG2482A, Huawei HG8245W5, Starlink Gen 3"],
        ["#date", "DD / MM / AAAA"]
      ]
    },

    passwords: {
      docTitle: "Guía #2 — Gestores de Contraseñas y 2FA",
      html: [
        [".top-bar .eyebrow", "Plan Personal de Ciberseguridad &bull; Externo (Cuentas en Línea)"],
        [".top-bar h1", "Guía 2: Gestores de Contraseñas y 2FA"],
        [".top-bar .subtitle", "Dale a cada cuenta en línea su propia contraseña fuerte e imposible de adivinar — mientras solo memorizas <strong>una</strong>."],
        [".section-title", 0, "1. La Amenaza (Por Qué Esto Importa)"],
        [".risk-card.high .badge", "Riesgo Alto"],
        [".risk-card.high h2", "Contraseñas Repetidas o Guardadas en el Navegador"],
        [".risk-card.high p", "Piensa en tus contraseñas como llaves físicas: nunca usarías la misma llave para la puerta de tu casa, tu carro y tu caja fuerte del banco. Cuando cualquier página pequeña sufre una filtración, los hackers prueban automáticamente tu correo y clave filtrados en tu banco y correo en minutos."],
        [".risk-card.low .badge", "Riesgo Muy Bajo"],
        [".risk-card.low h2", "Gestor de Contraseñas Dedicado + 2FA"],
        [".risk-card.low p", "Cada sitio recibe una contraseña aleatoria de 20 caracteres guardada en una bóveda cifrada. Aunque hackeen una página, todas tus demás cuentas siguen completamente seguras."],
        [".diagram-card figcaption", "<strong>Cómo funciona un gestor de contraseñas:</strong> Memoriza solo <strong>1 Frase Maestra</strong> para abrir tu bóveda cifrada, la cual crea y llena una contraseña fuerte distinta para cada cuenta."],
        ["#passwordBreachReassurance", "<strong>¿Escuchaste que hackearon un gestor de contraseñas &mdash; deberías borrar el tuyo?</strong> <em>Respuesta tranquila:</em> <strong>No.</strong> Las bóvedas confiables usan <strong>cifrado de conocimiento cero</strong>: tus contraseñas permanecen cerradas en tu equipo y la empresa nunca tiene tu llave. Aunque roben una bóveda cifrada, no pueden abrirla si tu <strong>Frase Maestra</strong> es fuerte (4 a 6 palabras al azar) &mdash; mientras que volver a repetir contraseñas deja tu correo y tu banco expuestos en minutos."],
        ["#videoPasswordBreach", `<div class="video-walkthrough-label">Video Recomendado: ¿Siguen Siendo Seguros los Gestores Tras una Filtración? (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=SjgbEhu3Ppg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">3 Gestores de Contraseñas Hackeados en un Mes. ¿Borras el Tuyo?</span><span class="video-pill-meta">Cyber Alex &bull; 7 min &nearr;</span></span></a></div>`],
        [".section-title", 1, "2. Tu Solución en 4 Pasos"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Elige un gestor de contraseñas confiable y auditado"],
        [".steps > li:nth-child(1) .step-desc", `Elige una bóveda validada por seguridad como <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Bitwarden<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Bitwarden &mdash; Mejor Relación Valor y Código Abierto</strong><ul><li>100% código abierto y auditado de forma independiente</li><li>Plan gratuito muy completo en dispositivos ilimitados (plan pago económico opcional)</li><li>Cifrado de conocimiento cero: ni siquiera Bitwarden puede leer tu bóveda</li></ul></span></span>, <span class="router-tip" tabindex="0" role="button" aria-expanded="false">1Password<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>1Password &mdash; Más Fácil de Usar y Compartir en Familia</strong><ul><li>Autocompletado muy fluido en celulares y computadoras; ideal para familia no técnica</li><li>Usa Contraseña Maestra + Secret Key única para mayor protección ante filtraciones</li><li>Solo pago (~$4/mes plan individual o familiar), historial de seguridad impecable</li></ul></span></span>, o <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Proton Pass<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Proton Pass &mdash; Mejor Privacidad y Alias de Correo</strong><ul><li>Apps de código abierto respaldadas por leyes suizas de privacidad</li><li>Incluye alias para ocultar tu correo real y reducir spam y rastreo</li><li>Buen plan gratuito; combina perfecto si usas Proton Mail</li></ul></span></span>.<span data-max-level="intermediate"> <button type="button" class="level-upgrade-inline adv" data-select-level="advanced">¿Prefieres 100% local? Ver KeePassXC (Avanzado)</button></span><span data-min-level="advanced"> ¿Prefieres un archivo 100% local sin nube? Usa <span class="router-tip" tabindex="0" role="button" aria-expanded="false">KeePassXC<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>KeePassXC &mdash; Mejor Bóveda 100% Local / Sin Internet</strong><ul><li>Gratis, de código abierto y auditado independientemente</li><li>Tu archivo cifrado <code>.kdbx</code> vive solo en tus propios equipos &mdash; cero servidores en la nube</li><li>Compatible con llaves físicas (YubiKey) y con KeePassium/Strongbox (iPhone) o KeePassDX (Android)</li></ul></span></span> <span class="router-tip adv-tip" tabindex="0" role="button" aria-expanded="false">Avanzado<span class="info-dot" aria-hidden="true">?</span><span class="tooltip-card" role="tooltip"><strong>Por qué KeePassXC es &ldquo;Avanzado&rdquo; si no eres técnico</strong><ul><li><strong>Tú manejas los respaldos:</strong> Si tu computadora se daña y no respaldaste tu archivo <code>.kdbx</code>, pierdes tus contraseñas para siempre.</li><li><strong>Sincronización manual al celular:</strong> Sincronizar entre celular y laptop requiere configuración extra (no tiene nube automática).</li><li><strong>Regla práctica:</strong> Excelente si ya manejas respaldos regulares; si no, empieza con Bitwarden, 1Password o Proton Pass.</li></ul></span></span>.</span> Instala la app elegida en tu celular y en el navegador de tu computadora.`],
        ["#videoPasswordManagers", `<div class="video-walkthrough-label">¿Prefieres verlo en video? Guías de instalación verificadas (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=OkYKb0Sx-XA" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Configurar Bitwarden Desde Cero</span><span class="video-pill-meta">Jason Rebholz &bull; 13 min &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=seMl5imFNCQ" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Primeros Pasos con 1Password</span><span class="video-pill-meta">1Password Oficial &bull; 8 min &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Crea una Frase Maestra fuerte y guarda 2+ copias offline"],
        [".steps > li:nth-child(2) .step-desc", `Crea tu Contraseña Maestra con 4 a 6 palabras al azar fáciles de recordar (ej., <em>mango-rio-farol-74-nube</em>). <span data-max-level="basic">Guarda una <strong>copia de respaldo sin etiqueta</strong> fuera de internet en 2 o más lugares seguros (como una caja fuerte en casa más la casa de un familiar de confianza), dejando una parte solo en tu memoria. <button type="button" class="level-upgrade-inline" data-select-level="intermediate">Consejos con etiquetadora Brother (Intermedio)</button> <button type="button" class="level-upgrade-inline adv" data-select-level="advanced">OPSEC de cinta (Avanzado)</button></span><span data-min-level="intermediate">Usa una <strong>etiquetadora sin internet</strong> (ej., <em>Brother P-Touch PTD220</em> &mdash; sin Wi-Fi ni conexión a computadora) para imprimirla nítida (junto con tu Secret Key de 1Password, si la usas), evitando confusiones a mano como <code>0</code>/<code>O</code> o <code>1</code>/<code>l</code>.</span><span class="mac-note" data-min-level="intermediate"><strong>Reglas seguras de respaldo e impresora:</strong><ul style="margin:5px 0 0; padding-left:18px; display:flex; flex-direction:column; gap:4px;"><li><strong>Nunca pongas qué es:</strong> No imprimas tu correo, el nombre de la bóveda ni &ldquo;Contraseña Maestra&rdquo; en la etiqueta.</li><li><strong>Deja una pieza solo en tu cabeza:</strong> Omite a propósito una parte de tu frase (en el lugar que tú elijas) para que la etiqueta sola no pueda abrir tu bóveda si alguien la encuentra.</li><li><strong>Guárdala en 2+ lugares seguros (redundancia):</strong> Mantén copias en sitios separados (ej., caja fuerte a prueba de fuego en casa más un familiar de confianza, o una copia <strong>sin rotular e incompleta</strong> que lleves contigo para emergencias &mdash; nunca cargues la clave completa y rotulada en tu cartera).</li><li data-min-level="advanced"><strong>Limpia la memoria y destruye la cinta (OPSEC Avanzado):</strong> Nunca guardes la clave en la memoria de Archivos (File) de la impresora &mdash; borra el texto en pantalla y <strong>apaga y vuelve a encender</strong> la etiquetadora (esto borra la memoria temporal). Como la cinta térmica conserva el negativo legible de lo impreso, <strong>destruye el cartucho de cinta antes de botarlo</strong>.</li></ul></span>`],
        [".steps > li:nth-child(3) .step-title", 'Paso 3: Asegura primero tus "3 Grandes" cuentas'],
        [".steps > li:nth-child(3) .step-desc", `No intentes cambiar 100 contraseñas en un solo día. Empieza por las 3 cuentas que controlan todo lo demás: tu <strong>Correo Principal</strong>, tus <strong>Cuentas Bancarias / Financieras</strong> y tu cuenta de <strong>Apple / Google</strong>. Dale a cada una una contraseña nueva generada y enciende la <span class="jargon-tip" data-term="2fa">Verificación en 2 Pasos (2FA)</span> (prefiere una app autenticadora o passkey en vez de mensajes SMS cuando esté disponible).`],
        ["#videoAuthApp", `<div class="video-walkthrough-label">¿Nuevo con apps autenticadoras? Mira este video de 3 minutos (en inglés &bull; subtítulos en español)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=_ArHUwI9uC4" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Configurar Google Authenticator (2FA)</span><span class="video-pill-meta">Trevor Nace &bull; 3 min &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(4) .step-title", "Paso 4: Apaga el guardado de contraseñas de Chrome/Safari/Edge"],
        [".steps > li:nth-child(4) .step-desc", "Cuando tu nueva bóveda ya funcione bien, apaga la opción de &ldquo;Ofrecer guardar contraseñas&rdquo; en tu navegador para que cada clave nueva entre directo a tu bóveda cifrada."],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Revertir o Borrar un Error?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Regla de Dos Ventanas antes de cambiar claves o 2FA:</strong> Deja abierta la <strong>Ventana A</strong> (con sesión iniciada) mientras pruebas el acceso nuevo en la <strong>Ventana B</strong> (Privada / Incógnito). Si algo falla, deshazlo de inmediato en la Ventana A.</li><li><strong>¿Una contraseña nueva no se guardó bien en un sitio web?</strong> Abre esa entrada en tu gestor de contraseñas y entra a <strong>Historial de contraseñas</strong> para recuperar la clave anterior (o usa el enlace <em>&ldquo;Olvidé mi contraseña&rdquo;</em> del sitio con tu Correo Principal si la clave vieja no se guardó). Borra cualquier entrada duplicada o rota que creaste por error.</li><li><strong>Deshacer un 2FA mal configurado:</strong> Mientras sigas conectado en la Ventana A, entra a <strong>Verificación en 2 Pasos / Seguridad</strong> de esa cuenta, borra la app autenticadora o llave fallida y regresa a tu método anterior (si ya cerraste sesión, entra con uno de tus códigos de recuperación guardados).</li><li><strong>Volver a activar el guardado en el navegador:</strong> Puedes volver a encender <em>&ldquo;Ofrecer guardar contraseñas&rdquo;</em> en cualquier momento en Chrome, Safari o Edge.</li><li><strong>Destruir una etiqueta mal impresa o exportación errónea:</strong> Tritura cualquier etiqueta de emergencia con error (y borra de inmediato cualquier archivo CSV sin cifrar en Descargas). <em>Nota: borrar permanentemente una cuenta de gestor de contraseñas o vaciar su Papelera no se puede deshacer &mdash; exporta siempre un respaldo antes.</em></li></ul>`],
        ["#fakePopupWarning", "<strong>Cuidado con los avisos falsos de &ldquo;¡Alerta de Virus!&rdquo;:</strong> Empresas reales como Microsoft o Apple <strong>nunca</strong> muestran una ventana escandalosa en tu pantalla pidiéndote llamar a un teléfono. Si aparece un aviso de virus en tu navegador, es 100% estafa &mdash; simplemente cierra el navegador (o reinicia tu computadora) y nunca llames al número."],
        ["#videoFakePopupScans", `<div class="video-walkthrough-label">Mira una advertencia oficial de 3 minutos de la FTC (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Evitar Estafas de Soporte Técnico</span><span class="video-pill-meta">FTC Oficial &bull; 3 min &nearr;</span></span></a></div>`],
        [".section-title", 2, "3. Verificación Rápida y Mis Notas"],
        [".bottom-grid .box:nth-child(1) h3", "Cómo Sabes que Funcionó"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Mi gestor de contraseñas rellena mis accesos en mi celular y computadora."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Mi Correo, Banco y cuenta Apple/Google tienen contraseñas únicas + 2FA."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Mis copias de respaldo sin rotular (a mano o impresas) están guardadas en 2+ lugares seguros."],
        [".bottom-grid .box:nth-child(2) h3", "Notas de mi Bóveda"],
        ['label[for="pm_app"]', "Gestor de Contraseñas Elegido"],
        ['label[for="pm_sheet"]', "Lugares de Respaldo de Emergencia (2+)"],
        ['label[for="pm_date"]', "Fecha Completada"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Nunca escribas tu Contraseña Maestra real en este formulario — solo anota dónde guardaste tu respaldo offline."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Protege tu Router"],
        [".page-pager a:nth-child(2)", "Siguiente: Bloqueo de Crédito y SIM &rarr;"]
      ],
      placeholders: [
        ["#pm_app", "ej., Bitwarden, 1Password, Proton Pass, KeePassXC"],
        ["#pm_sheet", "ej., Caja fuerte en casa + familiar de confianza"],
        ["#pm_date", "DD / MM / AAAA"]
      ]
    },

    scans: {
      docTitle: "Guía #4 — Escaneos de Seguridad y Revisión Mensual",
      html: [
        [".top-bar .eyebrow", "Plan Personal de Ciberseguridad &bull; Chequeo de Salud Digital"],
        [".top-bar h1", "Guía 4: Escaneos de Seguridad y Revisión"],
        [".top-bar .subtitle", "Cuatro revisiones rápidas y gratuitas para detectar claves filtradas, intrusos en tu Wi-Fi o programas maliciosos ocultos."],
        [".section-title", 0, "1. ¿Por Qué Hacer Chequeos Sencillos?"],
        [".risk-card.high .badge", "Riesgo Alto"],
        [".risk-card.high h2", '"Configurar Una Vez y Olvidarse"'],
        [".risk-card.high p", "Cuentas filtradas, equipos desconocidos en tu Wi-Fi y programas espía silenciosos pueden pasar meses sin notarse hasta que desaparece dinero o información personal."],
        [".risk-card.low .badge", "Riesgo Muy Bajo"],
        [".risk-card.low h2", "Revisión Periódica de 10 Minutos"],
        [".risk-card.low p", "Un par de herramientas confiables y gratuitas te dejan verificar tu correo, tu Wi-Fi y tu computadora en minutos — sin pagar por antivirus pesados."],
        [".diagram-card figcaption", "<strong>Tu chequeo en 3 partes:</strong> Revisa si tu correo salió en filtraciones, verifica cada dispositivo en tu Wi-Fi y haz un escaneo limpio de tu equipo."],
        [".section-title", 1, "2. Tu Chequeo en 4 Pasos"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Revisa si tu correo apareció en filtraciones de datos"],
        [".steps > li:nth-child(1) .step-desc", `Visita <a href="https://haveibeenpwned.com" target="_blank" rel="noopener noreferrer">haveibeenpwned.com</a> e ingresa tu correo electrónico (y activa las alertas gratuitas). Si aparece algún sitio, cambia esa contraseña de inmediato usando tu gestor de contraseñas.`],
        ["#videoHibp", `<div class="video-walkthrough-label">¿Prefieres verlo en video? Demostración rápida (en inglés &bull; subtítulos en español)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=4t678eUmhvU" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Usar Have I Been Pwned</span><span class="video-pill-meta">LabCyber &bull; 4 min &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Revisa tu Wi-Fi de casa y exposición del router"],
        [".steps > li:nth-child(2) .step-desc", `Abre la app de tu router (ej., UniFi o Firewalla) &mdash; o la app gratuita <strong>Fing</strong> en tu celular &mdash; para confirmar que reconoces cada equipo conectado.<span data-max-level="basic"> <button type="button" class="level-upgrade-inline" data-select-level="intermediate">¿Probar puertos abiertos del router? Ver GRC ShieldsUP! (Intermedio)</button></span><span data-min-level="intermediate"> Luego ejecuta <a href="https://www.grc.com/shieldsup" target="_blank" rel="noopener noreferrer">GRC ShieldsUP!</a> (<em>All Service Ports</em>) para verificar que todo salga verde (&ldquo;Stealth&rdquo;) sin puertos abiertos. <em>(Nota: Si tu proveedor usa IP residencial compartida / <span class="jargon-tip" data-term="cgnat">CGNAT</span>, ShieldsUP! evalúa el equipo del proveedor y no tu router directamente.)</em></span>`],
        [".steps > li:nth-child(3) .step-title", "Paso 3: Haz un escaneo limpio de malware y revisa actualizaciones"],
        [".steps > li:nth-child(3) .step-desc", `Confirma que las actualizaciones automáticas estén ENCENDIDAS en tu celular y computadora. En Windows, mantén activo <strong>Seguridad de Windows (Defender)</strong> y corre de vez en cuando un escaneo gratis de segunda opinión con <span class="router-tip" tabindex="0" role="button" aria-expanded="false">Malwarebytes Free<span class="info-dot" aria-hidden="true">i</span><span class="tooltip-card" role="tooltip"><strong>Malwarebytes Free &mdash; Escáner Confiable a Demanda</strong><ul><li>Detecta adware molesto y secuestradores de navegador que Defender puede pasar por alto</li><li>Usa el modo manual gratuito (no hace falta suscripción paga)</li><li>Deja que Seguridad de Windows maneje la protección diaria en tiempo real</li></ul></span></span> (o <strong>ESET Online Scanner</strong>). En Mac, mantén activas las actualizaciones de seguridad de Apple (Malwarebytes Free también funciona en Mac).`],
        [".steps > li:nth-child(4) .step-title", "Paso 4: Guarda VirusTotal para enlaces y descargas sospechosas"],
        [".steps > li:nth-child(4) .step-desc", `Cuando recibas un enlace inesperado o un archivo adjunto desconocido, revísalo primero en <a href="https://www.virustotal.com" target="_blank" rel="noopener noreferrer">virustotal.com</a> (analiza archivos y enlaces con más de 70 motores de seguridad antes de abrirlos). <strong>Regla de privacidad:</strong> Nunca subas documentos privados o personales (como estados bancarios, cédulas o declaraciones de impuestos) a VirusTotal, porque los archivos subidos se comparten con investigadores de seguridad.`],
        ["#fakePopupWarning", "<strong>Cuidado con los avisos falsos de &ldquo;¡Alerta de Virus!&rdquo;:</strong> Empresas reales como Microsoft o Apple <strong>nunca</strong> muestran una ventana escandalosa en tu pantalla pidiéndote llamar a un teléfono. Si aparece un aviso de virus en tu navegador, es 100% estafa &mdash; simplemente cierra el navegador (o reinicia tu computadora) y nunca llames al número."],
        ["#videoFakePopupScans", `<div class="video-walkthrough-label">Mira una advertencia oficial de 3 minutos de la FTC (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Evitar Estafas de Soporte Técnico</span><span class="video-pill-meta">FTC Oficial &bull; 3 min &nearr;</span></span></a></div>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Restaurar o Desinstalar una Herramienta?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Chequeos de solo lectura (nada que deshacer):</strong> Revisar Have I Been Pwned, mirar los equipos conectados en tu router/Fing y correr GRC ShieldsUP! son pruebas de solo lectura que no cambian ningún ajuste de tu red.</li><li><strong>Cancelar alertas o desinstalar apps que ya no quieras:</strong> Toca <strong>Unsubscribe</strong> al final de cualquier correo de Have I Been Pwned para detener las alertas. Puedes desinstalar <strong>Fing</strong>, <strong>Malwarebytes Free</strong> o <strong>ESET Online Scanner</strong> desde <em>Configuración &rarr; Aplicaciones</em> en Windows, <em>Aplicaciones &rarr; Basurero</em> en Mac o tu celular &mdash; Seguridad de Windows sigue protegiéndote automáticamente.</li><li><strong>Restaurar un archivo seguro puesto en cuarentena por error:</strong> Abre <strong>Seguridad de Windows &rarr; Historial de protección</strong> (o <strong>Malwarebytes &rarr; Historial de detecciones / Cuarentena</strong>), selecciona el archivo y toca <strong>Restaurar</strong> antes de eliminarlo para siempre.</li><li><strong>Aviso irreversible de privacidad (VirusTotal):</strong> Los archivos subidos a VirusTotal no pueden ser borrados ni retirados por usuarios gratuitos &mdash; sube solo descargas sospechosas o enlaces externos, nunca documentos privados personales.</li></ul>`],
        [".section-title", 2, "3. Verificación Rápida y Mis Notas"],
        [".bottom-grid .box:nth-child(1) h3", "Cómo Sabes que Funcionó"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Revisé mi correo en Have I Been Pwned y activé las alertas."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Reconozco cada dispositivo conectado al Wi-Fi de mi casa."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Mi computadora y celular están actualizados y limpios."],
        [".bottom-grid .box:nth-child(2) h3", "Notas de mi Chequeo"],
        ['label[for="sc_breaches"]', "Filtraciones Encontradas / Claves Cambiadas"],
        ['label[for="sc_devices"]', "Cantidad de Equipos Conocidos en mi Wi-Fi"],
        ['label[for="sc_date"]', "Fecha del Último Chequeo"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Combina este chequeo rápido con tu recordatorio del 1.º de cada mes para el router."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Bloqueo de Crédito y SIM"],
        [".page-pager a:nth-child(2)", "Siguiente: Preparación ante Apagones &rarr;"]
      ],
      placeholders: [
        ["#sc_breaches", "ej., 2 sitios viejos actualizados"],
        ["#sc_devices", "ej., 8 dispositivos"],
        ["#sc_date", "DD / MM / AAAA"]
      ]
    },

    preparedness: {
      docTitle: "Guía #5 — Preparación ante Apagones Cibernéticos",
      html: [
        [".top-bar .eyebrow", "Plan Personal de Ciberseguridad &bull; Resiliencia y Preparación"],
        [".top-bar h1", "Guía 5: Preparación ante Apagones Cibernéticos"],
        [".top-bar .subtitle", "Preparación sencilla y tranquila fuera de línea para que una caída de días en un banco, servicio público o cadena de suministro sea solo una molestia — no una crisis."],
        [".section-title", 0, "1. ¿Por Qué Prepararse Si Hackean a Otra Empresa?"],
        [".risk-card.high .badge", "Alta Interrupción"],
        [".risk-card.high h2", "Todos los Huevos en Una Sola Canasta Digital"],
        [".risk-card.high p", "Aunque tu casa esté bien protegida, un banco, fondo de retiro, supermercado o servicio de agua/luz puede quedar fuera de línea de 1 a 2 semanas tras un ciberataque."],
        [".risk-card.low .badge", "Tranquilo y Resiliente"],
        [".risk-card.low h2", "Respaldo Sencillo Fuera de Línea"],
        [".risk-card.low p", "Igual que tener una linterna para un aguacero fuerte, contar con un segundo banco, copias offline y básicos para unos días te permite pasar cualquier apagón con calma."],
        [".scenario-box", "<strong>Ejemplos reales:</strong> Grandes administradores de retiro (como Principal Financial a finales de 2026) tuvieron que sacar de línea sus páginas web, apps y líneas telefónicas por casi dos semanas tras incidentes de seguridad, mientras supermercados y redes de agua/electricidad enfrentan crecientes riesgos cibernéticos. Prepararte con calma mantiene tu día a día andando."],
        [".diagram-card figcaption", "<strong>Preparación tranquila en 4 partes:</strong> Segundo banco + efectivo discreto, documentos guardados fuera de línea, reserva básica de 3–7 días en casa e ignorar enlaces falsos de &ldquo;cuenta restaurada&rdquo;."],
        [".section-title", 1, "2. Tu Plan de Preparación en 4 Pasos"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Ten respaldo financiero (2 bancos + efectivo moderado)"],
        [".steps > li:nth-child(1) .step-desc", "No dependas de un solo banco para tus gastos diarios. Mantén una cuenta o tarjeta de respaldo en un <strong>banco completamente distinto</strong>, más una reserva moderada de <strong>efectivo en billetes pequeños</strong> guardada bajo llave en casa por si falla un banco o red de pagos. <strong>Mantenlo estrictamente privado:</strong> no le cuentes a nadie que guardas efectivo en casa (solo a tu pareja o quien deba saberlo en el hogar)."],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Guarda copias trimestrales offline de tus documentos y teléfonos"],
        [".steps > li:nth-child(2) .step-desc", "Cada pocos meses, guarda en PDF tus estados bancarios/de retiro recientes, pólizas de seguro y teléfonos reales de atención (impresos en una caja fuerte en casa o en un disco cifrado). Si una plataforma se cae por dos semanas, sigues teniendo prueba de saldos y números directos."],
        [".steps > li:nth-child(3) .step-title", "Paso 3: Mantén una reserva tranquila en casa para 3 a 7 días"],
        [".steps > li:nth-child(3) .step-desc", "Mantén una provisión sensata de <strong>agua potable</strong>, <strong>alimentos no perecederos</strong>, un pequeño extra de <strong>medicamentos esenciales</strong> y una <strong>batería portátil (power bank) cargada</strong> para tu celular. Este hábito te sirve igual para tormentas, apagones eléctricos o fallas de suministro."],
        [".steps > li:nth-child(4) .step-title", 'Paso 4: Reconoce la "Trampa de Urgencia" (Apagones, Mensajes y QR Falsos)'],
        [".steps > li:nth-child(4) .step-desc", "Los estafadores buscan asustarte &mdash; mandando alertas falsas de <em>&ldquo;¡Tu cuenta ya volvió!&rdquo;</em>, mensajes falsos de entrega de paquetes o códigos QR sospechosos exigiendo acción inmediata. <strong>Regla sencilla:</strong> Respira 10 segundos, nunca toques enlaces en mensajes inesperados y escribe tú mismo la dirección oficial o llama al número impreso detrás de tu tarjeta física."],
        ["#bankProtectionDrawer .bank-prot-summary-left", `<span class="bank-prot-eyebrow">Bueno Saberlo &bull; Seguro de Depósitos vs. Protección contra Fraude</span><span class="bank-prot-heading">EE.UU., Canadá y Panamá: ¿Qué Cubre Realmente el Seguro Bancario?</span>`],
        ["#bankProtectionDrawer .bank-prot-body", `<div class="bank-prot-lead"><strong>Dato tranquilizador &mdash; Quiebra del banco por ciberataque:</strong> Si un ciberataque provoca que un banco miembro quiebre o sea insolvente, el seguro estatal de depósitos (<strong>FDIC</strong> en EE.UU. hasta $250,000 por categoría; <strong>CDIC</strong> en Canadá hasta $100,000 por categoría) <strong>siempre cubre los depósitos elegibles</strong>. Tus contraseñas personales o el uso de 2FA <em>nunca</em> anulan FDIC ni CDIC.</div><div class="bank-prot-grid"><div class="bank-prot-card"><h4>Estados Unidos <span class="bp-tag">FDIC + Reg E</span></h4><ul><li><strong>Robo en tu cuenta individual:</strong> Cubierto por la <strong>Regulación E</strong> federal (transferencias electrónicas no autorizadas) y Reg Z (tarjetas de crédito), no por FDIC.</li><li><strong>Contraseñas y 2FA:</strong> Bajo la Regulación E (12 CFR § 1005.6), la negligencia del consumidor &mdash; incluyendo reutilizar una clave o no activar 2FA &mdash; <strong>no</strong> puede anular tus derechos ni subir tu límite; lo decisivo es <strong>reportar rápido</strong> (dentro de <strong>2 días hábiles</strong> = máximo $50; hasta 60 días del estado = máximo $500; después de 60 días = potencialmente ilimitado).</li><li><strong>Ojo:</strong> Si te engañan para enviar tú mismo un giro o Zelle, muchos bancos lo rechazan, y cuentas comerciales no tienen Reg E.</li></ul></div><div class="bank-prot-card"><h4>Canadá <span class="bp-tag">CDIC + Garantía Bancaria</span></h4><ul><li><strong>Robo en tu cuenta individual:</strong> Cubierto por la <strong>Garantía de Seguridad en Línea</strong> contractual de tu banco, no por CDIC.</li><li><strong>Qué puede anular el reembolso:</strong> Reutilizar contraseñas, compartir códigos o no activar la <strong>autenticación MFA</strong> disponible puede incumplir tu contrato y provocar rechazo del reclamo.</li><li><strong>Qué no la anula:</strong> Un secuestro oculto del router o secuestro de DNS (sin negligencia tuya) generalmente no anula la cobertura si reportas rápido.</li></ul></div><div class="bank-prot-card"><h4>Panamá <span class="bp-tag">Nota Local / Expats</span></h4><ul><li><strong>Seguro de depósitos:</strong> Panamá <strong>no cuenta con un seguro estatal tipo FDIC/CDIC</strong> ante quiebra bancaria.</li><li><strong>Robo de cuenta:</strong> Depende de la política de investigación de cada banco &mdash; por eso contraseñas únicas, 2FA, aviso inmediato y dividir fondos en <strong>2 bancos distintos</strong> son aún más valiosos.</li></ul></div></div><p class="bank-prot-note">Resumen educativo únicamente &mdash; no es asesoría legal ni financiera. Revisa siempre los límites y plazos exactos en el contrato vigente de tu banco. <a href="bank-protection.html">Ver guía ilustrada completa de Seguro Bancario y Fraude &rarr;</a></p>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Actualizar o Borrar Copias Viejas?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Totalmente flexible y reversible:</strong> Puedes cerrar una cuenta bancaria de respaldo que no uses, volver a depositar efectivo extra en tu banco o ajustar tu reserva de 3&ndash;7 días en casa cuando quieras sin compromiso.</li><li><strong>Borrar y triturar estados de cuenta vencidos:</strong> Cuando guardes copias trimestrales nuevas, <strong>tritura</strong> las hojas impresas anteriores y <strong>borra</strong> los PDF viejos de tu disco (vaciando también la Papelera / Basurero de tu computadora) para no dejar números de cuenta regados.</li><li><strong>Limpiar tus notas guardadas en esta página:</strong> Toca <strong>Reiniciar</strong> arriba a la derecha en cualquier momento para borrar tus notas y casillas de este navegador.</li></ul>`],
        ["#fakePopupWarning", "<strong>Cuidado con los avisos falsos de &ldquo;¡Alerta de Virus!&rdquo;:</strong> Empresas reales como Microsoft o Apple <strong>nunca</strong> muestran una ventana escandalosa en tu pantalla pidiéndote llamar a un teléfono. Si aparece un aviso de virus en tu navegador, es 100% estafa &mdash; simplemente cierra el navegador (o reinicia tu computadora) y nunca llames al número."],
        ["#videoFakePopupScans", `<div class="video-walkthrough-label">Mira una advertencia oficial de 3 minutos de la FTC (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Evitar Estafas de Soporte Técnico</span><span class="video-pill-meta">FTC Oficial &bull; 3 min &nearr;</span></span></a></div>`],
        [".section-title", 2, "3. Verificación Rápida y Mis Notas"],
        [".bottom-grid .box:nth-child(1) h3", "Cómo Sabes que Estás Listo"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(1) span", "Tengo acceso a un banco/tarjeta de respaldo y una reserva moderada de efectivo en casa."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(2) span", "Mis estados recientes y teléfonos reales están guardados fuera de línea."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-of-type(3) span", "Tengo reserva de agua, comida y power bank para 3–7 días y mi familia sabe no tocar enlaces falsos."],
        [".bottom-grid .box:nth-child(2) h3", "Notas de mi Preparación"],
        ['label[for="pr_bank"]', "Banco / Tarjeta de Respaldo"],
        ['label[for="pr_records"]', "Dónde Guardé mis Estados Offline"],
        ['label[for="pr_date"]', "Última Fecha de Revisión"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Revisa tus estados offline y tu reserva de agua/baterías dos veces al año."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Escaneos de Seguridad"],
        [".page-pager a:nth-child(2)", "Volver al Resumen del Plan &rarr;"]
      ],
      placeholders: [
        ["#pr_bank", "ej., Cuenta en segundo banco + tarjeta alterna"],
        ["#pr_records", "ej., Caja fuerte en casa + respaldo cifrado"],
        ["#pr_date", "DD / MM / AAAA"]
      ]
    },

    overview: {
      docTitle: "Plan Personal de Ciberseguridad — Resumen",
      html: [
        [".top-bar .eyebrow", "Empieza Aquí &bull; Ruta Personalizada"],
        [".top-bar h1", "Plan Personal de Ciberseguridad"],
        [".top-bar .subtitle", "Cinco guías rápidas, tranquilas e imprimibles para proteger la <strong>red de tu casa (Interno)</strong>, tus <strong>cuentas e identidad (Externo)</strong> y tu <strong>resiliencia fuera de línea</strong>."],
        ["#emergencyStrip", `<span><strong>¿Necesitas ayuda rápida?</strong> ¿Tocaste un enlace sospechoso, diste una clave o viste un cargo extraño?</span><a href="hacked.html">Pasos de Rescate Rápido &rarr;</a>`],
        ["#quizFlow .eyebrow", "Crea tu Plan Personal en 15 Segundos"],
        [".quiz-footer span", "100% privado — tus respuestas se quedan en tu navegador y nunca salen de tu equipo."],
        ["#quizBackBtn", "&larr; Atrás"],
        ["#planResult .eyebrow", "Hecho a tu Medida"],
        ["#planResult .quiz-q-title", "Tu Plan Personal de Ciberseguridad"],
        ["#quizRetakeBtn", "Repetir Cuestionario (15s)"],
        [".plan-hero-action .path-pill", "Primer Paso Recomendado"],
        [".plan-pick-box:nth-child(1) strong", "Tu Camino con el Router"],
        [".plan-pick-box:nth-child(2) strong", "Tu Gestor de Contraseñas"],
        [".section-title", 0, "Cómo Funciona tu Defensa"],
        [".compare .risk-card:nth-child(1) .badge", "Defensa Interna"],
        [".compare .risk-card:nth-child(1) h2", "Dentro de la Red de tu Casa"],
        [".compare .risk-card:nth-child(1) p", "Tu router es la puerta principal de cada celular, computadora y televisor en casa. Reemplazar o asegurar el router del proveedor protege a toda tu familia a la vez."],
        [".compare .risk-card:nth-child(2) .badge", "Defensa Externa"],
        [".compare .risk-card:nth-child(2) h2", "Tus Cuentas en Línea"],
        [".compare .risk-card:nth-child(2) p", "Tu correo, banco y tiendas viven fuera de casa. Un gestor de contraseñas confiable, verificación en 2 pasos y chequeos de filtraciones frenan el robo de cuentas."],
        ['[data-card-id="router"] .pillar-tag', "Interno &bull; Red de tu Casa"],
        ['[data-card-id="router"] h2', "1. Protege tu Router"],
        ['[data-card-id="router"] p', "Reemplaza el router del proveedor (eliminando su puerta trasera remota) o déjalo en Modo Puente estricto."],
        ['[data-card-id="passwords"] .pillar-tag', "Externo &bull; Cuentas"],
        ['[data-card-id="passwords"] h2', "2. Gestores de Contraseñas y 2FA"],
        ['[data-card-id="passwords"] p', "Deja de repetir contraseñas. Configura una bóveda confiable, activa 2FA en tus cuentas clave e imprime respaldos seguros."],
        ['[data-card-id="identity-defense"] .pillar-tag', "Externo &bull; Identidad y Celular"],
        ['[data-card-id="identity-defense"] h2', "3. Bloqueo de Crédito y Defensa SIM-Swap"],
        ['[data-card-id="identity-defense"] p', "Congela tu crédito gratis (EE.UU.), activa alertas en APC Experian (Panamá), protege tu número celular contra robo de SIM y revisa reenvíos de correo."],
        ['[data-card-id="scans"] .pillar-tag', "Revisión &bull; Seguridad Continua"],
        ['[data-card-id="scans"] h2', "4. Escaneos de Seguridad y Revisión Mensual"],
        ['[data-card-id="scans"] p', "Revisa si tu correo salió en filtraciones, detecta intrusos en tu Wi-Fi y corre chequeos gratuitos de malware."],
        ['[data-card-id="preparedness"] .pillar-tag', "Resiliencia &bull; Preparación Offline"],
        ['[data-card-id="preparedness"] h2', "5. Preparación ante Apagones Cibernéticos"],
        ['[data-card-id="preparedness"] p', "Mantén la calma si un banco, plataforma o servicio público se cae por días — segundo banco, copias offline, básicos en casa y defensa contra estafas."],
        ["#videosHeading", "¿Prefieres Ver Videos? Canales Confiables y Sencillos"],
        ["#videoFeaturedPassword", `<div class="video-walkthrough-label">Video Destacado &bull; Seguridad de Contraseñas y Filtraciones (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=SjgbEhu3Ppg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">3 Gestores de Contraseñas Hackeados en un Mes. ¿Borras el Tuyo?</span><span class="video-pill-meta">Cyber Alex &bull; 7 min &nearr;</span></span></a></div>`],
        [".video-card:nth-child(1) .video-badge", "Oficial &bull; Animados 1&ndash;2 Min"],
        [".video-card:nth-child(1) h3", "CISA &mdash; Secure Our World"],
        [".video-card:nth-child(1) p", "Videos cortos y tranquilos sobre contraseñas fuertes, verificación en 2 pasos, estafas y actualizaciones &mdash; cero anuncios ni ventas."],
        [".video-card:nth-child(1) .video-cta", "Ver en YouTube &nearr;"],
        [".video-card:nth-child(2) .video-badge", "Para Adultos Mayores &bull; Sin Fines de Lucro"],
        [".video-card:nth-child(2) h3", "Cyber-Seniors"],
        [".video-card:nth-child(2) p", "Clases pacientes y paso a paso creadas especialmente para adultos mayores sobre estafas cotidianas, seguridad en el celular y contraseñas."],
        [".video-card:nth-child(2) .video-cta", "Ver en YouTube &nearr;"],
        [".video-card:nth-child(3) .video-badge", "Explicación Clara &bull; Paso a Paso"],
        [".video-card:nth-child(3) h3", "All Things Secured"],
        [".video-card:nth-child(3) p", "Guías visuales claras para personas comunes sobre asegurar tu Wi-Fi en casa, Bitwarden, 1Password y verificación en 2 pasos."],
        [".video-card:nth-child(3) .video-cta", "Ver en YouTube &nearr;"],
        ["#videoPrivacyNote", "Nota de privacidad: Los enlaces abren YouTube en una pestaña nueva &mdash; no incrustamos reproductores aquí para mantener este sitio 100% libre de cookies de rastreo."]
      ]
    },

    calm: {
      docTitle: "¡Tú Puedes Hacerlo! — Inicio Tranquilo y Apoyo",
      html: [
        [".calm-hero .eyebrow", "Respira Hondo &bull; No Necesitas Ser Técnico"],
        [".calm-hero h1", "¡Tú Puedes Hacerlo!"],
        [".calm-hero .subtitle", "La ciberseguridad suena intimidante casi solo porque en tecnología se usan palabras complicadas para hábitos sencillos. No tienes que entenderlo todo ni terminar hoy — incluso <strong>un paso chiquito</strong> te deja más seguro que ayer."],
        [".diagram-card figcaption", "<strong>Tómatelo con calma:</strong> Prepárate un cafecito o un té, elige un solo recuadro y avanza a tu ritmo."],
        [".section-title", 0, "3 Verdades Tranquilizadoras Antes de Empezar"],
        [".truths-grid .truth-card:nth-child(1) h3", 'No vas a "dañar" nada'],
        [".truths-grid .truth-card:nth-child(1) p", "Si un menú se ve confuso, puedes cerrar la pestaña, tomar un descanso o reiniciar el router. Los ajustes del router siempre se pueden revertir — solo asegúrate de respaldar bien tu Contraseña Maestra antes de cerrar tu bóveda."],
        [".truths-grid .truth-card:nth-child(2) h3", "Un solo paso hoy ya es ganancia"],
        [".truths-grid .truth-card:nth-child(2) p", "Tu avance se guarda automáticamente en este navegador. Marca aunque sea una casilla hoy y vuelve cuando te sientas listo."],
        [".truths-grid .truth-card:nth-child(3) h3", "Aquí no hay exámenes de jerga técnica"],
        [".truths-grid .truth-card:nth-child(3) p", "Cada término raro tiene una explicación sencilla que puedes tocar o leer — y pedirle una mano a un amigo siempre es buena idea."],
        [".section-title", 1, "¿Esto te pone un poco nervioso? Prueba estas técnicas"],
        [".technique-list li:nth-child(1) h3", "Respiración Cuadrada (4 &ndash; 4 &ndash; 4 &ndash; 4)"],
        [".technique-list li:nth-child(1) p", "Usa el círculo guiado de arriba — o cuenta en silencio: inhala despacio 4 segundos, sostén suave 4, exhala 4 y descansa 4. Exhalar lento le avisa a tu sistema nervioso que estás seguro y en control."],
        [".technique-list li:nth-child(2) h3", "Pausa de Conexión 5-4-3-2-1"],
        [".technique-list li:nth-child(2) p", "Quita la vista de la pantalla y nombra <strong>5</strong> cosas que ves, <strong>4</strong> que sientes (los pies en el piso, tu silla), <strong>3</strong> sonidos que escuchas, <strong>2</strong> olores y <strong>1</strong> cosa por la que te sientes agradecido hoy."],
        [".technique-list li:nth-child(3) h3", 'Pon un temporizador de "Solo 10 Minutos"'],
        [".technique-list li:nth-child(3) p", "Dite a ti mismo: <em>&ldquo;Solo le voy a dedicar 10 minutos hoy y listo.&rdquo;</em> Tener una hora clara de parada quita el agobio — y 10 minutos bastan para completar el Paso 1 de cualquier guía rápida."],
        [".technique-list li:nth-child(4) h3", "Suelta los Hombros y Relaja la Mandíbula"],
        [".technique-list li:nth-child(4) p", "El estrés tecnológico se mete en la postura sin avisar. Bota el aire despacio, baja los hombros, afloja la mandíbula y tómate un vaso de agua antes de tocar nada."],
        [".technique-list li:nth-child(5) h3", "Hazlo Tomando Café (Llama a un Amigo)"],
        [".technique-list li:nth-child(5) p", "Toca <strong>Imprimir / Guardar PDF</strong> en cualquier guía rápida y revísala con un amigo o familiar de confianza. Las tareas técnicas se sienten 10&times; más livianas acompañado."],
        [".section-title", 2, "¿Listo para Un Pequeño Paso? Elige el Más Fácil"],
        [".next-wins a:nth-child(1)", "1. Protege tu Router &rarr;"],
        [".next-wins a:nth-child(2)", "2. Gestores de Contraseñas &rarr;"],
        [".next-wins a:nth-child(3)", "3. Escaneo Rápido de Filtraciones &rarr;"],
        [".next-wins a:nth-child(4)", "Volver al Resumen del Plan"]
      ]
    },

    disclaimer: {
      docTitle: "Términos de Servicio y Aviso Legal — Plan Personal de Ciberseguridad",
      html: [
        [".top-bar .eyebrow", "Legal y Transparencia &bull; Actualizado el 16 de diciembre de 2026"],
        [".top-bar h1", "Términos de Servicio y Aviso Legal"],
        [".top-bar .subtitle", "Términos en español sencillo sobre cómo funciona esta guía educativa, qué podemos y no podemos garantizar, y cómo protegemos tu privacidad."],
        [".legal-summary", "<strong>Versión corta:</strong> Este sitio es una guía educativa gratuita e independiente para ayudar a personas comunes a mejorar su ciberseguridad personal. Se ofrece <strong>&ldquo;tal cual&rdquo;</strong> sin garantía y no sustituye asesoría profesional de tecnología, legal ni financiera. Todo tu avance queda en privado dentro de tu propio navegador — nada se envía a ningún servidor."],
        [".legal-card:nth-child(1) h2", "1. Solo con Fines Educativos e Informativos"],
        [".legal-card:nth-child(1) p", "Todas las listas, diagramas, guías de routers y herramientas sugeridas en <strong>Plan Personal de Ciberseguridad</strong> se ofrecen estrictamente con fines educativos e informativos generales. Nada en este sitio constituye consultoría profesional de ciberseguridad, soporte técnico formal, asesoría legal, médica/psicológica (incluyendo ejercicios de respiración) ni asesoría financiera. Para redes comerciales, casos de alto riesgo o sospecha de hackeo activo, consulta a un especialista calificado."],
        [".legal-card:nth-child(2) h2", "2. Sin Garantías y Tecnología en Constante Cambio"],
        [".legal-card:nth-child(2) p", "Las amenazas informáticas, menús de routers, políticas de proveedores de internet, precios de apps y reputación de marcas cambian continuamente. Aunque revisamos y verificamos las recomendaciones con cuidado, este sitio se entrega <strong>&ldquo;TAL CUAL&rdquo; y &ldquo;SEGÚN DISPONIBILIDAD&rdquo;</strong> sin garantías de ningún tipo. Seguir estas guías reduce riesgos comunes del día a día, pero <strong>ninguna guía ni herramienta garantiza protección del 100%</strong> contra ciberataques, filtraciones o apagones."],
        [".legal-card:nth-child(3) h2", "3. Tu Responsabilidad y Asunción de Riesgos"],
        [".legal-card:nth-child(3) p", "Eres el único responsable de los cambios que hagas en la red de tu casa, tu router, tus cuentas, equipos o respaldos con base en esta información. En particular:"],
        [".legal-card:nth-child(3) ul li:nth-child(1)", "<strong>Cambios en el router y proveedor:</strong> Cambiar contraseñas de administrador, apagar Wi-Fi o activar Modo Puente puede interrumpir temporalmente tu internet o requerir ayuda de tu proveedor (Tigo, +Móvil u otro). Las pantallas mostradas aquí son guías ilustrativas; los nombres exactos de menú varían según la versión del equipo y firmware."],
        [".legal-card:nth-child(3) ul li:nth-child(2)", "<strong>Gestores de contraseñas y respaldos:</strong> Perder tu Contraseña Maestra, Secret Key o archivo local (como un <code>.kdbx</code> de KeePassXC) puede causar la pérdida permanente e irrecuperable de acceso a tus cuentas. Verifica siempre tus respaldos antes de borrar accesos anteriores."],
        [".legal-card:nth-child(3) ul li:nth-child(3)", "<strong>Preparación fuera de línea:</strong> Las decisiones sobre bancos, emergencias y efectivo en casa son totalmente personales y debes adaptarlas a tu hogar, leyes locales y situación de seguridad."],
        [".legal-card:nth-child(4) h2", "4. Recomendaciones Independientes y Marcas de Terceros"],
        [".legal-card:nth-child(4) p", "Todos los nombres de productos, servicios y proveedores mencionados aquí (incluyendo Ubiquiti UniFi, Firewalla, Bitwarden, 1Password, Proton Pass, KeePassXC, Brother, Have I Been Pwned, Malwarebytes, ESET, VirusTotal, Fing, GRC ShieldsUP!, Tigo, +Móvil / Cable &amp; Wireless, Arris, Technicolor, Sagemcom, Hitron, Huawei, ZTE y Sercomm) pertenecen a sus respectivos dueños. Mencionarlos no implica afiliación ni patrocinio. No recibimos <strong>comisiones de afiliados ni pagos por mención</strong>, y no somos responsables de sitios web externos ni cambios de terceros."],
        [".legal-card:nth-child(5) h2", "5. Privacidad y Almacenamiento Local en tu Navegador"],
        [".legal-card:nth-child(5) p", "Este sitio es 100% estático y corre solo en tu navegador. <strong>No</strong> usamos cuentas de usuario, cookies de rastreo, analítica ni bases de datos en servidor, y no recolectamos ni vendemos tus datos. Tus casillas marcadas, notas, respuestas del cuestionario y nivel de seguridad se guardan únicamente en el almacenamiento local de tu navegador (<code>localStorage</code>). Puedes borrarlo en cualquier momento con el botón <strong>Reiniciar</strong> o limpiando los datos del sitio. <em>Nunca escribas contraseñas reales ni números sensibles en las cajas de notas.</em>"],
        [".legal-card:nth-child(6) h2", "6. Limitación de Responsabilidad"],
        [".legal-card:nth-child(6) p", "Hasta el máximo permitido por la ley aplicable, los creadores y colaboradores de Plan Personal de Ciberseguridad no serán responsables por daños directos, indirectos, incidentales o consecuentes — incluyendo pérdida de datos, bloqueo de cuentas, interrupciones de internet o pérdidas económicas — derivados del uso de este sitio o de cualquier enlace externo."],
        [".legal-card:nth-child(7) h2", "7. Aceptación y Actualizaciones"],
        [".legal-card:nth-child(7) p", "Al utilizar este sitio web, confirmas que leíste y aceptas estos Términos de Servicio y Aviso Legal. Podemos actualizar esta guía y estos términos a medida que evolucionen las mejores prácticas; la fecha en la parte superior muestra la última revisión."],
        [".page-pager a:nth-child(1)", "&larr; Volver al Resumen del Plan"],
        [".page-pager a:nth-child(2)", "Ir a Protege tu Router &rarr;"]
      ]
    },

    "identity-defense": {
      docTitle: "Guía #3 — Bloqueo de Crédito y Defensa SIM-Swap",
      html: [
        [".top-bar .eyebrow", "Plan Personal de Ciberseguridad &bull; Externo (Identidad y Celular)"],
        [".top-bar h1", "Guía 3: Bloqueo de Crédito y Defensa SIM-Swap"],
        [".top-bar .subtitle", "Impide que estafadores abran préstamos a tu nombre o secuestren tu número celular para robar códigos del banco."],
        [".section-title", 0, "1. La Amenaza (Por Qué Esto Importa)"],
        [".risk-card.high .badge", "Riesgo Alto"],
        [".risk-card.high h2", "Crédito Abierto y Número Celular sin Candado"],
        [".risk-card.high p", `Con datos personales filtrados, delincuentes pueden sacar tarjetas a tu nombre &mdash; o engañar a tu operadora celular para pasar tu número a su chip (<span class="jargon-tip" data-term="simswap">SIM-swapping</span>) y recibir los códigos SMS de tu banco.`],
        [".risk-card.low .badge", "Riesgo Muy Bajo"],
        [".risk-card.low h2", "Crédito Protegido + Número Bloqueado"],
        [".risk-card.low p", `Una <span class="jargon-tip" data-term="creditfreeze">congelación de crédito</span> gratuita frena préstamos fraudulentos en seco (sin tocar tus tarjetas actuales ni tu puntaje), mientras un PIN con tu operadora y 2FA en app inutilizan el robo de SIM.`],
        [".scenario-box", "<strong>Dato tranquilizador:</strong> Congelar tu crédito <strong>no</strong> bloquea tus tarjetas actuales, <strong>no</strong> baja tu puntaje y toma apenas 2 minutos descongelarlo temporalmente si vas a pedir un préstamo real."],
        [".section-title", 1, "2. Tu Defensa en 4 Pasos"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Congela tu crédito (EE.UU.) y activa alertas APC (Panamá)"],
        [".steps > li:nth-child(1) .step-desc", `<strong>Si tienes historial en EE.UU.:</strong> Coloca una congelación <strong>100% gratuita</strong> en los 3 burós (ignora botones de planes pagos): <a href="https://www.equifax.com/personal/credit-report-services/credit-freeze/" target="_blank" rel="noopener noreferrer">Equifax</a> (1-888-298-0045), <a href="https://www.experian.com/freeze/center.html" target="_blank" rel="noopener noreferrer">Experian</a> (1-888-397-3742) y <a href="https://www.transunion.com/credit-freeze" target="_blank" rel="noopener noreferrer">TransUnion</a> (1-800-916-8800).<br /><strong>En Panamá:</strong> Entra a <a href="https://apcexperian.com" target="_blank" rel="noopener noreferrer">apcexperian.com</a> (o la app oficial <strong>APC Experian</strong>, tel. +507 261-8161) para revisar tu historial y encender <strong>APC Alertas</strong> para recibir correos inmediatos si alguien consulta tu historial o abre una referencia nueva.`],
        ["#videoCreditFreeze", `<div class="video-walkthrough-label">¿Prefieres verlo en video? Guía rápida para congelar crédito en EE.UU. (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=FA6pXv_fgEU" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Congela tu Crédito Gratis en los 3 Burós</span><span class="video-pill-meta">Financial Tutor &bull; 3 min &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Protege tu número celular con PIN de Portabilidad / SIM"],
        [".steps > li:nth-child(2) .step-desc", `Evita que transfieran tu número a otro teléfono: <strong>En Panamá (Tigo / +Móvil):</strong> Contacta a soporte o ve a una sucursal para agregar un PIN de seguridad / restricción de cambio de SIM en tu cuenta, y activa un <strong>PIN de SIM</strong> en los ajustes de tu celular para que nadie pueda usar tu chip físico si te roban el teléfono. <strong>Operadoras de EE.UU.:</strong> Activa <em>Number Lock</em> (Verizon), <em>Transfer Passcode</em> (AT&amp;T) o <em>Block SIM Changes</em> (T-Mobile) &mdash; o abre nuestra <a href="boost_mobile_number_lock_guide.html">Guía de Bloqueo y PIN SIM para Boost Mobile &rarr;</a>.`],
        ["#videoSimSwap", `<div class="video-walkthrough-label">Mira cómo ocurre el robo de SIM y cómo frenarlo (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=3YEvMPe-h98" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Protegerte Contra el SIM Swapping</span><span class="video-pill-meta">NBCLA Noticias &bull; 4 min &nearr;</span></span></a></div>`],
        [".steps > li:nth-child(3) .step-title", "Paso 3: Confirma que tus 3 cuentas clave ya no dependan de SMS"],
        [".steps > li:nth-child(3) .step-desc", `Si ya activaste una app autenticadora o passkey en la <a href="passwords.html#step-3">Guía 2</a>, verifica que el respaldo por SMS esté apagado donde tu cuenta lo permita; si no, cambia tu <strong>Correo Principal</strong>, <strong>Banco</strong> y cuenta <strong>Apple / Google</strong> de mensajes SMS a una <strong>app autenticadora</strong> (como Apple Passwords, Google Authenticator, Ente Auth o Aegis) o <strong>passkey</strong>.<span data-max-level="intermediate"> <button type="button" class="level-upgrade-inline adv" data-select-level="advanced">¿Quieres llaves físicas? (Avanzado)</button></span><span data-min-level="advanced"> <strong>Opción avanzada:</strong> Usa dos llaves físicas de seguridad (como <em>YubiKey</em> &mdash; una diaria y otra de respaldo en caja fuerte) &mdash; sigue nuestra <a href="yubikey-walkthrough.html">Guía Paso a Paso de YubiKey (Google, Yahoo y Microsoft) &rarr;</a></span>`],
        [".steps > li:nth-child(4) .step-title", "Paso 4: Revisa reenvíos y recuperación de tu correo principal"],
        [".steps > li:nth-child(4) .step-desc", `Abre los ajustes de seguridad de tu correo principal una vez al año y verifica 3 cosas: (1) que no haya <strong>reglas de reenvío automático</strong> desconocidas copiando tus mensajes, (2) que tu <strong>correo y teléfono de recuperación</strong> sigan siendo tuyos, y (3) cierra sesiones en <strong>equipos viejos o desconocidos</strong>.<span data-max-level="basic"> <button type="button" class="level-upgrade-inline" data-select-level="intermediate">Revisar apps conectadas también (Intermedio)</button></span><span data-min-level="intermediate"> También revoca permisos viejos de apps con &ldquo;Iniciar sesión con Google / Apple&rdquo; que ya no reconozcas.</span>`],
        ["#emailForwardingGuide summary", `Cómo revisar reenvíos automáticos y reglas ocultas (Gmail, Outlook, Yahoo, iCloud) <span class="chevron" aria-hidden="true">&#9656;</span>`],
        ["#emailForwardingGuide .provider-grid", `<div class="provider-card"><h4>Gmail (Navegador Web)</h4><ol><li>Toca el <strong>ícono de engranaje (Configuración)</strong> &rarr; <strong>Ver todos los ajustes</strong>.</li><li>Abre <strong>Reenvío y correo POP/IMAP</strong> &rarr; elige <strong>Inhabilitar el reenvío</strong> (borra cualquier correo desconocido) &rarr; <strong>Guardar cambios</strong>.</li><li>Revisa también <strong>Filtros y direcciones bloqueadas</strong> y borra cualquier filtro que diga <em>&ldquo;Reenviar a...&rdquo;</em></li></ol></div><div class="provider-card"><h4>Outlook / Hotmail (Web)</h4><ol><li>Toca el <strong>ícono de engranaje (Configuración)</strong> arriba a la derecha.</li><li>Ve a <strong>Correo</strong> &rarr; <strong>Reenvío</strong> &rarr; apaga el reenvío, borra direcciones desconocidas y toca <strong>Guardar</strong>.</li><li>Ve a <strong>Correo</strong> &rarr; <strong>Reglas</strong> y borra cualquier regla que reenvíe u oculte tus correos.</li></ol></div><div class="provider-card"><h4>Yahoo Mail (Web)</h4><ol><li>Toca el <strong>ícono de engranaje (Configuración)</strong> &rarr; <strong>Más opciones</strong>.</li><li>Entra a <strong>Buzones de correo</strong> &rarr; elige tu cuenta &rarr; borra y apaga <strong>Reenvío</strong>.</li><li>Entra a <strong>Filtros</strong> y borra cualquier regla sospechosa de reenvío o movimiento.</li></ol></div><div class="provider-card"><h4>Apple iCloud Mail (icloud.com/mail)</h4><ol><li>Inicia sesión en <strong>icloud.com/mail</strong> y toca el <strong>ícono de engranaje</strong> &rarr; <strong>Configuración</strong>.</li><li>Elige <strong>Reenvío de correo</strong> &rarr; desmarca <strong>&ldquo;Reenviar mi correo a&rdquo;</strong> &rarr; toca <strong>Listo</strong>.</li><li>Elige <strong>Reglas</strong> y borra cualquier regla que no reconozcas.</li></ol></div>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer, Descongelar o Revertir un Ajuste?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Levantar temporalmente o quitar un Congelamiento de Crédito en EE.UU.:</strong> Entra de nuevo a Equifax, Experian o TransUnion en cualquier momento &mdash; levantar temporalmente el bloqueo por fechas o quitarlo por completo es <strong>100% gratis</strong> y suele tomar menos de 5 minutos.</li><li><strong>Desactivar alertas de APC Experian (Panamá):</strong> Inicia sesión en <code>apcexperian.com</code> (o en la app APC Experian) para apagar las alertas por correo o cancelar la suscripción cuando quieras.</li><li><strong>Quitar o cambiar el PIN de Portabilidad / SIM de tu operadora:</strong> Vuelve a apagar <strong>Number Lock / Transfer PIN</strong> temporalmente en la app de tu operadora (o con soporte de Tigo / +Móvil presentando tu cédula) cuando quieras cambiar de compañía o de chip. Para quitar el <strong>PIN de SIM</strong> del celular, apágalo en los ajustes Celular/SIM <em>(ojo: 3 intentos fallidos piden el código PUK de desbloqueo de tu operadora)</em>.</li><li><strong>Deshacer el borrado de una regla o reenvío de correo:</strong> Si borraste por error un filtro o reenvío legítimo, vuelve a crearlo en <strong>Configuración &rarr; Filtros / Reglas</strong> (reactivar el reenvío solo pide confirmar un correo de verificación).</li><li><strong>Deshacer el cambio de 2FA fuera de SMS:</strong> Mantén abierta la Ventana A mientras pruebas tu nueva app autenticadora o llave física; si no funciona, borra el método nuevo en los ajustes de seguridad antes de quitar SMS.</li></ul>`],
        [".section-title", 2, "3. Verificación Rápida y Mis Notas"],
        [".bottom-grid .box:nth-child(1) h3", "Cómo Sabes que Funcionó"],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-child(1) span", "Mis reportes en EE.UU. están congelados (y/o mis alertas de APC Experian en Panamá están activas)."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-child(2) span", "Mi operadora celular tiene PIN de seguridad / bloqueo de SIM activado."],
        [".bottom-grid .box:nth-child(1) .mini-check:nth-child(3) span", "Mi correo principal no tiene reenvíos raros y usa 2FA por aplicación."],
        [".bottom-grid .box:nth-child(2) h3", "Notas de mi Protección de Identidad"],
        ['label[for="id_credit"]', "Burós Congelados / Alertas Activadas"],
        ['label[for="id_carrier"]', "Bloqueo Confirmado con mi Operadora"],
        ['label[for="id_date"]', "Fecha Completada"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Guarda los accesos de tus burós y tu PIN en tu gestor de contraseñas — nunca escribas PINs reales aquí."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Gestores de Contraseñas"],
        [".page-pager a:nth-child(2)", "Siguiente: Escaneos de Seguridad &rarr;"]
      ],
      placeholders: [
        ["#id_credit", "ej., APC Experian + Equifax, Experian, TransUnion"],
        ["#id_carrier", "ej., Tigo / +Móvil PIN de seguridad"],
        ["#id_date", "DD / MM / AAAA"]
      ]
    },

    hacked: {
      docTitle: "Emergencia: ¡Creo que Me Hackearon! — Plan Personal de Ciberseguridad",
      html: [
        [".top-bar .eyebrow", "Emergencia &bull; Respira Hondo Una Vez"],
        [".top-bar h1", "¡Creo que Me Hackearon!"],
        [".top-bar .subtitle", "No entres en pánico — actuar con calma y en el orden correcto frena casi todo el daño. Sigue estos <strong>5 pasos en orden exacto</strong>."],
        [".emergency-banner", "<strong>Primeros 10 segundos:</strong> Si una ventana escandalosa en tu pantalla dice <em>&ldquo;¡Virus Detectado — Llama a Microsoft / Apple!&rdquo;</em>, <strong>NO llames a ese número</strong> ni dejes que nadie entre remotamente a tu computadora. Solo cierra el navegador o reinicia tu equipo — no fuiste hackeado, es un anuncio falso."],
        ["#videoFakePopup", `<div class="video-walkthrough-label">¿Viste un aviso falso de &ldquo;¡Alerta de Virus!&rdquo;? Advertencias oficiales cortas (en inglés &bull; subtítulos disponibles)</div><div class="video-walkthrough-list"><a class="video-pill" href="https://www.youtube.com/watch?v=wuj5tvnbJwg" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Cómo Evitar Estafas de Soporte Técnico</span><span class="video-pill-meta">FTC Oficial &bull; 3 min &nearr;</span></span></a><a class="video-pill" href="https://www.youtube.com/watch?v=NeHl-A2SPUU" target="_blank" rel="noopener noreferrer"><span class="video-pill-icon" aria-hidden="true">&#9654;</span><span class="video-pill-text"><span class="video-pill-title">Estafas de Soporte Técnico Explicadas</span><span class="video-pill-meta">Cyber-Seniors &bull; 8 min &nearr;</span></span></a></div>`],
        [".section-title", 0, "Tu Lista de Emergencia en 5 Pasos (En Orden)"],
        [".steps > li:nth-child(1) .step-title", "Paso 1: Desconecta el equipo sospechoso y usa un equipo limpio"],
        [".steps > li:nth-child(1) .step-desc", "Si bajaste un archivo raro, dejaste a un extraño ver tu pantalla o tu computadora actúa extraño, <strong>apaga su Wi-Fi</strong> (o desconecta el cable de red) de inmediato. Haz los Pasos 2 al 4 desde un <strong>equipo distinto y limpio</strong> (como tu celular o la tableta de un familiar) para que nadie vea tus claves nuevas."],
        [".steps > li:nth-child(2) .step-title", "Paso 2: Protege tu dinero primero (llama detrás de tu tarjeta)"],
        [".steps > li:nth-child(2) .step-desc", "Si puede estar involucrado tu banco, tarjeta de crédito/débito, Yappy o Zelle, <strong>llama de inmediato al teléfono oficial impreso detrás de tu tarjeta física</strong>. Pide congelar tarjetas afectadas, revisar transferencias pendientes y cerrar todas las sesiones activas de banca en línea. <em>(Nunca confíes en un teléfono enviado por mensaje o correo.)</em> <strong>Por qué importa llamar rápido:</strong> En EE.UU., reportar transferencias no autorizadas dentro de <strong>2 días hábiles</strong> protege tu límite bajo la Regulación E; en Canadá, avisar de inmediato es requisito de la Garantía de Seguridad en Línea de tu banco."],
        [".steps > li:nth-child(3) .step-title", "Paso 3: Cambia primero tu Correo Principal y las claves comprometidas"],
        [".steps > li:nth-child(3) .step-desc", `Desde tu equipo limpio, cambia primero la clave de tu <strong>Correo Principal</strong> (porque el correo controla los restablecimientos de casi todo), luego cambia la cuenta afectada Y <strong>cualquier otro sitio donde repetiste esa misma clave</strong>. Enciende la <span class="jargon-tip" data-term="2fa">Verificación en 2 Pasos (2FA)</span> y toca <strong>&ldquo;Cerrar sesión en todos los demás dispositivos&rdquo;</strong>.`],
        [".steps > li:nth-child(4) .step-title", "Paso 4: Elimina puertas traseras ocultas en tu correo y celular"],
        [".steps > li:nth-child(4) .step-desc", `Los atacantes suelen dejar puertas traseras silenciosas. Revisa los ajustes de tu correo y borra cualquier <strong>regla de reenvío automático</strong> rara, filtros extraños o <strong>correos/teléfonos de recuperación</strong> desconocidos. Si tu celular muestra de repente <em>&ldquo;Sin Servicio / Solo SOS&rdquo;</em>, llama a tu operadora enseguida para verificar si hubo un <span class="jargon-tip" data-term="simswap">SIM-swap</span>.`],
        ["#emailForwardingGuide summary", `Dónde encontrar reenvíos automáticos y reglas ocultas (Gmail, Outlook, Yahoo, iCloud) <span class="chevron" aria-hidden="true">&#9656;</span>`],
        ["#emailForwardingGuide .provider-grid", `<div class="provider-card"><h4>Gmail (Navegador Web)</h4><ol><li>Toca el <strong>ícono de engranaje (Configuración)</strong> &rarr; <strong>Ver todos los ajustes</strong>.</li><li>Abre <strong>Reenvío y correo POP/IMAP</strong> &rarr; elige <strong>Inhabilitar el reenvío</strong> (borra cualquier correo desconocido) &rarr; <strong>Guardar cambios</strong>.</li><li>Revisa también <strong>Filtros y direcciones bloqueadas</strong> y borra cualquier filtro que diga <em>&ldquo;Reenviar a...&rdquo;</em></li></ol></div><div class="provider-card"><h4>Outlook / Hotmail (Web)</h4><ol><li>Toca el <strong>ícono de engranaje (Configuración)</strong> arriba a la derecha.</li><li>Ve a <strong>Correo</strong> &rarr; <strong>Reenvío</strong> &rarr; apaga el reenvío, borra direcciones desconocidas y toca <strong>Guardar</strong>.</li><li>Ve a <strong>Correo</strong> &rarr; <strong>Reglas</strong> y borra cualquier regla que reenvíe u oculte tus correos.</li></ol></div><div class="provider-card"><h4>Yahoo Mail (Web)</h4><ol><li>Toca el <strong>ícono de engranaje (Configuración)</strong> &rarr; <strong>Más opciones</strong>.</li><li>Entra a <strong>Buzones de correo</strong> &rarr; elige tu cuenta &rarr; borra y apaga <strong>Reenvío</strong>.</li><li>Entra a <strong>Filtros</strong> y borra cualquier regla sospechosa de reenvío o movimiento.</li></ol></div><div class="provider-card"><h4>Apple iCloud Mail (icloud.com/mail)</h4><ol><li>Inicia sesión en <strong>icloud.com/mail</strong> y toca el <strong>ícono de engranaje</strong> &rarr; <strong>Configuración</strong>.</li><li>Elige <strong>Reenvío de correo</strong> &rarr; desmarca <strong>&ldquo;Reenviar mi correo a&rdquo;</strong> &rarr; toca <strong>Listo</strong>.</li><li>Elige <strong>Reglas</strong> y borra cualquier regla que no reconozcas.</li></ol></div>`],
        [".steps > li:nth-child(5) .step-title", "Paso 5: Escanea tu equipo, protege tu crédito y avisa a tu familia"],
        [".steps > li:nth-child(5) .step-desc", `Antes de reconectar una computadora sospechosa, corre un escaneo completo con <strong>Seguridad de Windows (Defender)</strong> más <strong>Malwarebytes Free</strong> (o pide a un técnico de confianza reinstalarla si alguien tuvo control remoto). Congela tu crédito / revisa <strong>APC Experian</strong> (<a href="identity-defense.html">Guía 3</a>), y avisa rápido a tu familia cercana si entraron a tu correo, Facebook o WhatsApp para que ignoren pedidos falsos de dinero haciéndose pasar por ti.`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Falsa Alarma o Deshacer</span><span class="rollback-heading">¿Fue Falsa Alarma o Cometiste un Error? Qué Se Puede Deshacer</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Reconectar tu computadora tras una falsa alarma (Paso 1):</strong> Si apagaste el Wi-Fi o desconectaste el cable y luego confirmaste que solo fue un aviso falso del navegador (y tus escaneos salieron limpios), simplemente vuelve a encender el Wi-Fi o conectar el cable &mdash; nada se dañó.</li><li><strong>Desbloquear una tarjeta vs. cancelación definitiva (Paso 2):</strong> Un <strong>Bloqueo temporal de tarjeta</strong> en tu app bancaria se puede apagar enseguida. En cambio, pedir al banco <strong>cancelar y reemitir</strong> una tarjeta comprometida no se puede deshacer (simplemente te envían un número de tarjeta nuevo).</li><li><strong>Deshacer &ldquo;Cerrar sesión en todos los dispositivos&rdquo; (Paso 3):</strong> Totalmente seguro y reversible &mdash; solo vuelve a iniciar sesión en tu celular, tableta o computadora de confianza con tu contraseña nueva.</li><li><strong>Pausa antes de borrar mensajes (Paso 4):</strong> Borrar textos, correos o alertas bancarias sospechosas suele ser <strong>irreversible</strong> &mdash; toma capturas de pantalla primero para tu banco o la policía, y verifica que una regla de reenvío no sea tuya antes de borrarla.</li><li><strong>Deshacer escaneos o congelamientos preventivos (Paso 5):</strong> Si un escáner puso en cuarentena un archivo seguro por error, abre <strong>Historial de protección / Cuarentena</strong> y toca <strong>Restaurar</strong>; si congelaste tu crédito por precaución, levantarlo después es <strong>100% gratis</strong> (ver <a href="scans.html">Guía 4</a> y <a href="identity-defense.html">Guía 3</a>).</li></ul>`],
        [".section-title", 1, "Registro del Incidente (Útil Si Llamas al Banco)"],
        [".bottom-grid .box:nth-child(1) h3", "Qué Pasó y Cuándo"],
        ['label[for="hk_what"]', "Cuenta / Tarjeta / Equipo Afectado"],
        ['label[for="hk_when"]', "Fecha y Hora Aproximada"],
        [".bottom-grid .box:nth-child(2) h3", "Números de Caso del Banco / Soporte"],
        ['label[for="hk_case"]', "Número de Caso o Referencia"],
        [".bottom-grid .box:nth-child(2) .tip", "Consejo: Toma capturas de pantalla de mensajes sospechosos, correos o cargos no autorizados antes de borrarlos, por si tu banco o las autoridades piden pruebas."],
        [".page-pager a:nth-child(1)", "&larr; ¿Necesitas 1 Minuto de Respiración Tranquila?"],
        [".page-pager a:nth-child(2)", "Ir a Bloqueo de Crédito y Defensa SIM &rarr;"]
      ],
      placeholders: [
        ["#hk_what", "ej., Gmail, tarjeta terminada en 1234, laptop"],
        ["#hk_when", "ej., 16 de dic alrededor de las 2:30 PM"],
        ["#hk_case", "ej., Caso #98421 (hablé con María)"]
      ]
    },

    "boost-mobile": {
      docTitle: "Boost Mobile: Bloquea tu Número Celular y PIN de SIM — Plan Personal de Ciberseguridad",
      html: [
        [".top-bar .eyebrow", "Plan Personal de Ciberseguridad &bull; Guía 3 &bull; Sub-Guía de Operadora"],
        [".top-bar h1", "Boost Mobile: Bloquea tu Número Celular y PIN de SIM"],
        [".top-bar .subtitle", "Cómo funcionan la protección de portabilidad, el PIN de seguridad de cuenta y el PIN de SIM en Boost Mobile para frenar ataques SIM-swap &mdash; en lenguaje claro."],
        [".boost-pill", "Seguridad de Boost Mobile Explicada Simple"],
        [".boost-hero h2", "3 Candados Separados Protegen tu Número en <span>Boost Mobile</span>"],
        [".boost-hero p", "A diferencia de operadoras con un botón de &ldquo;Number Lock&rdquo; en su app, Boost Mobile combina <strong>protección integrada contra portabilidad</strong>, tu <strong>PIN de seguridad de 4 dígitos</strong> y un <strong>PIN de SIM</strong> opcional en tu celular."],
        [".boost-quick-links a:nth-child(1)", "Ver las 3 Capas &darr;"],
        [".boost-quick-links a:nth-child(2)", "Comparar PINs"],
        [".boost-quick-links a:nth-child(3)", "Lista de Control"],
        [".boost-quick-links a:nth-child(4)", "Deshacer y PUK"],
        [".boost-mini-card:nth-child(1) .boost-badge", "Activa por Defecto"],
        [".boost-mini-card:nth-child(1) h3", "1. Protección de Portabilidad"],
        [".boost-mini-card:nth-child(1) p", "Boost protege la portabilidad por defecto &mdash; no hay interruptor en la app. Salir de Boost exige llamar a Atención al Cliente para pedir un PIN de portabilidad temporal."],
        [".boost-mini-card:nth-child(2) .boost-badge", "En la App de Boost"],
        [".boost-mini-card:nth-child(2) h3", "2. PIN de Seguridad de Cuenta"],
        [".boost-mini-card:nth-child(2) p", `Un PIN fuerte de 4 dígitos impide que estafadores se hagan pasar por ti por teléfono para pedir un <span class="jargon-tip" data-term="simswap">SIM-swap</span> o PIN de portabilidad.`],
        [".boost-mini-card:nth-child(3) .boost-badge", "En tu Celular"],
        [".boost-mini-card:nth-child(3) h3", "3. PIN de SIM del Equipo"],
        [".boost-mini-card:nth-child(3) p", "Bloquea tu SIM física o eSIM para que un ladrón no pueda usar tu chip en otro teléfono &mdash; ni recibir SMS tras un reinicio &mdash; sin tu PIN."],
        ["#boost-layers", "1. Cómo Funcionan las 3 Capas en Boost Mobile"],
        ["#copyBoostPhoneBtn", "Copiar Número"],
        ["#boost-compare", "2. Guía Rápida: No Confundas Estos 4 Términos"],
        ["#boost-checklist", "3. Tu Lista de Seguridad en Boost Mobile"],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Pasos Reversibles y PUK</span><span class="rollback-heading">¿Necesitas Quitar el PIN SIM, Recuperarte de un Bloqueo o Cambiar de Operadora?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Desbloquear y portar tu número al cambiar de operadora:</strong> Llama a Atención al Cliente de Boost al <strong>(833) 502-6678</strong> (o <strong>611</strong>), verifica tu identidad con tu PIN de Seguridad de Cuenta y solicita tu <strong>Número de Cuenta</strong> (normalmente 12 dígitos; cuentas antiguas pueden tener 9), un <strong>PIN de Portabilidad temporal</strong> por línea y confirmación de que se levantó cualquier restricción. El plazo suele ser corto (a menudo <strong>24 horas a 7 días</strong> &mdash; confírmalo con el agente). <em>Advertencia irreversible:</em> <strong>NO canceles tu línea de Boost manualmente</strong> antes de que termine la portabilidad; cancelar antes puede hacerte perder tu número permanentemente.</li><li><strong>Apagar el PIN de SIM del equipo:</strong> Vuelve a <strong>Configuración &rarr; Red celular &rarr; PIN de la SIM</strong> (iPhone), <strong>Configuración &rarr; Seguridad y privacidad &rarr; Más seguridad y privacidad &rarr; Bloqueo de SIM</strong> (Pixel) o <strong>Ajustes &rarr; Seguridad y privacidad &rarr; Otros ajustes de seguridad &rarr; Configurar bloqueo de tarjeta SIM</strong> (Samsung), apágalo e ingresa tu PIN de SIM actual.</li><li><strong>Bloqueo tras 3 intentos fallidos de PIN de SIM (recuperación PUK):</strong> Ingresa el código <strong>PUK único de 8 dígitos</strong> impreso en el empaque original de tu SIM o llama a Boost al <strong>(833) 502-6678</strong> desde otro teléfono (o chat en <strong>boostmobile.com/support</strong>). <em>Advertencia irreversible:</em> Ingresar un PUK incorrecto <strong>10 veces inutiliza la SIM de forma permanente</strong> y exige pedir un reemplazo a Boost Mobile &mdash; nunca adivines el PUK.</li><li><strong>Cambiar o restablecer tu PIN de Seguridad de Cuenta:</strong> Actualízalo en cualquier momento en <strong>Settings &rarr; Security &rarr; Change PIN</strong> en la app de Boost Mobile o en <strong>boostmobile.com</strong>, o llama al <strong>(833) 502-6678</strong> si quedaste bloqueado.</li></ul>`],
        [".boost-tip-banner h3", "Mejor Mejora Adicional: Deja Atrás los Códigos SMS"],
        [".boost-tip-banner p", "Los bloqueos de la operadora reducen mucho el riesgo, pero la defensa más fuerte contra el SIM-swapping es mover tus cuentas críticas (correo, banco, gestor de contraseñas) de códigos SMS a una <strong>app autenticadora</strong> o una <strong>llave física de seguridad</strong>."],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Bloqueo de Crédito y Defensa SIM"],
        [".page-pager a:nth-child(2)", "Siguiente: Dejar Atrás Códigos SMS &rarr;"]
      ]
    },

    "dns-hijacking": {
      docTitle: 'Por Qué "amazon.com" No Existe — Secuestro DNS Explicado (Visual 1 Página)',
      html: [
        [".top-bar .eyebrow", "Guía Visual de 1 Página &bull; Seguridad DNS Explicada"],
        [".top-bar h1", "Por Qué &ldquo;amazon.com&rdquo; No Existe Realmente"],
        [".top-bar .subtitle", "Cómo los nombres web son solo claves de búsqueda para direcciones IP, cómo un hackeo al proveedor permite el secuestro DNS y 4 formas tranquilas de protegerte."],
        ["#dnsBannerTitle", "Por Qué <code>amazon.com</code> No Existe Realmente"],
        ["#dnsBannerSub", "Los dominios son claves de búsqueda &mdash; cómo hackear al proveedor permite secuestrar tu DNS y cómo frenarlo"],
        ["#dnsBadgePill", `<span class="big">Guía 1 Pág.</span><span class="small">Seguridad DNS &bull; Lenguaje Claro</span>`],
        ["#dnsTruthStrip", `<strong>La Verdad Oculta de Internet:</strong> En la red no existe ningún lugar llamado <span class="dns-mono">amazon.com</span>. Las computadoras solo se conectan a <strong>direcciones IP numéricas</strong> (como <span class="dns-mono">54.239.28.85</span>). El nombre del sitio es solo una <strong>clave de búsqueda</strong> &mdash; como un contacto en tu celular &mdash; enviada a un <strong>Traductor DNS</strong>. <strong>Quien controla el traductor controla a dónde llega tu navegador.</strong>`],
        ["#dnsSafeTitle", `<span class="dns-tag">Parte 1 &bull; Normal</span><span>Cómo Funciona una Búsqueda Normal (Traductor Confiable)</span>`],
        ["#dnsSafeSub", "Tu nombre se traduce a la dirección IP real"],
        ["#dnsSvgSafeWrap", `<svg class="dns-svg" viewBox="0 0 700 96" role="img" aria-label="Diagrama de búsqueda DNS normal: escribes amazon.com como clave, el traductor DNS devuelve la IP real 54.239.28.85 y tu navegador se conecta seguro al servidor real de Amazon."><defs><marker id="arrowGreenEs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#15803d"/></marker></defs><rect x="4" y="6" width="146" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="4" y="6" width="146" height="22" rx="8" fill="#dcfce7"/><rect x="4" y="20" width="146" height="8" fill="#dcfce7"/><text x="77" y="21" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">1. ESCRIBES UNA CLAVE</text><rect x="18" y="37" width="118" height="21" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="77" y="51" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#0f172a">amazon.com</text><text x="77" y="74" text-anchor="middle" font-size="8.4" fill="#475569">Solo una etiqueta &mdash; aún no</text><text x="77" y="84" text-anchor="middle" font-size="8.4" fill="#475569">es una dirección de red</text><line x1="152" y1="48" x2="180" y2="48" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrowGreenEs)"/><rect x="184" y="6" width="174" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="184" y="6" width="174" height="22" rx="8" fill="#dcfce7"/><rect x="184" y="20" width="174" height="8" fill="#dcfce7"/><text x="271" y="21" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">2. TRADUCTOR DNS</text><text x="271" y="42" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f172a">Guía Telefónica de Internet</text><rect x="196" y="49" width="150" height="20" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/><text x="271" y="62.5" text-anchor="middle" font-size="9.2" font-weight="700" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#065f46">amazon.com &#8594; 54.239.28.85</text><text x="271" y="82" text-anchor="middle" font-size="8.3" fill="#475569">Devuelve la IP real auténtica</text><line x1="360" y1="48" x2="388" y2="48" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrowGreenEs)"/><rect x="392" y="6" width="132" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="392" y="6" width="132" height="22" rx="8" fill="#dcfce7"/><rect x="392" y="20" width="132" height="8" fill="#dcfce7"/><text x="458" y="21" text-anchor="middle" font-size="9.2" font-weight="800" fill="#166534">3. DIRECCIÓN IP REAL</text><rect x="404" y="38" width="108" height="21" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><text x="458" y="52" text-anchor="middle" font-size="10.5" font-weight="800" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#1d4ed8">54.239.28.85</text><text x="458" y="74" text-anchor="middle" font-size="8.4" fill="#475569">El navegador llama</text><text x="458" y="84" text-anchor="middle" font-size="8.4" fill="#475569">directo a este número</text><line x1="526" y1="48" x2="554" y2="48" stroke="#15803d" stroke-width="2.2" marker-end="url(#arrowGreenEs)"/><rect x="558" y="6" width="138" height="84" rx="8" fill="#166534" stroke="#14532d" stroke-width="1.6"/><text x="627" y="27" text-anchor="middle" font-size="9.8" font-weight="800" fill="#bbf7d0">4. AMAZON REAL</text><text x="627" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">&#128274; HTTPS Válido</text><text x="627" y="65" text-anchor="middle" font-size="8.5" fill="#dcfce7">Certificado verificado</text><text x="627" y="77" text-anchor="middle" font-size="8.5" font-weight="700" fill="#86efac">Conexión Segura &#10003;</text></svg>`],
        ["#dnsSafeCaption", `<strong>Idea clave:</strong> Cada vez que abres una página, tu dispositivo le pregunta en silencio a un traductor DNS &ldquo;¿qué número IP corresponde a este nombre?&rdquo; Por defecto, ese traductor pertenece a tu <strong>Proveedor de Internet (ISP)</strong>.`],
        ["#dnsAttackTitle", `<span class="dns-tag">Parte 2 &bull; Ataque</span><span>Hackear al Proveedor Permite el Secuestro DNS</span>`],
        ["#dnsAttackSub", "Misma escritura &bull; Traductor cambiado &bull; IP falsa"],
        ["#dnsSvgAttackWrap", `<svg class="dns-svg" viewBox="0 0 700 108" role="img" aria-label="Diagrama de secuestro DNS: escribes amazon.com sin errores, el proveedor hackeado desvía la consulta al traductor falso del atacante, que devuelve la IP falsa 198.51.100.66 y te lleva a un servidor clonado."><defs><marker id="arrowRedEs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#dc2626"/></marker></defs><rect x="4" y="8" width="136" height="92" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.6"/><rect x="4" y="8" width="136" height="22" rx="8" fill="#fee2e2"/><rect x="4" y="22" width="136" height="8" fill="#fee2e2"/><text x="72" y="23" text-anchor="middle" font-size="9" font-weight="800" fill="#991b1b">1. ESCRIBES BIEN</text><rect x="15" y="40" width="114" height="21" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="72" y="54" text-anchor="middle" font-size="11" font-weight="700" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#0f172a">amazon.com</text><text x="72" y="77" text-anchor="middle" font-size="8.4" font-weight="700" fill="#991b1b">¡Cero errores! Sin clic</text><text x="72" y="88" text-anchor="middle" font-size="8.4" fill="#475569">en correos trampa</text><line x1="142" y1="54" x2="164" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowRedEs)"/><rect x="168" y="8" width="152" height="92" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.8"/><rect x="168" y="8" width="152" height="22" rx="8" fill="#ffedd5"/><rect x="168" y="22" width="152" height="8" fill="#ffedd5"/><text x="244" y="23" text-anchor="middle" font-size="8.8" font-weight="800" fill="#9a3412">2. ISP / ROUTER HACKEADO</text><text x="244" y="45" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7c2d12">ISP vulnerado o acceso</text><text x="244" y="57" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7c2d12">remoto al router (TR-069)</text><rect x="178" y="66" width="132" height="24" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/><text x="244" y="76" text-anchor="middle" font-size="8" font-weight="700" fill="#b91c1c">Cambia tu DNS en silencio</text><text x="244" y="86" text-anchor="middle" font-size="8" font-weight="700" fill="#b91c1c">al traductor del atacante</text><line x1="322" y1="54" x2="344" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowRedEs)"/><rect x="348" y="8" width="176" height="92" rx="8" fill="#ffffff" stroke="#dc2626" stroke-width="2"/><rect x="348" y="8" width="176" height="22" rx="8" fill="#dc2626"/><rect x="348" y="22" width="176" height="8" fill="#dc2626"/><text x="436" y="23" text-anchor="middle" font-size="8.9" font-weight="800" fill="#ffffff">3. TRADUCTOR DEL ATACANTE</text><text x="436" y="44" text-anchor="middle" font-size="8.6" font-weight="700" fill="#991b1b">¡DNS falso miente la IP!</text><rect x="358" y="51" width="156" height="21" rx="4" fill="#fef2f2" stroke="#f87171" stroke-width="1.2"/><text x="436" y="65" text-anchor="middle" font-size="8.9" font-weight="800" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#b91c1c">amazon.com &#8594; 198.51.100.66</text><text x="436" y="86" text-anchor="middle" font-size="8.1" fill="#7f1d1d">Devuelve la IP falsa criminal</text><line x1="526" y1="54" x2="548" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrowRedEs)"/><rect x="552" y="8" width="144" height="92" rx="8" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.8"/><text x="624" y="27" text-anchor="middle" font-size="9.3" font-weight="800" fill="#fecaca">4. SERVIDOR FALSO</text><rect x="566" y="34" width="116" height="19" rx="4" fill="rgba(255,255,255,0.14)"/><text x="624" y="47" text-anchor="middle" font-size="9.6" font-weight="800" font-family="ui-monospace, Menlo, Consolas, monospace" fill="#ffffff">198.51.100.66</text><text x="624" y="67" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fef2f2">Página clonada idéntica</text><text x="624" y="79" text-anchor="middle" font-size="8.3" fill="#fecaca">Roba contraseñas,</text><text x="624" y="90" text-anchor="middle" font-size="8.3" font-weight="700" fill="#fde047">tarjetas y códigos 2FA &#10007;</text></svg>`],
        ["#dnsAttackCaption", `<strong>Por qué hackear al proveedor es tan peligroso:</strong> Los routers alquilados usan el DNS del proveedor por defecto y dejan abierto el acceso remoto, permitiendo envenenar búsquedas en miles de hogares aunque escribas la dirección perfecta.`],
        ["#dnsPersistNote", `<strong>¿Expulsar a los hackers del proveedor los saca automáticamente de tu router? No.</strong> Mientras estuvieron dentro, pudieron dejar DNS alterados, cuentas ocultas de administrador, URLs de gestión redirigidas o firmware manipulado en equipos alquilados. Un <strong>reinicio</strong> solo borra malware temporal en memoria RAM; un <strong>reinicio de fábrica</strong> limpia ajustes maliciosos, y <strong>reemplazar la caja del ISP por tu propio router</strong> es la única ruptura limpia.`],
        ["#dnsMitigateHead", `<h3>Parte 3 &bull; Cómo Mitigar el Secuestro DNS</h3><span>4 capas de defensa &mdash; salta el traductor del ISP y verifica el servidor real</span>`],
        ["#dnsMitigateGrid", `<div class="dns-card"><div class="dns-card-top"><div class="dns-num">1</div><h4>Cifra el DNS en tu Navegador (DoH)</h4></div><p>Activa <strong>DNS-over-HTTPS (DNS Seguro)</strong> en Chrome, Edge, Brave o Firefox. Las búsquedas del <strong>navegador</strong> viajan cifradas saltándose router e ISP (ideal también en hoteles) &mdash; <strong>pero solo protege ese navegador</strong>, no otras apps, actualizaciones, televisores ni impresoras.</p><div class="dns-card-action"><strong>Elige:</strong> <strong>Quad9</strong> o <strong>Cloudflare (1.1.1.1)</strong>. <strong>Límite:</strong> No impide que un router ISP hackeado sondee tu Wi-Fi.</div></div><div class="dns-card"><div class="dns-card-top"><div class="dns-num">2</div><h4>Reemplaza (o Pon en Puente) el Router del ISP</h4></div><p>Tener tu propio router (UniFi o Firewalla) cierra los huecos que el DoH del navegador no cubre: elimina la puerta trasera remota del ISP, frena el sondeo local de tu Wi-Fi y protege <strong>cada</strong> app, televisor, impresora y actualización a la vez.</p><div class="dns-card-action"><strong>Mejor combo:</strong> DNS del router en <strong>Quad9 (<code>9.9.9.9</code>)</strong> o <strong>Cloudflare (<code>1.1.1.2</code>)</strong> + DoH en el navegador como segundo cinturón.</div></div><div class="dns-card"><div class="dns-card-top"><div class="dns-num">3</div><h4>Activa Solo HTTPS y Respeta las Alertas</h4></div><p>Aunque un atacante secuestre el DNS y te envíe a <span class="dns-mono">198.51.100.66</span>, no tiene el certificado criptográfico de Amazon ni de tu banco. Tu navegador frena al impostor con <em>&ldquo;La conexión no es privada&rdquo;</em>.</p><div class="dns-card-action"><strong>Regla Firme:</strong> En cualquier sitio real, <strong>DETENTE y cierra la pestaña</strong> &mdash; nunca toques <em>Avanzado &rarr; Continuar</em>.</div></div><div class="dns-card"><div class="dns-card-top"><div class="dns-num">4</div><h4>Usa Gestor de Contraseñas + Passkeys / YubiKey</h4></div><p>Incluso si un atacante intenta un dominio parecido (como <span class="dns-mono">arnazon.com</span>), tu gestor se niega a autocompletar y las <strong>Passkeys / llaves físicas</strong> verifican criptográficamente el dominio auténtico.</p><div class="dns-card-action"><strong>Resultado:</strong> Un DNS robado o sitio clonado sigue sin poder robar tu correo ni tu banco.</div></div>`],
        ["#dnsQuickStrip", `<div class="dns-quick-title">Protección en 60 Segundos Hoy Mismo (Pega en la Barra Superior del Navegador)</div><div class="dns-quick-chips"><div class="dns-chip"><strong>Chrome / Brave</strong><code>chrome://settings/security</code><br />DNS Seguro (Quad9/Cloudflare) + HTTPS</div><div class="dns-chip"><strong>Microsoft Edge</strong><code>edge://settings/privacy/security</code><br />DNS Seguro + HTTPS Automático ON</div><div class="dns-chip"><strong>Mozilla Firefox</strong><code>about:preferences#privacy</code><br />DNS sobre HTTPS (Máximo) + Solo HTTPS</div></div>`],
        ["#dnsFooterRule", `<span><strong>Regla de Oro:</strong> No confíes en la guía telefónica sin cifrar de tu proveedor &mdash; activa DNS Seguro + Solo HTTPS, usa tu propio router y jamás ignores una alerta de certificado.</span><span>personal-cybersecurity.com &bull; Guía Visual 1 Página</span>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Ajustes Reversibles</span><span class="rollback-heading">¿Necesitas Deshacer el DNS Seguro del Navegador o del Router?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>Deshacer DNS Seguro (DoH) o Solo HTTPS en el navegador:</strong> Abre los ajustes de Seguridad de tu navegador (<code>chrome://settings/security</code>, <code>edge://settings/privacy/security</code> o <code>about:preferences#privacy</code>) y vuelve a poner DNS Seguro en <strong>Automático</strong> (o apaga Solo HTTPS) en 10 segundos si alguna red de hotel o página antigua no cargara.</li><li><strong>Deshacer el cambio de DNS en el router:</strong> Entra a los ajustes de Internet/WAN de tu router, cambia el DNS de Quad9 (<code>9.9.9.9</code>) o Cloudflare (<code>1.1.1.2</code>) de vuelta a <strong>Automático (ISP)</strong> y guarda.</li><li><strong>¿Buscas botones de copia rápida?</strong> Abre el <a href="configure-isp.html#ispBrowserShieldBox">Escudo Esencial en tu Navegador</a> dentro de Configurar Router del Proveedor.</li></ul>`],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Riesgos del Router del Proveedor"],
        [".page-pager a:nth-child(2)", "Activar DNS Seguro en tu Navegador &rarr;"]
      ]
    },

    "firewall-behind-isp": {
      docTitle: "¿Puedo Poner Mi Propio Firewall Detrás del Router del Proveedor? — Guía 1 Página",
      html: [
        [".top-bar .eyebrow", "Guía Visual de 1 Página &bull; Opciones de Red en Casa"],
        [".top-bar h1", "¿Puedo Poner Mi Propio Firewall Detrás del Router del Proveedor?"],
        [".top-bar .subtitle", "Una explicación clara y sin tecnicismos de los pros, contras y si poner tu propio router o firewall detrás de la caja del ISP te protege igual que reemplazarla."],
        ["#fwBannerTitle", "Poner Tu Propio Firewall Detrás de la Caja del ISP"],
        ["#fwBannerSub", "¿Es igual de seguro que reemplazar el router del proveedor? Pros, contras y 3 reglas sencillas"],
        ["#fwBadgePill", `<span class="big">Guía 1 Pág.</span><span class="small">Wi-Fi en Casa &bull; Lenguaje Claro</span>`],
        ["#fwTruthStrip", `<strong>La Analogía Sencilla:</strong> Imagina el router de tu proveedor como una puerta principal alquilada de la que tu compañía aún guarda copia de la llave. Reemplazarlo elimina su copia por completo. Si no te permiten desconectar su caja, colocar <strong>tu propio router o firewall</strong> justo detrás crea una <strong>puerta interior privada y segura</strong> que tu proveedor no puede abrir &mdash; logrando casi la misma protección.`],
        ["#fwBridgeTitle", `<span class="fw-tag">Opción 1 &bull; Mejor</span><span>Modo Puente (Bridge Mode) &mdash; Casi Idéntico a Reemplazarlo</span>`],
        ["#fwBridgeSub", "La caja del ISP queda como cable simple &bull; Tu equipo controla todo"],
        ["#fwSvgBridgeWrap", `<svg class="fw-svg" viewBox="0 0 700 94" role="img" aria-label="Diagrama de Modo Puente: la caja del ISP apaga su Wi-Fi y actúa como un cable hacia tu router o firewall, que crea tu Wi-Fi privado y protege todos tus equipos."><defs><marker id="fwArrowGreenEs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#15803d"/></marker></defs><rect x="4" y="5" width="146" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="4" y="5" width="146" height="22" rx="8" fill="#dcfce7"/><rect x="4" y="19" width="146" height="8" fill="#dcfce7"/><text x="77" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">1. CAJA ISP (APAGADA)</text><rect x="16" y="34" width="122" height="20" rx="4" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/><text x="77" y="47.5" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f172a">Solo Paso de Señal</text><text x="77" y="70" text-anchor="middle" font-size="8.3" fill="#475569">Wi-Fi viejo APAGADO</text><text x="77" y="81" text-anchor="middle" font-size="8.3" fill="#475569">Ya no maneja tu hogar</text><line x1="152" y1="47" x2="176" y2="47" stroke="#15803d" stroke-width="2.2" marker-end="url(#fwArrowGreenEs)"/><rect x="180" y="5" width="174" height="84" rx="8" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/><rect x="180" y="5" width="174" height="22" rx="8" fill="#15803d"/><rect x="180" y="19" width="174" height="8" fill="#15803d"/><text x="267" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#ffffff">2. TU ROUTER / FIREWALL</text><text x="267" y="40" text-anchor="middle" font-size="8.6" font-weight="700" fill="#0f172a">Tu Puerta Privada</text><rect x="192" y="47" width="150" height="20" rx="4" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1"/><text x="267" y="60.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#065f46">Bloquea + Se Actualiza Solo</text><text x="267" y="80" text-anchor="middle" font-size="8.2" fill="#475569">UniFi o Firewalla al mando</text><line x1="356" y1="47" x2="380" y2="47" stroke="#15803d" stroke-width="2.2" marker-end="url(#fwArrowGreenEs)"/><rect x="384" y="5" width="144" height="84" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/><rect x="384" y="5" width="144" height="22" rx="8" fill="#dcfce7"/><rect x="384" y="19" width="144" height="8" fill="#dcfce7"/><text x="456" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#166534">3. TU WI-FI EN CASA</text><rect x="396" y="34" width="120" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><text x="456" y="47.5" text-anchor="middle" font-size="8.8" font-weight="800" fill="#1d4ed8">Wi-Fi Casa + Invitados</text><text x="456" y="70" text-anchor="middle" font-size="8.3" fill="#475569">Celulares, PC y TV se</text><text x="456" y="81" text-anchor="middle" font-size="8.3" fill="#475569">conectan solo aquí</text><line x1="530" y1="47" x2="554" y2="47" stroke="#15803d" stroke-width="2.2" marker-end="url(#fwArrowGreenEs)"/><rect x="558" y="5" width="138" height="84" rx="8" fill="#166534" stroke="#14532d" stroke-width="1.6"/><text x="627" y="25" text-anchor="middle" font-size="9.4" font-weight="800" fill="#bbf7d0">4. TU FAMILIA</text><text x="627" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">&#128274; Red Privada</text><text x="627" y="63" text-anchor="middle" font-size="8.3" fill="#dcfce7">Fluida y sin enredos</text><text x="627" y="76" text-anchor="middle" font-size="8.3" font-weight="700" fill="#86efac">Casi Igual a Reemplazar &#10003;</text></svg>`],
        ["#fwBridgeCaption", `<strong>Por qué es casi equivalente:</strong> Poner la caja del ISP en <strong>Modo Puente (Bridge Mode)</strong> con su Wi-Fi APAGADO la convierte en un simple cable de entrada. Tu propio router se encarga de toda la seguridad, el Wi-Fi y las actualizaciones.`],
        ["#fwDoubleTitle", `<span class="fw-tag">Opción 2 &bull; Muy Sólida</span><span>Sin Modo Puente (&ldquo;Dos Puertas Seguidas&rdquo; / Doble NAT)</span>`],
        ["#fwDoubleSub", "Igual protege tu casa &bull; Un par de detalles menores"],
        ["#fwSvgDoubleWrap", `<svg class="fw-svg" viewBox="0 0 700 100" role="img" aria-label="Diagrama de Dos Puertas Seguidas (Doble NAT): la caja del ISP queda como puerta exterior, tu router o firewall actúa como puerta interior privada que protege tu casa, y cualquier equipo en el Wi-Fi viejo del ISP esquiva tu protección."><defs><marker id="fwArrowAmberEs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 9 5 L 0 9 z" fill="#b45309"/></marker></defs><rect x="4" y="6" width="148" height="88" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.6"/><rect x="4" y="6" width="148" height="22" rx="8" fill="#ffedd5"/><rect x="4" y="20" width="148" height="8" fill="#ffedd5"/><text x="78" y="21" text-anchor="middle" font-size="8.8" font-weight="800" fill="#9a3412">1. CAJA ISP (EXTERIOR)</text><text x="78" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#7c2d12">Sigue Activa Afuera</text><rect x="16" y="49" width="124" height="19" rx="4" fill="#fef3c7" stroke="#f59e0b" stroke-width="1"/><text x="78" y="62" text-anchor="middle" font-size="8.2" font-weight="700" fill="#92400e">El ISP Aún Entra Aquí</text><text x="78" y="83" text-anchor="middle" font-size="8.1" fill="#7c2d12">¡Apaga su Wi-Fi!</text><line x1="154" y1="50" x2="176" y2="50" stroke="#b45309" stroke-width="2.2" marker-end="url(#fwArrowAmberEs)"/><rect x="180" y="6" width="166" height="88" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><rect x="180" y="6" width="166" height="22" rx="8" fill="#1d4ed8"/><rect x="180" y="20" width="166" height="8" fill="#1d4ed8"/><text x="263" y="21" text-anchor="middle" font-size="8.8" font-weight="800" fill="#ffffff">2. TU PUERTA INTERIOR</text><text x="263" y="42" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f172a">Tu Router / Firewall</text><rect x="192" y="49" width="142" height="19" rx="4" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><text x="263" y="62" text-anchor="middle" font-size="8.3" font-weight="700" fill="#1e3a8a">Impide el Paso del ISP</text><text x="263" y="83" text-anchor="middle" font-size="8.1" fill="#334155">Trata al ISP como internet</text><line x1="348" y1="50" x2="370" y2="50" stroke="#b45309" stroke-width="2.2" marker-end="url(#fwArrowAmberEs)"/><rect x="374" y="6" width="154" height="88" rx="8" fill="#f0fdf4" stroke="#4ade80" stroke-width="1.6"/><rect x="374" y="6" width="154" height="22" rx="8" fill="#dcfce7"/><rect x="374" y="20" width="154" height="8" fill="#dcfce7"/><text x="451" y="21" text-anchor="middle" font-size="8.8" font-weight="800" fill="#166534">3. HOGAR PROTEGIDO</text><text x="451" y="44" text-anchor="middle" font-size="8.6" font-weight="700" fill="#14532d">Seguro Tras Tu Equipo</text><text x="451" y="59" text-anchor="middle" font-size="8.1" fill="#166534">Correo, banco, Zoom y</text><text x="451" y="71" text-anchor="middle" font-size="8.1" fill="#166534">Netflix funcionan normal</text><text x="451" y="85" text-anchor="middle" font-size="8.3" font-weight="800" fill="#15803d">Equipos Protegidos &#10003;</text><line x1="538" y1="12" x2="538" y2="88" stroke="#fca5a5" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="548" y="6" width="148" height="88" rx="8" fill="#991b1b" stroke="#7f1d1d" stroke-width="1.6"/><text x="622" y="25" text-anchor="middle" font-size="9" font-weight="800" fill="#fecaca">TRAMPA A EVITAR &#9888;</text><rect x="560" y="33" width="124" height="19" rx="4" fill="rgba(255,255,255,0.14)"/><text x="622" y="46" text-anchor="middle" font-size="8.4" font-weight="800" fill="#ffffff">Wi-Fi / Puertos del ISP</text><text x="622" y="67" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fef2f2">Lo que quede en el</text><text x="622" y="78" text-anchor="middle" font-size="8.2" fill="#fecaca">Wi-Fi viejo del ISP</text><text x="622" y="89" text-anchor="middle" font-size="8.2" font-weight="700" fill="#fde047">se salta tu firewall &#10007;</text></svg>`],
        ["#fwDoubleCaption", `<strong>Dato tranquilo:</strong> Incluso si tu proveedor se niega a activar el Modo Puente, poner tu propio router o firewall detrás de su caja igual protege cada equipo conectado a tu lado &mdash; una caja ISP hackeada no puede cruzar tu puerta interior.`],
        ["#fwCalmNote", `<strong>¿Cómo se sienten &ldquo;Dos Puertas&rdquo; (Doble NAT) en el día a día?</strong> Para el 95% de las familias &mdash; navegar, banca en línea, streaming y videollamadas &mdash; ni se nota. Solo aparecen pequeños detalles con usos avanzados como conectarte a una VPN casera al viajar o ciertas consolas de videojuegos.`],
        ["#fwCompareHead", `<h3>Parte 3 &bull; Pros, Contras y Qué Opción Conviene Más</h3><span>Poner un firewall detrás de la caja del ISP frente a reemplazarla por completo</span>`],
        ["#fwCompareGrid", `<div class="fw-card pro"><div class="fw-card-top"><div class="fw-num">+</div><h4>Por Qué Gusta Esta Opción (Pros)</h4></div><ul><li><strong>Funciona cuando no puedes quitar la caja del ISP:</strong> Ideal para cajas de fibra o combos con teléfono fijo/TV que el proveedor exige dejar.</li><li><strong>Protege todos tus equipos a la vez:</strong> Celulares, laptops, televisores e impresoras quedan tras tu propio firewall con actualizaciones automáticas y DNS seguro.</li><li><strong>Sin discusiones con soporte técnico:</strong> Si se cae internet, conectas una laptop a la caja del ISP para demostrar que la falla es de su línea.</li></ul><div class="fw-card-action"><strong>Punto ideal:</strong> Activa <strong>Modo Puente</strong> + apaga el Wi-Fi del ISP.</div></div><div class="fw-card con"><div class="fw-card-top"><div class="fw-num">&minus;</div><h4>Desventajas frente al Reemplazo Total (Contras)</h4></div><ul><li><strong>Dos cajas en el mueble:</strong> Ocupa un poco más de espacio y corriente, y son dos equipos si algún día toca reiniciar.</li><li><strong>Posible alquiler mensual:</strong> Si tu proveedor cobra $10&ndash;$15 al mes por su caja, mantenerla no elimina ese cobro.</li><li><strong>Fácil de esquivar por descuido:</strong> Si olvidas apagar el Wi-Fi viejo del ISP, algún celular o TV podría reconectarse allí y quedar sin tu protección.</li></ul><div class="fw-card-action"><strong>Cuidado:</strong> Apaga siempre el Wi-Fi viejo del ISP para que nadie vuelva a conectarse.</div></div><div class="fw-card"><div class="fw-card-top"><div class="fw-num">A</div><h4>Elige Reemplazo Total Cuando&hellip;</h4></div><ul><li>De tu pared entra un cable de red estándar (<span class="jargon-tip" data-term="rj45">RJ45</span>) o cable coaxial donde puedes comprar un módem sencillo una sola vez y devolver la caja alquilada.</li><li>Quieres la instalación más limpia de 1 sola caja sin ningún router del ISP en medio.</li></ul><div class="fw-card-action"><strong>Siguiente paso:</strong> <a href="buying-router.html" style="font-weight:700; text-decoration:underline;">Comprar Tu Propio Router &rarr;</a></div></div><div class="fw-card"><div class="fw-card-top"><div class="fw-num">B</div><h4>Elige Firewall Detrás del ISP Cuando&hellip;</h4></div><ul><li>Tu proveedor exige su equipo de fibra o teléfono/TV (común en Tigo, +Móvil o AT&amp;T), o quieres protección rápida sin esperar cambios de hardware.</li><li>Buscas ~95% de la seguridad de un reemplazo total con el mínimo trámite.</li></ul><div class="fw-card-action"><strong>Siguiente paso:</strong> <a href="configure-isp.html" style="font-weight:700; text-decoration:underline;">Ver Pasos de Modo Puente &rarr;</a></div></div>`],
        ["#fwQuickStrip", `<div class="fw-quick-title">3 Reglas Sencillas para Conectarlo Bien</div><div class="fw-quick-chips"><div class="fw-chip"><span class="fw-chip-head">1. Silencia la Caja del ISP</span>Apaga el <strong>Wi-Fi</strong> de la caja del ISP (y cualquier hotspot público). Pide <strong>Modo Puente</strong> si está disponible.</div><div class="fw-chip"><span class="fw-chip-head">2. Un Solo Cable</span>Conecta <strong>un solo cable</strong> de la caja del ISP a tu router/firewall. Desconecta todo lo demás de la caja del ISP.</div><div class="fw-chip"><span class="fw-chip-head">3. Usa Solo Tu Wi-Fi Nuevo</span>Conecta celulares, PCs y TVs a tu router nuevo, activa actualizaciones automáticas y usa DNS Quad9 o Cloudflare.</div></div>`],
        ["#fwFooterRule", `<span><strong>Regla de Oro:</strong> Reemplaza la caja del ISP cuando puedas; cuando no, poner tu propio router/firewall detrás (con el Wi-Fi del ISP apagado) igual brinda gran protección a tu familia.</span><span>personal-cybersecurity.com &bull; Guía Visual 1 Página</span>`],
        ["#rollbackDrawer .rollback-summary-left", `<span class="rollback-eyebrow">Red de Seguridad &bull; Totalmente Reversible</span><span class="rollback-heading">¿Necesitas Deshacer Este Cambio y Volver a Como Estaba?</span>`],
        ["#rollbackDrawer .rollback-body", `<ul class="rollback-list"><li><strong>¿Te quedaste sin internet al instalarlo? Vuelta atrás en 30 segundos:</strong> Simplemente desconecta tu router/firewall nuevo de la caja del ISP. Si aún no habías activado Modo Puente, volver a encender el Wi-Fi del ISP devuelve tu internet original al instante &mdash; nada es permanente.</li><li><strong>Deshacer el Modo Puente (Bridge / Bypass):</strong> En <strong>Starlink</strong>, abre la app y apaga el <strong>Modo Bypass</strong>. En <strong>Tigo, +Móvil u otras cajas ISP</strong>, presiona con un clip el botón hundido de <strong>Reset</strong> detrás de la caja durante <strong>10&ndash;15 segundos</strong> (o escribe a soporte para volver a <em>Modo Router</em> normal) y recuperas el Wi-Fi de la etiqueta.</li><li><strong>Pasarte a reemplazo total después:</strong> No pierdes tu inversión &mdash; si luego cambias de proveedor o te instalan un cable Ethernet directo, solo conectas el mismo router UniFi o Firewalla directo a la línea nueva.</li></ul>`],
        [".page-pager a:nth-child(1)", "&larr; Atrás: Riesgos del Router del Proveedor"],
        [".page-pager a:nth-child(2)", "Siguiente: Configurar Router del Proveedor &rarr;"]
      ]
    }
  };

  window.CyberI18n.registerPack("es", {
    htmlLang: "es-PA",
    ui: UI_ES,
    pages: PAGE_ES
  });
})();
