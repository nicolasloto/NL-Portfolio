export type Language = "en" | "es";

export function resolveLanguage(saved: string | null, preferred: readonly string[]): Language {
  if (saved === "en" || saved === "es") return saved;
  return preferred[0]?.toLowerCase().startsWith("es") ? "es" : "en";
}

export const spanish: Record<string, string> = {
  "Self-Service Campaign Kiosk": "Tótem de autoservicio para campañas",
  "Shuttle Fleet Tracking": "Seguimiento de flotas de minibuses",
  "Event Discovery & Ticketing": "Cartelera y reserva de entradas",
  "Online Account Registration": "Registro de cuentas en línea",
  "Wine E-commerce Storefront": "Tienda de vinos en línea",
  "E-commerce Operations Dashboard": "Panel de gestión de comercio electrónico",
  "View image": "Ver imagen",
  "Enlarge": "Ampliar",
  "Fit image": "Ajustar imagen",
  "Close preview": "Cerrar vista previa",
  "Project screenshot": "Captura del proyecto",
  "Loading preview...": "Cargando imagen...",
  "Full screenshot. Enlarge to explore the details.": "Captura completa. Ampliá para explorar los detalles.",
  "Open image in a new tab": "Abrir imagen en otra pestaña",
  "Preview unavailable. Open the image in a new tab.": "No se pudo cargar la vista previa. Abrí la imagen en otra pestaña.",
  "Oasis Events": "Eventos Oasis",
  "BetPoncho Registration": "Inscripción BetPoncho",
  "Event discovery and ticket reservation interface for Bingo Oasis Pilar. Worked on the responsive event listing, event details, and content presentation so visitors can find an event and continue to their reservation.": "Interfaz de eventos y reserva de entradas para Bingo Oasis Pilar. Trabajé en el listado adaptable, el detalle de eventos y la presentación del contenido para facilitar la búsqueda y el acceso a la reserva.",
  "Multi-step registration interface for BetPoncho. Worked on form validation, campaign-specific content, and session recovery so users can resume an interrupted registration without starting over.": "Interfaz de inscripción por pasos para BetPoncho. Trabajé en la validación de formularios, el contenido por campaña y la recuperación de sesiones para retomar una inscripción sin empezar de nuevo.",
  "Light mode": "Modo claro",
  "Frontend | UX/UI": "Frontend | UX/UI",
  "View projects": "Ver proyectos", "Get in touch": "Contactar", "Scroll": "Deslizar",
  "Location": "Ubicación", "Local Time": "Hora local", "Loading...": "Cargando...",
  "Availability": "Disponibilidad", "Available for hire": "Disponible para trabajar",
  "Social Media": "Redes sociales", "Featured Projects": "Proyectos destacados",
  "View all projects": "Ver todos los proyectos", "Under NDA": "Bajo confidencialidad",
  "Live Demo": "Ver demo", "View Code": "Ver código", "Featured": "Destacado",
  "Skills": "Habilidades", "Expert": "Experto", "Advanced": "Avanzado",
  "Intermediate": "Intermedio", "Basic": "Básico", "Databases": "Bases de datos",
  "Work Experience": "Experiencia laboral", "Education": "Formación",
  "Frontend Developer": "Desarrollador frontend", "Product Manager": "Responsable de producto",
  "Jan 2026 - Present": "Ene 2026 - Actualidad", "Oct 2024 - Dec 2024": "Oct 2024 - Dic 2024",
  "Jul 2023 - Dec 2024": "Jul 2023 - Dic 2024",
  "Higher Technician Degree in Software Development": "Tecnicatura Superior en Desarrollo de Software",
  "English Teaching Studies": "Estudios de Profesorado de Inglés",
  "Graphic Design Studies": "Estudios de Diseño Gráfico",
  "Software development using multiple languages": "Desarrollo de software en distintos lenguajes",
  "Critical thinking for real-world issues": "Pensamiento crítico para resolver problemas reales",
  "Final grade average: 8.96/10": "Promedio final: 8,96/10",
  "Advanced grammar, phonetics, and communication": "Gramática avanzada, fonética y comunicación",
  "Digital tools for teaching": "Herramientas digitales para la enseñanza",
  "Effective student progress assessment": "Evaluación del progreso de los estudiantes",
  "Innovative design solutions": "Soluciones creativas de diseño",
  "Logo and visual identity creation": "Creación de logotipos e identidad visual",
  "Image manipulation and retouching": "Edición y retoque de imágenes",
  "What People Say": "Recomendaciones", "Backend Dev": "Desarrolladora backend", "at": "en",
  "Get in Touch": "Contacto", "Contact Information": "Información de contacto",
  "Name": "Nombre", "Email": "Correo electrónico", "Phone": "Teléfono", "Message": "Mensaje",
  "Your name": "Tu nombre", "your@email.com": "tu@correo.com", "Your message...": "Tu mensaje...",
  "Send Message": "Enviar mensaje", "Sending...": "Enviando...", "Sending message...": "Enviando mensaje...",
  "Monday - Friday": "Lunes a viernes", "Back to Home": "Volver al inicio",
  "My Projects": "Mis proyectos", "Search projects": "Buscar proyectos",
  "Search projects...": "Buscar proyectos...", "Reset Filters": "Restablecer filtros",
  "Filter by technology": "Filtrar por tecnología", "No matching projects": "No hay proyectos que coincidan",
  "Try another search or clear your filters to see all projects.": "Probá otra búsqueda o quitá los filtros para ver todos los proyectos.",
  "Clear filters": "Quitar filtros", "Thank You!": "¡Gracias!",
  "Your message has been sent successfully. I will get back to you as soon as possible.": "Tu mensaje se envió correctamente. Te responderé lo antes posible.",
  "Explore selected projects and experiments. Each one represents a concrete problem solved end to end.": "Explorá una selección de proyectos y experimentos. Cada uno aborda un problema concreto de principio a fin.",
  "Please enter your name.": "Ingresá tu nombre.",
  "Please enter at least 2 characters for your name.": "Ingresá al menos 2 caracteres para tu nombre.",
  "Please enter your email.": "Ingresá tu correo electrónico.",
  "Please enter a valid email address.": "Ingresá una dirección de correo válida.",
  "Please add a message.": "Escribí un mensaje.",
  "Message must be at least 10 characters.": "El mensaje debe tener al menos 10 caracteres.",
  "Message sent successfully.": "Mensaje enviado correctamente.",
  "Please complete all required fields correctly.": "Revisá y completá los campos obligatorios.",
  "Unable to send message right now. Please try again.": "No se pudo enviar el mensaje. Volvé a intentarlo.",
  "Network error. Please try again.": "No se pudo conectar. Revisá tu conexión y volvé a intentarlo.",
  "Campaigns Totem Oasis": "Tótem de campañas Oasis", "Minibus Oasis": "Minibús Oasis",
  "Store Dashboard": "Panel de la tienda",
  "Self-service campaign kiosk for customer registration, prize selection, and QR voucher printing. Worked on touch interactions, clear confirmation steps, and recovery flows for delayed registrations and printing issues.": "Tótem de autoservicio para registrar clientes, elegir premios e imprimir cupones QR. Trabajé en la interacción táctil, las confirmaciones y la recuperación ante demoras en el registro o problemas de impresión.",
  "Minibus operations platform for live trip tracking and passenger event history. Refined the map experience with a desktop side panel, a mobile bottom sheet, and filtered event lists, alongside fixes for trips left active after interruptions.": "Plataforma de minibuses con seguimiento en vivo e historial de eventos de pasajeros. Mejoré el mapa con un panel lateral en escritorio, un panel inferior en móvil y listas filtrables, además de corregir viajes que quedaban activos tras interrupciones.",
  "Online storefront for Quality Wines, developed during a professional internship. As Product Manager, coordinated the team around the catalog, product pages, and shopping cart, connecting interface design with the store's requirements.": "Tienda online de Quality Wines desarrollada durante una práctica profesional. Como responsable de producto, coordiné al equipo en el catálogo, las páginas de producto y el carrito, vinculando el diseño de la interfaz con las necesidades de la tienda.",
  "Administrative dashboard supporting the Quality Wines store, with product, order, and user management. Part of the internship project I coordinated as Product Manager, bringing customer-facing shopping flows and internal operations into one product scope.": "Panel administrativo de Quality Wines para gestionar productos, pedidos y usuarios. Formó parte del proyecto de práctica profesional que coordiné como responsable de producto, integrando la experiencia de compra y la operación interna.",
  "Develop and refine customer-facing interfaces and internal tools, including self-service kiosks, minibus tracking, registration flows, and administrative panels.": "Desarrollo y mejoro interfaces de atención al cliente y herramientas internas: tótems de autoservicio, seguimiento de minibuses, flujos de inscripción y paneles administrativos.",
  "Work on touch and responsive interactions, live maps, multi-step forms, and API integration, with attention to clear feedback and recovery when requests fail or sessions are interrupted.": "Trabajo en interacciones táctiles y adaptables, mapas en vivo, formularios por pasos e integración de APIs, con foco en comunicar estados y recuperar el flujo ante errores o interrupciones.",
  "Developed interfaces for schedule and shift management, alongside rental workflows for property owners and properties, using PHP, Laravel, and Livewire.": "Desarrollé interfaces para gestionar horarios y turnos, junto con flujos de alquileres para propietarios e inmuebles, utilizando PHP, Laravel y Livewire.",
  "Collaborated with the team through Slack, Bitbucket, and Jira for delivery tracking and version control.": "Colaboré con el equipo mediante Slack, Bitbucket y Jira para seguir las entregas y gestionar el control de versiones.",
  "Coordinated a professional internship team delivering an online store and administrative dashboard for Quality Bar / Quality Wines.": "Coordiné un equipo de práctica profesional en el desarrollo de una tienda online y un panel administrativo para Quality Bar / Quality Wines.",
  "Aligned the team around project objectives and supported interface design and delivery across customer-facing shopping and internal management workflows.": "Alineé al equipo con los objetivos del proyecto y acompañé el diseño y la entrega de los flujos de compra y gestión interna.",
  "I had the pleasure of working with Nicolás on the Quality Wines project, where he served as Product Manager. His ability to align the team with objectives was key to our success. Nicolás motivated us, provided constant support, and his creativity and attention to detail elevated every deliverable. His passion for design and leadership left a lasting positive impact on the team.": "Tuve el placer de trabajar con Nicolás en el proyecto Quality Wines, donde se desempeñó como responsable de producto. Su capacidad para alinear al equipo con los objetivos fue clave para nuestro éxito. Nicolás nos motivó y brindó apoyo constante; su creatividad y atención al detalle elevaron cada entrega. Su pasión por el diseño y su liderazgo dejaron una huella positiva en el equipo.",
  "Portfolio Nicolas Loto": "Portfolio Nicolás Loto",
  "Projects | Portfolio Nicolas Loto": "Proyectos | Portfolio Nicolás Loto",
  "Thank You | Portfolio Nicolas Loto": "Gracias | Portfolio Nicolás Loto",
  "Nicolas Portfolio | Frontend Developer & UX/UI Designer": "Portfolio de Nicolás | Desarrollador frontend y diseñador UX/UI",
  "Explore portfolio": "Explorar portfolio", "ASCII eye": "Ojo en arte ASCII",
};

export function translate(text: string, language: Language): string {
  if (language === "en") return text;
  const normalized = text.trim().replace(/\s+/g, " ");
  if (spanish[normalized]) return spanish[normalized];
  const count = normalized.match(/^(\d+) of (\d+) projects$/);
  if (count) return `${count[1]} de ${count[2]} proyectos`;
  const total = normalized.match(/^(\d+) projects$/);
  if (total) return `${total[1]} proyectos`;
  for (const [prefix, replacement] of [["Preview image of ", "Ver imagen de "], ["Technology: ", "Tecnología: "], ["View live demo of ", "Ver demo de "], ["View source code of ", "Ver código de "], ["Visit my ", "Visitar mi "]] as const) {
    if (normalized.startsWith(prefix)) return replacement + translate(normalized.slice(prefix.length), language);
  }
  const reference = normalized.indexOf(" [ref:");
  if (reference !== -1) return translate(normalized.slice(0, reference), language) + normalized.slice(reference);
  return text;
}
