import type { BlogPost } from "../blog-posts";

const autor = {
  author: "Brayan López",
  authorRole: "CEO de SportMaps",
  authorUrl: "https://www.linkedin.com/in/brayanlopezro/",
};

export const futbolEntrenamientoPosts: BlogPost[] = [
  // ───────────────────────── 1. Planificación semanal ─────────────────────────
  {
    slug: "planificacion-semanal-sesiones-escuela-de-futbol",
    title: "Planificación semanal de sesiones en una escuela de fútbol",
    excerpt:
      "Cómo armar la semana de entrenamientos por categoría: objetivo, estructura de la sesión, ejemplo de microciclo y qué registrar.",
    category: "Guías",
    readTime: "7 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "Una escuela de fútbol que improvisa cada sesión suele terminar repitiendo los mismos ejercicios, con los niños esperando en fila y con un cuerpo técnico que no sabe qué hizo el compañero la semana pasada. Planificar no es llenar un formato: es decidir qué quieres que aprendan los jugadores esta semana y organizar el tiempo para que lo practiquen jugando. Esta guía te da una estructura simple que puedes adaptar a cualquier categoría.",
      },
      { type: "h2", content: "Primero el objetivo, después el ejercicio" },
      {
        type: "p",
        content:
          "El error más común es empezar por el ejercicio que se vio en un video. Invierte el orden: define un objetivo de la semana por categoría y luego busca las actividades que lo trabajan. Un objetivo útil es observable y cabe en una frase.",
      },
      {
        type: "ul",
        items: [
          "Sub-8: conducir con la cabeza levantada y cambiar de dirección.",
          "Sub-10: pasar y ofrecerse para recibir (apoyos cercanos).",
          "Sub-12: orientar el control hacia el espacio libre.",
          "Sub-14: salir jugando desde atrás con superioridad numérica.",
          "Sub-16: transición defensa-ataque tras recuperar el balón.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "Un solo objetivo principal por semana y uno secundario es suficiente. Si intentas enseñar cinco cosas, los jugadores se quedan con ninguna.",
      },
      { type: "h2", content: "Estructura de una sesión de 75 a 90 minutos" },
      {
        type: "p",
        content:
          "No existe una única fórmula, pero una estructura de cuatro bloques funciona bien en formación y es fácil de explicar a un entrenador nuevo.",
      },
      {
        type: "table",
        headers: ["Bloque", "Duración orientativa", "Qué se hace"],
        rows: [
          ["Activación con balón", "10 a 15 min", "Movilidad, coordinación y toques en un juego o circuito corto. Todos con balón."],
          ["Parte principal 1", "20 a 25 min", "Ejercicio o juego reducido que trabaja el objetivo con oposición."],
          ["Parte principal 2", "20 a 25 min", "Progresión: más jugadores, más espacio o más reglas para acercarse al partido."],
          ["Juego final y cierre", "15 a 20 min", "Partido condicionado y charla corta: ¿qué aprendimos hoy?"],
        ],
      },
      { type: "h3", content: "Reglas para que la sesión fluya" },
      {
        type: "ol",
        items: [
          "Que cada niño toque el balón muchas veces: evita filas largas y estaciones con un solo balón.",
          "Prepara el material antes de que lleguen los jugadores (conos, petos, porterías).",
          "Explica en menos de un minuto y corrige durante el juego, no parando todo.",
          "Termina siempre con juego: es lo que los niños recuerdan y lo que los hace volver.",
        ],
      },
      { type: "h2", content: "Ejemplo de microciclo para una categoría Sub-12 (3 sesiones)" },
      {
        type: "p",
        content:
          "Supón un objetivo principal: «orientar el control hacia el espacio libre». Así podrían repartirse tres sesiones en la semana, con el partido o festival el fin de semana.",
      },
      {
        type: "ul",
        items: [
          "Sesión 1 (martes): técnica con oposición ligera. Juego 4 contra 2 en cuadro de 10x10 m, controlando en dirección contraria al defensor. Cierre con partido 6 contra 6 donde vale doble el gol tras un control orientado.",
          "Sesión 2 (jueves): juegos reducidos 3 contra 3 con comodines y porterías pequeñas; foco en mirar antes de recibir. Cierre con partido condicionado a máximo tres toques.",
          "Sesión 3 (viernes, más suave): rondo de calentamiento, circuito técnico breve y partido libre. Espacio para que los niños propongan reglas.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "La intensidad y el volumen dependen del grupo, de la edad biológica y del calendario escolar. Son referencias para empezar; ajústalas con lo que observes en cancha.",
      },
      { type: "h2", content: "Ajusta según el grupo, no según el papel" },
      {
        type: "p",
        content:
          "Una planificación es una hipótesis. Si el grupo llega cansado de exámenes, baja la exigencia y sube el juego libre. Si un ejercicio no funciona en diez minutos, simplifícalo: reduce el espacio, quita una regla o agrega un jugador. Anota al final qué funcionó y qué cambiarías; esa nota es la que mejora la siguiente semana.",
      },
      { type: "h2", content: "Qué conviene dejar registrado" },
      {
        type: "ul",
        items: [
          "Objetivo de la semana y categoría.",
          "Ejercicios usados (con un nombre corto para reutilizarlos).",
          "Asistencia de cada sesión: quién estuvo y quién no.",
          "Observaciones individuales relevantes (sin etiquetas negativas para menores).",
          "Ajustes para la próxima semana.",
        ],
      },
      {
        type: "p",
        content:
          "Cuando esto queda en un solo lugar, cualquier entrenador puede cubrir a otro sin empezar de cero y la dirección técnica puede revisar la coherencia entre categorías. Si hoy lo manejas en cuadernos o chats sueltos, empieza por una plantilla compartida y, cuando crezca, pasa a una herramienta que centralice sesiones y asistencia.",
      },
      { type: "h2", content: "Errores frecuentes al planificar" },
      {
        type: "ul",
        items: [
          "Copiar la sesión de un equipo profesional sin adaptarla a la edad.",
          "Planificar demasiados ejercicios y no alcanzar a profundizar en ninguno.",
          "No dejar tiempo de juego libre o partido al final.",
          "No revisar la planificación después de aplicarla.",
        ],
      },
      {
        type: "cta",
        title: "Planifica y registra tus sesiones en SportMaps",
        description:
          "Planificador de entrenamientos por categoría, asistencia desde el celular y evaluaciones de jugadores en un solo lugar. Empieza gratis con hasta 20 alumnos.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "planificacion-entrenamiento-mesociclos-escuela",
      "categorias-por-ano-de-nacimiento-futbol-formativo",
      "como-abrir-una-escuela-de-futbol-en-colombia",
    ],
    about: ["planificación de entrenamientos de fútbol", "escuelas de fútbol formativo", "microciclo semanal"],
    faqs: [
      {
        question: "¿Cuánto debe durar una sesión de entrenamiento en una escuela de fútbol?",
        answer:
          "En formación suele estar entre 60 y 90 minutos según la edad: más corta para las categorías menores y más larga para las mayores. Lo importante es que los niños tengan muchos contactos con el balón y terminen jugando.",
      },
      {
        question: "¿Cuántas veces por semana deben entrenar los niños?",
        answer:
          "Depende de la categoría y del calendario escolar. Muchas escuelas trabajan entre dos y tres sesiones semanales en categorías formativas, dejando descanso suficiente y espacio para otras actividades.",
      },
    ],
  },

  // ───────────────────────── 2. Rondos y juegos reducidos ─────────────────────────
  {
    slug: "rondos-y-juegos-reducidos-futbol-formativo",
    title: "Rondos y juegos reducidos: guía práctica para el entrenador",
    excerpt:
      "Qué son los rondos y los juegos reducidos, por qué se usan tanto en formación, ejemplos listos para cancha y cómo progresarlos según la edad.",
    category: "Guías",
    readTime: "7 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...autor,
    heroGradient: "from-sport-accent to-sport-primary",
    body: [
      {
        type: "p",
        content:
          "Si hay dos herramientas que casi todo entrenador de fútbol formativo usa, son el rondo y el juego reducido. Tienen algo en común: ponen a los jugadores a decidir bajo presión, con mucho contacto con el balón y en espacios parecidos a los del partido. Aquí te explicamos cómo funcionan y te dejamos ejemplos concretos para llevar a la cancha.",
      },
      { type: "h2", content: "Qué es un rondo" },
      {
        type: "p",
        content:
          "Un rondo es un ejercicio de posesión en el que un grupo de jugadores forma un círculo o un cuadro y se pasa el balón mientras uno o dos defensores intentan recuperarlo. Si el defensor lo toca, intercambia lugar con quien perdió el balón. Suele ser un buen espacio para trabajar el primer control, el pase preciso, la orientación del cuerpo y la comunicación.",
      },
      { type: "h3", content: "Variantes sencillas" },
      {
        type: "ul",
        items: [
          "4 contra 1 en un cuadro de 6x6 m: ideal para categorías menores.",
          "5 contra 2 en 8x8 m: más opciones de pase, más presión.",
          "Rondo con comodín: un jugador siempre está con el equipo que tiene el balón.",
          "Rondo con límite de toques: dos toques para forzar la decisión rápida.",
        ],
      },
      { type: "h2", content: "Qué es un juego reducido" },
      {
        type: "p",
        content:
          "Es un partido con menos jugadores, en un espacio más pequeño y con reglas que dirigen la atención hacia un aspecto del juego. Los formatos 3 contra 3, 4 contra 4 o 5 contra 5 suelen ser más útiles en formación porque cada niño participa en cada jugada.",
      },
      {
        type: "table",
        headers: ["Formato", "Espacio orientativo", "Qué suele favorecer"],
        rows: [
          ["3 contra 3 con porterías pequeñas", "20x15 m", "Duelos, toma de decisión rápida, mucha participación."],
          ["4 contra 4 con comodines", "30x20 m", "Apoyos, circulación y superioridad numérica."],
          ["5 contra 5 + portero", "40x30 m", "Salida de balón, pressing y transiciones."],
          ["7 contra 7", "Medio campo", "Ocupación de espacios y relaciones entre líneas."],
        ],
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "Cambia una sola variable a la vez: el espacio, el número de jugadores, la regla o la zona de gol. Así sabes qué produjo el cambio en el juego.",
      },
      { type: "h2", content: "Cómo condicionar el juego para enseñar algo" },
      {
        type: "p",
        content:
          "La regla es la herramienta de enseñanza. Algunos ejemplos que puedes probar:",
      },
      {
        type: "ul",
        items: [
          "Para que se ofrezcan: el gol solo vale si antes pasaron tres compañeros distintos por el balón.",
          "Para que levanten la cabeza: el pase hacia atrás suma medio punto, el pase que rompe una línea suma uno.",
          "Para trabajar la transición: al recuperar, tienen cinco segundos para finalizar.",
          "Para fomentar el desmarque: solo vale el gol si hubo un jugador que cambió de zona antes de recibir.",
        ],
      },
      { type: "h2", content: "Ejemplo de bloque de 25 minutos" },
      {
        type: "ol",
        items: [
          "5 minutos: rondo 5 contra 2, rotando defensores cada vez que pierdan el balón.",
          "8 minutos: juego 4 contra 4 más dos comodines; foco en dar apoyo cerca al compañero.",
          "2 minutos de pausa con agua y una pregunta abierta: «¿dónde estaba el espacio libre?».",
          "10 minutos: partido 6 contra 6 con la misma consigna, ahora con porteros.",
        ],
      },
      { type: "h2", content: "Adaptar por edad" },
      {
        type: "ul",
        items: [
          "Categorías menores: pocas reglas, espacios amplios y muchas repeticiones jugando. El disfrute es el objetivo.",
          "Categorías intermedias: más condiciones tácticas, pero explicadas con ejemplos simples.",
          "Categorías mayores: se pueden agregar oposiciones reales, límites de tiempo y objetivos colectivos.",
        ],
      },
      { type: "h2", content: "Errores frecuentes" },
      {
        type: "ul",
        items: [
          "Rondos con círculos demasiado grandes que se vuelven un pase largo sin presión.",
          "Pausar el juego cada diez segundos para corregir y matar el ritmo.",
          "Agrupar siempre a los mismos niños y dejar al más débil sin balón.",
          "Usar el mismo juego reducido toda la temporada sin variaciones.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "Cada grupo es distinto. Observa, ajusta y, si dudas sobre carga o intensidad en un niño concreto, conversa con su familia y, cuando haga falta, con un profesional de la salud.",
      },
      { type: "h2", content: "Registra lo que funcionó" },
      {
        type: "p",
        content:
          "Un banco de ejercicios con nombre, espacio, reglas y variantes ahorra horas de preparación. Cuando el cuerpo técnico comparte ese banco, las categorías se alinean y el trabajo se vuelve acumulativo en lugar de empezar de cero cada temporada.",
      },
      {
        type: "cta",
        title: "Lleva tus sesiones a un solo lugar",
        description:
          "Con SportMaps registras asistencia, planificas por categoría y dejas la información lista para todo el cuerpo técnico.",
        href: "/escuelas",
        label: "Conocer SportMaps",
      },
    ],
    related: [
      "planificacion-semanal-sesiones-escuela-de-futbol",
      "pizarra-tactica-digital-para-entrenadores",
      "categorias-por-ano-de-nacimiento-futbol-formativo",
    ],
    about: ["rondos de fútbol", "juegos reducidos", "entrenamiento de fútbol formativo"],
    faqs: [
      {
        question: "¿Qué diferencia hay entre un rondo y un juego reducido?",
        answer:
          "El rondo es un ejercicio de posesión donde unos jugadores mantienen el balón y otros intentan quitarlo. El juego reducido es un partido en espacio y número de jugadores menores, con porterías o zonas de gol y reglas condicionadas.",
      },
      {
        question: "¿Desde qué edad se pueden usar rondos?",
        answer:
          "Se pueden adaptar desde edades tempranas con espacios amplios, pocas reglas y mucho juego libre. Lo recomendable es que sean un medio para jugar y disfrutar, no una exigencia técnica.",
      },
    ],
  },

  // ───────────────────────── 3. Preparación física por edades ─────────────────────────
  {
    slug: "preparacion-fisica-futbol-formativo-por-edades",
    title: "Preparación física en fútbol formativo: enfoque por edades",
    excerpt:
      "Qué trabajar y qué evitar en cada etapa: coordinación, velocidad, resistencia y fuerza adaptadas a niños y adolescentes, siempre desde el juego.",
    category: "Guías",
    readTime: "7 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "La preparación física en formación no es una versión pequeña de la de un equipo profesional. Los niños y adolescentes están creciendo y no todos lo hacen al mismo ritmo: dos jugadores de la misma edad pueden tener un desarrollo físico muy distinto. Por eso el enfoque suele ser desarrollar capacidades de forma progresiva, a través del juego y con mucha variedad. Esta guía resume ideas generales; no reemplaza la valoración de un profesional de la salud o de un preparador físico.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Este artículo es informativo y no constituye consejo médico. Si un jugador siente dolor, mareo, fatiga persistente o tiene una condición de salud, debe consultar a un profesional antes de continuar entrenando.",
      },
      { type: "h2", content: "Principios generales" },
      {
        type: "ul",
        items: [
          "Priorizar el aprendizaje motor: correr, saltar, girar, caer y levantarse bien.",
          "Variar los estímulos para no especializarse demasiado pronto.",
          "Integrar lo físico dentro de juegos con balón siempre que sea posible.",
          "Respetar descansos y evitar cargas que se perciban como castigo.",
          "Considerar la edad biológica, no solo la fecha de nacimiento.",
        ],
      },
      { type: "h2", content: "Qué suele trabajarse en cada etapa" },
      {
        type: "table",
        headers: ["Etapa orientativa", "Énfasis habitual", "Cómo se suele trabajar"],
        rows: [
          ["Iniciación (6 a 8 años)", "Coordinación, equilibrio, agilidad, diversión", "Juegos con balón y sin balón, relevos, circuitos lúdicos cortos."],
          ["Formación base (9 a 11 años)", "Coordinación avanzada, velocidad de reacción, resistencia aeróbica general", "Juegos reducidos, carreras con cambios de dirección, saltos con peso corporal."],
          ["Desarrollo (12 a 14 años)", "Velocidad, fuerza con peso corporal, movilidad; atención a los cambios del crecimiento", "Circuitos técnico-físicos, pliometría suave, ejercicios de control corporal."],
          ["Consolidación (15 a 17 años)", "Resistencia específica, potencia progresiva, prevención", "Trabajo de fuerza guiado y supervisado, intermitentes con balón."],
        ],
      },
      {
        type: "p",
        content:
          "Estas edades son referencias amplias, no reglas. La maduración varía y el entrenador debe observar a cada grupo.",
      },
      { type: "h2", content: "Calentamiento que sí aporta" },
      {
        type: "p",
        content:
          "Un buen calentamiento no es trotar dos vueltas y estirar. Se recomienda una activación progresiva que prepare articulaciones y músculos para lo que viene.",
      },
      {
        type: "ol",
        items: [
          "Movilidad articular suave (tobillos, caderas, hombros) 3 a 4 minutos.",
          "Juego de persecución o relevos con balón 4 a 5 minutos.",
          "Ejercicios de coordinación: skipping, cambios de ritmo, saltos cortos 3 minutos.",
          "Aceleraciones progresivas hasta un ritmo cercano al de la sesión.",
        ],
      },
      { type: "h2", content: "Fuerza en niños y adolescentes" },
      {
        type: "p",
        content:
          "En categorías formativas suele recomendarse trabajar la fuerza con el propio peso corporal, con buena técnica y supervisión adulta: sentadillas controladas, planchas, zancadas, saltos bajos. Evita pruebas de repetición máxima y cargas externas pesadas sin acompañamiento de un profesional capacitado. El objetivo es aprender a moverse bien, no levantar más.",
      },
      { type: "h2", content: "Resistencia a través del juego" },
      {
        type: "p",
        content:
          "Los juegos reducidos con pausas bien dosificadas permiten mejorar la capacidad aeróbica sin recurrir a carreras monótonas. Por ejemplo, tres bloques de 4 minutos de 4 contra 4 con dos minutos de pausa activa suelen exigir bastante y mantienen la atención.",
      },
      { type: "h2", content: "Señales para bajar la exigencia" },
      {
        type: "ul",
        items: [
          "Cansancio que se arrastra de una sesión a otra.",
          "Quejas repetidas de dolor en el mismo lugar.",
          "Desgano o desinterés repentino.",
          "Épocas de exámenes, viaje o crecimiento rápido.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "Pregunta a los niños, con sus palabras, cómo se sintieron al terminar. Una simple escala de «fácil, medio, difícil» ya da información útil al entrenador.",
      },
      { type: "h2", content: "Qué evitar" },
      {
        type: "ul",
        items: [
          "Correr como castigo.",
          "Dietas o control de peso en menores: ese tema le corresponde a la familia y a profesionales de la salud.",
          "Especializar a un niño en una sola posición y un solo patrón de movimiento a edades tempranas.",
          "Ignorar el descanso y las vacaciones del calendario.",
        ],
      },
      { type: "h2", content: "Comunicarlo a las familias" },
      {
        type: "p",
        content:
          "Cuando los padres entienden por qué se juega más de lo que se corre, la conversación cambia. Explica el enfoque en la reunión de inicio, comparte pautas de descanso y pide que informen cualquier lesión o condición de salud para ajustar la carga.",
      },
      {
        type: "cta",
        title: "Un historial por jugador, sin cuadernos sueltos",
        description:
          "En SportMaps registras asistencia y evaluaciones por jugador para ver su evolución y conversar con las familias con información clara.",
        href: "/escuelas",
        label: "Ver SportMaps",
      },
    ],
    related: [
      "gestion-de-cargas-futbol-formativo-que-medir",
      "planificacion-semanal-sesiones-escuela-de-futbol",
      "como-acompanar-a-tu-hijo-deportista-sin-presionarlo",
    ],
    about: ["preparación física infantil", "fútbol formativo", "desarrollo motor por edades"],
    faqs: [
      {
        question: "¿Los niños pueden hacer ejercicios de fuerza?",
        answer:
          "Suele considerarse adecuado trabajar fuerza con el propio peso corporal, buena técnica y supervisión. Las cargas máximas no se recomiendan en menores. Ante dudas, conviene consultar a un profesional de la salud o a un preparador físico especializado.",
      },
      {
        question: "¿Cómo saber si un niño está entrenando demasiado?",
        answer:
          "Cansancio persistente, dolor repetido, pérdida de interés o bajón académico son señales para revisar la carga. Se recomienda hablar con la familia y, si hace falta, con un profesional de la salud.",
      },
    ],
  },

  // ───────────────────────── 4. Gestión de cargas ─────────────────────────
  {
    slug: "gestion-de-cargas-futbol-formativo-que-medir",
    title: "Gestión de cargas en fútbol formativo: qué medir y cómo",
    excerpt:
      "Cómo seguir la carga de entrenamiento en categorías formativas: asistencia, duración, percepción de esfuerzo y descanso, sin tecnología costosa.",
    category: "Guías",
    readTime: "7 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...autor,
    heroGradient: "from-sport-accent to-sport-primary",
    body: [
      {
        type: "p",
        content:
          "Hablar de «gestión de cargas» suena a GPS y laboratorios, pero en una escuela formativa significa algo mucho más simple: saber cuánto está entrenando y jugando cada niño para no pasarse ni quedarse corto. Con herramientas básicas y constancia, un cuerpo técnico puede tomar mejores decisiones sin necesidad de equipos especiales.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Este contenido es general y no sustituye a un profesional de la salud o a un preparador físico. Para lesiones, dolor o condiciones médicas, consulta siempre a un especialista.",
      },
      { type: "h2", content: "Qué es la carga y por qué importa" },
      {
        type: "p",
        content:
          "La carga es el conjunto de estímulos que recibe el jugador: sesiones, partidos, trayectos, clases de educación física y otros deportes. Se suele distinguir entre la carga externa (lo que se hace: minutos, tipo de ejercicio) y la carga interna (cómo la vive el niño: cansancio, sensación de esfuerzo). En formación, mirar las dos ayuda a evitar la acumulación excesiva.",
      },
      { type: "h2", content: "Cuatro datos que sí vale la pena registrar" },
      {
        type: "ol",
        items: [
          "Asistencia: quién viene, con qué frecuencia y quién falta varias sesiones seguidas.",
          "Duración de cada sesión y de cada partido jugado.",
          "Percepción de esfuerzo: una escala simple de 1 a 10 o con caritas para los más pequeños.",
          "Observaciones: cansancio, molestias reportadas, cambios de ánimo, exámenes escolares.",
        ],
      },
      { type: "h2", content: "Una escala sencilla de percepción de esfuerzo" },
      {
        type: "p",
        content:
          "Al terminar la sesión, pregunta: «¿qué tan difícil fue hoy?». Para niños pequeños, usa tres opciones; para adolescentes, una escala numérica.",
      },
      {
        type: "table",
        headers: ["Categoría", "Escala sugerida", "Cómo registrarla"],
        rows: [
          ["Sub-8 a Sub-10", "Fácil, medio, difícil", "Levantan la mano o señalan una cara en un cartel."],
          ["Sub-12 a Sub-14", "1 a 5", "Responden en voz baja al entrenador o en una ficha."],
          ["Sub-16 en adelante", "1 a 10", "Lo anotan ellos mismos o en una planilla del grupo."],
        ],
      },
      {
        type: "p",
        content:
          "Una forma práctica de estimar la carga de la sesión es multiplicar los minutos por la percepción de esfuerzo. No es una ciencia exacta, pero permite comparar semanas entre sí y detectar picos.",
      },
      { type: "h2", content: "Cómo leer la semana" },
      {
        type: "ul",
        items: [
          "Si una semana sube mucho respecto a las anteriores, se recomienda moderar la siguiente.",
          "Si un jugador juega todos los partidos de varias categorías, conviene revisar su calendario.",
          "Después de vacaciones o de parar por enfermedad, el regreso suele ser mejor si es gradual.",
          "Los festivales y torneos concentran muchos minutos en pocos días: planifica descanso antes y después.",
        ],
      },
      { type: "h2", content: "Cuidar a los niños que juegan en dos equipos" },
      {
        type: "p",
        content:
          "Es común que un jugador destacado juegue con su categoría y con la superior, además de entrenar en el colegio. Esa suma pasa desapercibida si cada entrenador mira solo su grupo. Un registro compartido de asistencia y minutos jugados permite conversar entre cuerpos técnicos y con la familia antes de que aparezca el agotamiento.",
      },
      { type: "h2", content: "Qué hacer cuando aparece una señal de alerta" },
      {
        type: "ol",
        items: [
          "Conversar con el jugador y con su familia, sin juzgar.",
          "Ajustar la exigencia: menos minutos, más juego libre, más descanso.",
          "Sugerir valoración con un profesional de la salud si hay dolor o molestias que persisten.",
          "Hacer seguimiento en las siguientes semanas y dejar nota del resultado.",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "No necesitas más datos, necesitas datos que se usen. Cuatro columnas bien llenadas valen más que veinte vacías.",
      },
      { type: "h2", content: "Un formato mínimo de seguimiento" },
      {
        type: "p",
        content:
          "Para cada sesión, anota: fecha, categoría, minutos, esfuerzo percibido promedio del grupo, asistentes y observaciones. Para cada jugador con alguna novedad, una nota breve y la fecha. Revisa la tabla cada semana en una reunión corta del cuerpo técnico.",
      },
      { type: "h2", content: "Lo que no se debe hacer" },
      {
        type: "ul",
        items: [
          "Usar los datos para comparar o exponer públicamente a los niños.",
          "Tomar decisiones médicas: eso corresponde a profesionales de la salud.",
          "Aumentar cargas solo porque el calendario de torneos lo pide.",
        ],
      },
      {
        type: "cta",
        title: "Asistencia y observaciones en un solo registro",
        description:
          "SportMaps te ayuda a llevar asistencia por sesión y evaluaciones por jugador para que el cuerpo técnico tenga el panorama completo.",
        href: "/escuelas",
        label: "Explorar SportMaps",
      },
    ],
    related: [
      "preparacion-fisica-futbol-formativo-por-edades",
      "planificacion-semanal-sesiones-escuela-de-futbol",
      "por-que-se-retiran-los-ninos-del-deporte",
    ],
    about: ["gestión de cargas de entrenamiento", "percepción subjetiva del esfuerzo", "fútbol formativo"],
    faqs: [
      {
        question: "¿Necesito GPS o tecnología para gestionar cargas en una escuela?",
        answer:
          "No necesariamente. Registrar asistencia, minutos, percepción de esfuerzo y observaciones ya aporta información útil para tomar decisiones en categorías formativas.",
      },
      {
        question: "¿Cada cuánto conviene revisar la carga del grupo?",
        answer:
          "Una revisión semanal breve del cuerpo técnico suele ser suficiente para detectar picos o jugadores que necesitan ajustes.",
      },
    ],
  },

  // ───────────────────────── 5. Evaluación y familias ─────────────────────────
  {
    slug: "evaluar-jugadores-y-comunicar-a-las-familias-futbol",
    title: "Evaluar jugadores y comunicarlo a las familias en el fútbol",
    excerpt:
      "Cómo diseñar una evaluación formativa justa, qué criterios mirar por edad y cómo contarle los resultados a los padres sin presión.",
    category: "Guías",
    readTime: "8 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "Evaluar en formación no es poner nota para ver quién es el mejor: es entender cómo evoluciona cada jugador y qué necesita para seguir creciendo. Y comunicarlo a las familias es la parte más delicada, porque un mensaje mal planteado puede generar presión, comparaciones o desmotivación. Aquí encuentras un enfoque práctico para ambas tareas.",
      },
      { type: "h2", content: "Qué sí y qué no debe hacer una evaluación formativa" },
      {
        type: "ul",
        items: [
          "Sí: describir fortalezas, aspectos a mejorar y un siguiente paso concreto.",
          "Sí: compararse con la propia evolución del niño.",
          "No: ordenar a los niños en un ranking público.",
          "No: etiquetar a un menor («no sirve», «es lento»).",
          "No: decidir el futuro del jugador con una sola observación.",
        ],
      },
      { type: "h2", content: "Cuatro dimensiones para observar" },
      {
        type: "table",
        headers: ["Dimensión", "Ejemplos de criterios observables", "Cómo se observa"],
        rows: [
          ["Técnica", "Control orientado, pase con ambas piernas, conducción con la cabeza arriba", "Ejercicios con oposición ligera y partido condicionado."],
          ["Táctica / comprensión", "Se ofrece para recibir, elige entre pasar o conducir, ocupa espacios", "Juegos reducidos y partido."],
          ["Física / coordinación", "Agilidad, equilibrio, cambios de dirección, recuperación entre esfuerzos", "Circuitos lúdicos y observación en sesión."],
          ["Psicosocial", "Actitud, respeto a compañeros, manejo de la frustración, asistencia", "Observación diaria y registro de asistencia."],
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "Ajusta los criterios a la edad: en las categorías menores pesa más la actitud y el disfrute; en las mayores, la comprensión táctica y la constancia.",
      },
      { type: "h2", content: "Una escala simple y justa" },
      {
        type: "p",
        content:
          "Evita notas numéricas para los más pequeños. Una escala de cuatro niveles suele ser clara y menos punitiva.",
      },
      {
        type: "ol",
        items: [
          "Aún no lo hace: necesita acompañamiento.",
          "En proceso: lo hace con ayuda o en pocas ocasiones.",
          "Lo logra: lo hace con frecuencia en situaciones de entrenamiento.",
          "Lo domina: lo hace con seguridad también en partido.",
        ],
      },
      { type: "h2", content: "Cuándo evaluar" },
      {
        type: "ul",
        items: [
          "Una vez al inicio de la temporada para tener una línea base.",
          "Un corte a mitad de la temporada.",
          "Un cierre al final, con conversación individual con las familias.",
        ],
      },
      {
        type: "p",
        content:
          "Entre cortes, el entrenador toma notas breves. Lo ideal es que la evaluación no sea un examen especial sino una síntesis de lo observado a lo largo de varias semanas.",
      },
      { type: "h2", content: "Cómo comunicar a las familias" },
      { type: "h3", content: "Estructura de una conversación de 10 minutos" },
      {
        type: "ol",
        items: [
          "Empieza por algo que el niño hace bien y es específico: «ahora levanta la cabeza antes de pasar».",
          "Comparte uno o dos aspectos a mejorar, no una lista larga.",
          "Propón un plan sencillo: qué trabajarán en la escuela y qué pueden reforzar en casa jugando.",
          "Pregunta cómo lo ve la familia y cómo lo vive el niño.",
          "Cierra con una fecha de seguimiento.",
        ],
      },
      { type: "h3", content: "Frases que ayudan y frases que conviene evitar" },
      {
        type: "ul",
        items: [
          "Ayudan: «está en proceso de…», «esta temporada estamos trabajando…», «lo que más ha mejorado es…».",
          "Conviene evitar: «es el mejor / el peor del grupo», «no tiene condiciones», «con él no hay nada que hacer».",
        ],
      },
      { type: "h2", content: "Cuando la familia pide más minutos o una posición" },
      {
        type: "p",
        content:
          "Es una conversación frecuente. Responde con criterios que el cuerpo técnico pueda explicar: asistencia, comportamiento en el grupo, evolución en los objetivos de la temporada. Recuerda que en formación el reparto de minutos suele privilegiar la participación y el aprendizaje, y que hay que cuidar la privacidad: no hables de otros niños.",
      },
      { type: "h2", content: "Informes breves, no tratados" },
      {
        type: "p",
        content:
          "Un informe de una página con las cuatro dimensiones, una fortaleza, un aspecto a mejorar y un objetivo para el siguiente periodo es suficiente. Escríbelo en lenguaje claro, sin jerga, y entrégalo en la conversación o por un canal acordado con la familia. Trata los datos de los menores con cuidado y compártelos únicamente con sus acudientes.",
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "Un registro continuo de asistencia y notas del entrenador hace que el informe se escriba en cinco minutos y no al final de la temporada con la memoria justa.",
      },
      { type: "h2", content: "Mantener el canal de comunicación ordenado" },
      {
        type: "ul",
        items: [
          "Define un canal oficial con horarios de respuesta razonables.",
          "Evita discutir resultados en el grupo general de padres.",
          "Para temas de cobros y avisos logísticos, usa mensajes claros y recordatorios automáticos en lugar de persecuciones manuales.",
          "Documenta los acuerdos importantes con la familia.",
        ],
      },
      {
        type: "cta",
        title: "Evaluaciones, asistencia y avisos a familias en un solo lugar",
        description:
          "SportMaps permite registrar evaluaciones por jugador, llevar asistencia y enviar recordatorios de cobro por WhatsApp, para que te dediques a entrenar.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "informe-mensual-del-deportista-para-padres",
      "como-acompanar-a-tu-hijo-deportista-sin-presionarlo",
      "preparacion-fisica-futbol-formativo-por-edades",
    ],
    about: ["evaluación de jugadores de fútbol", "comunicación con familias", "fútbol formativo"],
    faqs: [
      {
        question: "¿Cada cuánto se debe evaluar a los jugadores de una escuela de fútbol?",
        answer:
          "Muchas escuelas hacen una línea base al inicio, un corte a mitad de temporada y un cierre al final, apoyados en notas breves del entrenador durante el año.",
      },
      {
        question: "¿Es buena idea publicar rankings de jugadores?",
        answer:
          "En formación no se recomienda: genera comparaciones y presión. Es preferible mostrar la evolución individual de cada niño y compartirla únicamente con su familia.",
      },
    ],
  },
];
