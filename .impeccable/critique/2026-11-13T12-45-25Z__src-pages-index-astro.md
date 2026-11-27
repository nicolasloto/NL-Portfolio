---
target: revisión general manteniendo la línea visual y concepto
total_score: 20
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 2
target_identity: "file:C:\\Users\\nicolas.loto_bingopi\\Documents\\GitHub\\NL-Portfolio\\src\\pages\\index.astro"
target_fingerprint: "sha256:5964cd98e83cc6ae0b8c665e6a23bfcbe14b1f949a44d45dbf62897462cea059"
target_path: "C:\\Users\\nicolas.loto_bingopi\\Documents\\GitHub\\NL-Portfolio\\src\\pages\\index.astro"
timestamp: 2026-11-13T12-45-25Z
slug: src-pages-index-astro
---
Método: dos evaluaciones independientes (design_review y technical_review). Revisión de código; sin validación visual por navegador no disponible.
Target: src/pages/index.astro; alcance home, proyectos y contacto. Modo Experience.

La identidad merece conservarse: negro/esmeralda, ojo ASCII, Geist Pixel Grid y textura terminal. El hero tiene carácter; debajo, paneles y badges repetidos diluyen la jerarquía. La oportunidad es dar protagonismo al trabajo y facilitar contacto.

Heurísticas provisionales:
| Heurística | Nota | Evidencia |
|---|---|---|
| Estado visible | 2 | Contacto anuncia envío; filtros sin contador/estado vacío |
| Lenguaje real | 3 | Secciones claras; falta aporte personal en proyectos |
| Control | 3 | Reset filtros, vuelta y contacto alternativo |
| Consistencia | 3 | Sistema coherente; filtros seleccionados azules |
| Prevención | 2 | Validación presente; teléfono inconsistente |
| Reconocimiento | 2 | Destacados sin enlaces propios |
| Flexibilidad | n/a | Portfolio Experience |
| Estética/minimalismo | 2 | Diez skills y paneles compiten con evidencia |
| Recuperación | 3 | Contacto conserva datos; filtros sin estado vacío |
| Ayuda | n/a | No requiere documentación operativa |
Total: 20/32, aceptable (62,5%), provisional.

Fortalezas: firma visual propia; proyectos reales y testimonio atribuido; formulario con labels, estados y recuperación.
Carga cognitiva moderada: diez skills, siete filtros para cuatro proyectos y falta de divulgación progresiva. Recorrido: inicio memorable, valle en metadatos/skills, evidencia de proyectos insuficientemente accesible, cierre de contacto funcional.

Prioridades:
1. P1 Teléfono: ContactSection.astro:150 enlaza tel:+5493855374055 y muestra +54 9 348 467-0283. Confirmar número correcto y unificar destino/texto. impeccable harden.
2. P1 Filtros: projects.astro:65 oculta checkbox con display:none y elimina acceso de teclado. Usar controles enfocables, búsqueda etiquetada, contador y estado sin resultados. impeccable harden.
3. P2 Proyectos: ProjectsWidget.astro:16 desactiva acciones; títulos/imágenes no enlazan. Exponer demo/código de Quality Wines; describir aporte verificable en NDA. No inventar resultados. impeccable clarify.
4. P2 Recorrido: Hero.astro no ofrece acción a proyectos/contacto; index.astro coloca diez skills antes del trabajo en móvil. Añadir anclas discretas y priorizar proyectos manteniendo tipografía/paleta/ASCII. impeccable layout.
5. P2 Accesibilidad de contacto: nombres restringidos a subconjunto latino; errores sin aria-describedby/aria-invalid; setSelectionRange en input email puede lanzar excepción. Corregir sin modificar estética. impeccable harden.

Personas: Jordan no tiene siguiente acción clara ni evidencia suficiente del aporte bajo NDA; Casey atraviesa skills antes de proyectos y tiene redes con iconos de 20px sin padding; Sam no puede enfocar filtros; Riley encuentra teléfono contradictorio y filtros vacíos sin explicación.
Menores: Oasis tiene descripción y viñeta vacías; un testimonio ocupa grid de dos columnas; scroll cue sin reduced-motion; encabezados h3 como secciones; revisar tamaños táctiles.
Detector: 8 avisos, overused-font 6 y codex-grid-background 2, en DitherBackground.astro (147,61) y Layout.astro (87,95,103,132,198,149). Son señales estilísticas, no ocho defectos: Geist Pixel se detecta por prefijo y cuadrículas pertenecen al concepto.
Sin medición de contraste, overflow, zoom, rendimiento ni capturas desktop/móvil. No afirmar fallos visuales no observados.
Preguntas: prioridad entre acceso al trabajo y contacto/accesibilidad; alcance entre cinco prioridades y todas las observaciones.
