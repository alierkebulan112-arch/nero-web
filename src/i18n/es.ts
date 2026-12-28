import type { Dictionary } from "./en";

const es: Dictionary = {
  tagline: "Agente de IA para Windows",
  ui: {
    language: "Idioma",
    skip: "Ir al contenido",
    menu: "Abrir el menú",
    close: "Cerrar",
    pause: "Pausar el vídeo",
    play: "Reproducir el vídeo",
  },
  nav: {
    how: "Cómo funciona",
    safety: "Seguridad",
    pricing: "Precio",
    about: "Quiénes somos",
    faq: "Preguntas",
  },
  actions: {
    download: "Descargar Nero",
    send: "Enviar el enlace a mi ordenador",
    seeHow: "Ver cómo funciona",
  },
  hero: {
    titleA: "Di el objetivo.",
    titleB: "Nero lo hace.",
    body: "Un agente de IA para tu ordenador con Windows. Trabaja con tus archivos, aplicaciones y código, y pregunta antes de cualquier acción arriesgada.",
    film: "Demostración con guion, acelerada. El resultado depende del modelo de IA que elijas.",
  },
  examples: {
    label: "Qué puedes pedirle",
    items: [
      ["Hacer una presentación", "Di el tema. Nero escribe las diapositivas y te da un archivo de PowerPoint de verdad."],
      ["Corregir un error", "Nero encuentra la línea incorrecta, te muestra el cambio y ejecuta las comprobaciones."],
      ["Explicar lo que hay en pantalla", "Selecciona un texto y pulsa Alt+G. Nero lo explica, lo traduce o lo resume ahí mismo."],
    ],
  },
  how: {
    label: "Cómo funciona",
    title: "Tú pides, Nero trabaja, tú decides",
    items: [
      ["Di lo que necesitas", "Escríbelo como se lo dirías a un compañero. No hay comandos que aprender."],
      ["Mira primero el plan", "Nero divide la tarea en pasos y muestra en cuál está."],
      ["Aprueba lo arriesgado", "Borrar, enviar, instalar y los comandos del terminal esperan tu clic. Stop o Esc detiene el trabajo al instante."],
      ["Compruébalo o deshazlo", "Nero guarda un punto de retorno antes de editar archivos y después comprueba el resultado. Con un solo paso vuelves atrás."],
    ],
  },
  code: {
    title: "Archivos, código y agente en una sola ventana",
    body: "Nero Code abre tu proyecto, lo lee, edita las líneas necesarias y ejecuta comandos. La página que estás creando queda justo al lado del chat.",
    points: [
      ["Lista de archivos", "Todo el proyecto a la vista, cualquier archivo a un clic."],
      ["Editor", "Cada línea que cambió el agente queda marcada."],
      ["Terminal", "Nero pregunta antes de ejecutar un comando."],
      ["Resultado", "Ves la página terminada en la misma ventana."],
    ],
    cli: ["También en cualquier terminal", "Escribe nero en VS Code o en cualquier terminal y el agente empieza en la carpeta en la que estás."],
    connect: ["Con los servicios que usas", "Conecta GitHub, Notion, Slack, bases de datos y tus propios servidores MCP."],
  },
  browser: {
    title: "Un navegador para Windows basado en Chromium",
    body: "Nero Browser usa el mismo motor que Chrome y Edge, así que tus sitios de siempre se abren como de costumbre. Es una aplicación aparte que se instala junto con Nero AI.",
  },
  safety: {
    title: "Adónde van tus datos",
    items: [
      ["Modelo local", "Con Ollama, todo se procesa en tu propio ordenador."],
      ["Modelo en línea", "Tu petición va solo al proveedor que elegiste, y solo después de que añadas una clave."],
      ["Contraseñas y claves", "Las claves SSH, los archivos con credenciales y los campos de contraseña están cerrados para el agente."],
      ["Aislamiento", "Si quieres, los comandos se ejecutan en un entorno aislado: sin red y sin salir de la carpeta del proyecto."],
    ],
  },
  setup: {
    title: "Empieza en tres pasos",
    steps: [
      ["Descarga e instala", "Nero y Nero Browser vienen en un solo instalador para Windows."],
      ["Conecta un modelo", "Instala Ollama y descarga un modelo, o pega tu propia clave de API."],
      ["Dale una tarea", "Abre Chat o Agent y escribe lo que necesitas."],
    ],
    note: "Los modelos de IA no vienen en el instalador. Los proveedores en línea pueden cobrar por los suyos.",
    youtube: "Ver a Nero en acción en YouTube",
  },
  pricing: {
    title: "Empieza gratis",
    soonBody: "Nero es gratis hoy. El plan Pro abre pronto.",
    freePoints: ["Chat, agente y widget", "Un modelo local o tu propia clave de API", "Nero Browser se instala con él"],
    proPoints: ["Todo lo de Free", "Nero Code: el editor (IDE) y el terminal", "Apoyas el desarrollo de Nero"],
    per: "al mes",
    soon: "Próximamente",
    soonNote: "El pago de Pro aún no está abierto. Cuando lo esté, pagarás con Kaspi; no se cobra nada automáticamente.",
    soonAnswer:
      "Sí, hoy Nero se puede descargar y usar gratis. Pronto habrá un plan Pro de {price} al mes. Los modelos de IA y las API de terceros pueden tener su propio coste.",
  },
  about: {
    title: "Creamos un agente que hace el trabajo en el ordenador",
    body: "Nero no solo responde: trabaja con archivos, el terminal y las aplicaciones, y pregunta antes de una acción arriesgada. La interfaz está en kazajo, ruso e inglés.",
    cards: [
      ["Objetivo", "Un ayudante al que cualquiera pueda darle una tarea en su idioma y que entregue un resultado terminado."],
      ["Modelo de negocio", "La descarga y las funciones principales son gratis. El plan Pro cuesta {price} al mes."],
      ["Hoy", "La demo Nero 1.0.0 para Windows se puede descargar en este sitio."],
      ["Después", "Un modelo que funcione sin clave nada más iniciar sesión, documentos de oficina y una versión web."],
    ],
    team: "Equipo",
    founder: "Fundador",
    contact: "Contacto",
  },
  faq: {
    title: "Preguntas y respuestas",
    free: "¿Nero es gratis?",
    terminal: ["¿Puedo usarlo en un terminal?", "Sí. Después de instalarlo, abre un terminal nuevo o una ventana de VS Code y escribe nero."],
    items: [
      ["¿Funciona sin internet?", "Sí, con un modelo local en Ollama. La búsqueda web y los modelos en línea necesitan conexión."],
      ["¿Los modelos de IA están incluidos?", "No. Instala Ollama y descarga un modelo, o conecta un proveedor en línea con tu propia clave."],
      ["¿Qué Windows necesito?", "Windows 10 u 11 de 64 bits. Todavía no hay versión para Mac ni Linux."],
      [
        "¿Por qué Windows muestra un aviso al instalarlo?",
        "El instalador aún no tiene firma digital, así que Windows no lo reconoce. Descárgalo solo desde este sitio o desde nuestra página de GitHub y compara su código SHA-256 con el publicado allí.",
      ],
      [
        "¿Puede Nero actuar sin mi permiso?",
        "De forma predeterminada pregunta antes de borrar, enviar, instalar y ejecutar comandos del terminal. También hay un interruptor Auto-approve, que solo tú puedes activar.",
      ],
      ["¿Qué idiomas tiene?", "Este sitio está en 27 idiomas. La interfaz de Nero 1.0.0 está en kazajo, ruso e inglés."],
      ["¿Dónde se guardan mis claves de API?", "En tu ordenador, separadas de los ajustes del chat."],
    ],
  },
  final: "Dale a Nero su primera tarea",
  footer: {
    follow: "Síguenos",
    privacy: "Privacidad",
  },
  privacy: {
    app: "En Nero: con un modelo local, todo se procesa en tu ordenador. La búsqueda web y los modelos en línea solo funcionan después de que los actives. Las claves de API se guardan separadas de los ajustes del chat.",
    site: "En este sitio: ni analítica ni publicidad. El idioma que eliges se guarda en tu navegador y las fuentes se cargan desde Google Fonts.",
  },
  alt: {
    film: "Vídeo corto: Nero crea el sitio de una floristería, prepara diapositivas, corrige un error y hace una captura de pantalla",
    slides: "Diapositivas del plan de negocio de una floristería, hechas por Nero",
    fix: "Una corrección de código en Nero: una línea eliminada, otra añadida, comprobaciones superadas",
    explain: "El panel de Nero explica una línea seleccionada de un informe trimestral",
    goal: "Una petición escrita a Nero: crea un sitio para mi floristería",
    plan: "El plan de Nero para el sitio, en cuatro pasos",
    approval: "Nero pide permiso para controlar el ordenador, con los botones Approve y Reject",
    checks: "Un archivo modificado y una comprobación superada en Nero",
    window: "La ventana de Nero Code: el chat, el sitio de la cafetería terminado y la lista de archivos",
    cli: "Nero, en un terminal, silencia el portátil cuando se le pide",
    browser: "Una pestaña nueva en Nero Browser",
  },
};

export default es;
