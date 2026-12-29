import type { BlogPost } from "../blog-posts";

const EQUIPO = {
  author: "Equipo SportMaps",
  authorRole: "Producto",
};

const CTA = {
  type: "cta" as const,
  title: "Planifica, cobra y controla tu escuela en un solo lugar",
  description: "Planifica microciclos y mesociclos, registra la carga de cada sesión, controla la asistencia y cobra a las familias. Gratis hasta 20 alumnos, sin tarjeta.",
  href: "/escuelas",
  label: "Conoce SportMaps para escuelas",
};

export const herramientasDeportePosts: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────────────
  // 1RM
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "calculadora-1rm-como-estimar-tu-repeticion-maxima-sin-arriesgarte",
    title: "Calculadora de 1RM: cómo estimar tu repetición máxima sin arriesgarte (fórmulas de Epley y Brzycki)",
    excerpt:
      "Para dosificar la fuerza no hace falta levantar tu máximo real. Con el peso y las repeticiones que ya haces, estimas tu 1RM y las cargas de trabajo. Calculadora gratis.",
    category: "Guías",
    readTime: "6 min",
    date: "29 Dic 2026",
    isoDate: "2026-12-29",
    ...EQUIPO,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "El 1RM, o repetición máxima, es el peso más alto que una persona puede levantar una sola vez con buena técnica. Es la referencia que usan muchos entrenadores para dosificar la fuerza: se trabaja a un porcentaje de ese máximo. El problema es que probar el máximo real exige calentar bien, tener a alguien que asista y asumir un riesgo de lesión que no siempre vale la pena. Por eso existen las fórmulas que lo estiman a partir de una serie submáxima.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Haz una serie de entre 2 y 10 repeticiones con buena técnica, anota el peso y las repeticiones, y usa la calculadora. Obtienes tu 1RM estimada y una tabla de cargas del 50 al 95 %. Con menos de 10 repeticiones la estimación es más fiable.",
      },
      { type: "calculator", kind: "calculadora-1rm" },
      { type: "h2", content: "Las dos fórmulas más usadas" },
      {
        type: "table",
        headers: ["Fórmula", "Cómo se calcula", "Ejemplo: 60 kg × 5 repeticiones"],
        rows: [
          ["Epley", "Peso × (1 + repeticiones ÷ 30)", "70 kg"],
          ["Brzycki", "Peso × 36 ÷ (37 − repeticiones)", "67,5 kg"],
        ],
      },
      {
        type: "p",
        content:
          "Las dos dan resultados parecidos entre 2 y 10 repeticiones y se separan cuando las repeticiones suben. La calculadora muestra las dos y su promedio. Ninguna es exacta: dependen del ejercicio, de la persona y del día.",
      },
      { type: "h2", content: "Cómo usar tu 1RM para dosificar la carga" },
      {
        type: "ul",
        items: [
          "Del 50 al 60 %: técnica, calentamiento y series largas de aprendizaje.",
          "Del 70 al 80 %: trabajo de fuerza con repeticiones moderadas.",
          "Del 85 al 95 %: cargas altas con pocas repeticiones, solo con deportistas experimentados.",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "En niños y adolescentes el objetivo es aprender el movimiento, no buscar el máximo. Se trabaja con cargas bajas y técnica supervisada, y el entrenador decide la progresión según la edad y la madurez de cada grupo.",
      },
      { type: "h2", content: "Errores comunes al estimar el 1RM" },
      {
        type: "ul",
        items: [
          "Usar series de más de 10 repeticiones: el error de la fórmula crece.",
          "Contar repeticiones con técnica rota: el número real de repeticiones válidas es menor.",
          "Comparar ejercicios distintos: el 1RM de sentadilla no sirve para el press de banca.",
          "Tomar el resultado como verdad absoluta: es una guía para empezar y se ajusta con cómo responde el deportista.",
        ],
      },
      CTA,
    ],
    related: ["planificacion-entrenamiento-mesociclos-escuela", "bateria-de-pruebas-tecnicas-y-fisicas-escuela-voleibol"],
    about: ["1RM", "fuerza", "entrenamiento con cargas"],
    mentions: ["Epley", "Brzycki"],
    faqs: [
      {
        question: "¿Qué es el 1RM?",
        answer: "Es el peso máximo que puedes levantar una sola vez con buena técnica. Se usa como referencia para calcular las cargas de entrenamiento como un porcentaje.",
      },
      {
        question: "¿Cómo se calcula el 1RM sin levantar el máximo?",
        answer: "Con una fórmula a partir de una serie submáxima. En Epley es peso × (1 + repeticiones ÷ 30); en Brzycki es peso × 36 ÷ (37 − repeticiones).",
      },
      {
        question: "¿Es confiable la estimación?",
        answer: "Es una guía. Funciona mejor entre 2 y 10 repeticiones y varía según el ejercicio y la persona.",
      },
      {
        question: "¿Los niños deben calcular su 1RM?",
        answer: "En menores el foco es la técnica con cargas bajas. Buscar el máximo no es el objetivo y cualquier progresión la define el entrenador.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Ritmos de carrera
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "ritmo-de-carrera-por-kilometro-como-calcularlo-y-predecir-tu-tiempo",
    title: "Ritmo de carrera por kilómetro: cómo calcularlo y predecir tu tiempo en 5 km, 10 km, media maratón y maratón",
    excerpt:
      "Calcula tu ritmo por kilómetro y tu velocidad, y estima tu tiempo en otras distancias con la fórmula de Riegel. Calculadora gratis para corredores y entrenadores.",
    category: "Guías",
    readTime: "6 min",
    date: "29 Dic 2026",
    isoDate: "2026-12-29",
    ...EQUIPO,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "El ritmo es el tiempo que tardas en recorrer un kilómetro. Es la medida que más usan los corredores para planear una carrera y los entrenadores para dosificar las series. Se calcula dividiendo el tiempo total entre los kilómetros: un 10 km en 55 minutos da 5 minutos y 30 segundos por kilómetro. Con la fórmula de Riegel también puedes estimar cuánto tardarías en otra distancia.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Escribe tu mejor marca reciente, en una carrera o en una prueba hecha en serio. La calculadora te da el ritmo por kilómetro, la velocidad en km/h y el tiempo estimado en 5 km, 10 km, media maratón y maratón.",
      },
      { type: "calculator", kind: "ritmos-de-carrera" },
      { type: "h2", content: "De ritmo a velocidad y al revés" },
      {
        type: "table",
        headers: ["Ritmo por km", "Velocidad", "10 km en"],
        rows: [
          ["7:00", "8,6 km/h", "1:10:00"],
          ["6:00", "10,0 km/h", "1:00:00"],
          ["5:30", "10,9 km/h", "55:00"],
          ["5:00", "12,0 km/h", "50:00"],
          ["4:30", "13,3 km/h", "45:00"],
        ],
      },
      { type: "h2", content: "La fórmula de Riegel" },
      {
        type: "p",
        content:
          "El ingeniero Peter Riegel publicó en 1981 una fórmula para predecir el tiempo en otra distancia: T2 = T1 × (D2 ÷ D1) elevado a 1,06. El exponente mayor que 1 refleja que el ritmo se hace más lento a medida que la distancia crece. Es una referencia muy extendida entre corredores de fondo.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "La predicción supone que entrenaste para la distancia más larga. Si corres un 10 km sin una base de kilómetros semanales, tu maratón real será más lento que el estimado. Úsala como techo de lo posible, no como promesa.",
      },
      { type: "h2", content: "Cómo usar el ritmo para entrenar" },
      {
        type: "ul",
        items: [
          "Rodajes suaves: más lentos que tu ritmo de carrera, en un esfuerzo en el que puedas conversar.",
          "Series: repeticiones cortas a un ritmo igual o más rápido que el de tu 5 km, con pausas.",
          "Tiempos de ritmo sostenido: bloques largos cerca del ritmo de tu 10 km o de media maratón.",
          "Escuelas y semilleros: en niños se mide el progreso contra su propia marca, no contra los demás.",
        ],
      },
      { type: "h2", content: "Cómo tomar una buena marca de referencia" },
      {
        type: "p",
        content:
          "Corre la distancia descansado, con calentamiento, en una pista o ruta plana y con buen clima. Si la marca viene de una carrera con subidas o con calor fuerte, la predicción saldrá más lenta de lo que eres capaz de correr. Repite la prueba cada seis a ocho semanas para ver tu progreso.",
      },
      CTA,
    ],
    related: ["planificacion-entrenamiento-mesociclos-escuela", "calendario-temporada-escuela-deportiva-colombia"],
    about: ["ritmo de carrera", "atletismo", "predicción de tiempos"],
    mentions: ["Riegel"],
    faqs: [
      {
        question: "¿Cómo calculo mi ritmo por kilómetro?",
        answer: "Divide el tiempo total entre los kilómetros. Un 10 km en 55 minutos son 3.300 segundos entre 10, es decir 5:30 por kilómetro.",
      },
      {
        question: "¿Qué es la fórmula de Riegel?",
        answer: "Es una fórmula publicada en 1981 que estima el tiempo en otra distancia: T2 = T1 × (D2 ÷ D1) elevado a 1,06.",
      },
      {
        question: "¿Cuántos minutos por kilómetro es una buena marca en 10 km?",
        answer: "Depende de la edad, el sexo y la experiencia. Lo útil es compararte con tu marca anterior: bajar unos segundos por kilómetro es progreso real.",
      },
      {
        question: "¿Sirve para niños y jóvenes?",
        answer: "Para medir su progreso personal sí. No se debe presionar a los niños con distancias largas, y el entrenador define la progresión.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // CSS natación
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "velocidad-critica-css-natacion-como-calcularla-y-armar-series",
    title: "Velocidad crítica de nado (CSS): cómo calcularla con tus tiempos de 200 y 400 m y armar tus series",
    excerpt:
      "La CSS es el ritmo de referencia para dosificar la natación. Se calcula con dos pruebas simples y sirve para fijar el tiempo de cada repetición. Calculadora gratis.",
    category: "Guías",
    readTime: "7 min",
    date: "29 Dic 2026",
    isoDate: "2026-12-29",
    ...EQUIPO,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "En natación no hay pulsómetro que valga dentro del agua, y el reloj de pared de la piscina sí. La velocidad crítica de nado, conocida como CSS por sus siglas en inglés, convierte dos pruebas sencillas en un ritmo de referencia por cada 100 metros. Con ese ritmo, el entrenador puede decirle a cada nadador en cuánto tiene que hacer cada repetición, sin adivinar.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Haz un 200 m y un 400 m a tope, descansado y en la misma piscina. La CSS por metro es (tiempo del 400 − tiempo del 200) ÷ 200. Multiplícala por 100 y tienes tu ritmo crítico por cada 100 m.",
      },
      { type: "calculator", kind: "series-natacion-css" },
      { type: "h2", content: "Cómo hacer las dos pruebas" },
      {
        type: "ol",
        items: [
          "Calienta bien: unos 600 a 800 metros con técnica y algunas aceleraciones.",
          "Nada el 200 m al máximo ritmo que puedas sostener hasta el final.",
          "Descansa al menos 10 minutos con nado muy suave.",
          "Nada el 400 m con el mismo criterio: lo mejor que puedas, sin arrancar demasiado fuerte.",
          "Anota los dos tiempos y úsalos en la calculadora.",
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "Haz las dos pruebas en la misma piscina y con el mismo tipo de salida. Un cambio de largo de 25 a 50 metros o una salida desde el borde en vez de dentro del agua cambia los tiempos y no son comparables.",
      },
      { type: "h2", content: "Qué hacer con la CSS" },
      {
        type: "table",
        headers: ["Zona", "Ritmo por 100 m", "Para qué sirve"],
        rows: [
          ["Recuperación y técnica", "CSS + 10 s", "Calentar, soltar y corregir técnica"],
          ["Resistencia aeróbica", "CSS + 5 s", "Series largas con poco descanso"],
          ["Umbral", "CSS", "Series de referencia para subir el nivel aeróbico"],
          ["Por encima del umbral", "CSS − 3 s", "Series cortas con más descanso"],
        ],
      },
      {
        type: "p",
        content:
          "Los desfases de la tabla son una guía de uso común y no una regla de la fisiología: cada nadador, cada edad y cada etapa de la temporada pide ajustes. La calculadora también te da series de ejemplo con el tiempo de cada repetición para que el entrenamiento salga ordenado desde el primer día.",
      },
      { type: "h2", content: "Cuándo repetir la prueba" },
      {
        type: "p",
        content:
          "Una vez al inicio de la temporada y otra cada seis a ocho semanas es suficiente para actualizar los ritmos. Si el nadador mejora, los tiempos objetivo de las series tienen que bajar con él. En categorías infantiles la prueba se usa con cuidado y sin presión por la marca: lo importante es la técnica.",
      },
      CTA,
    ],
    related: ["como-montar-una-academia-de-natacion-en-colombia", "planificacion-entrenamiento-mesociclos-escuela"],
    about: ["velocidad crítica de nado", "natación", "series de entrenamiento"],
    mentions: ["CSS"],
    faqs: [
      {
        question: "¿Qué es la CSS en natación?",
        answer: "Es la velocidad crítica de nado, un ritmo de referencia calculado con los tiempos de 200 y 400 metros que se usa para dosificar las series.",
      },
      {
        question: "¿Cómo se calcula la CSS?",
        answer: "(Tiempo del 400 − tiempo del 200) ÷ 200 da los segundos por metro. Multiplicado por 100 es el ritmo por cada 100 metros.",
      },
      {
        question: "¿Cada cuánto se repite la prueba?",
        answer: "Al inicio de la temporada y cada seis a ocho semanas, siempre en la misma piscina y con las mismas condiciones.",
      },
      {
        question: "¿Sirve para nadadores principiantes?",
        answer: "Sí, si pueden nadar 400 metros seguidos con técnica. Para quienes empiezan, primero se trabaja la técnica y la resistencia básica.",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Tapering
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "tapering-puesta-a-punto-antes-de-competir-cuanto-bajar-la-carga",
    title: "Tapering o puesta a punto antes de competir: cuántos días y cuánto bajar la carga (con planificador gratis)",
    excerpt:
      "Llegar fresco a la competencia se planifica. Cuántos días reducir, cuánto bajar el volumen y qué mantener, con un planificador día por día.",
    category: "Guías",
    readTime: "7 min",
    date: "29 Dic 2026",
    isoDate: "2026-12-29",
    ...EQUIPO,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "El tapering, o puesta a punto, es la reducción planificada de la carga de entrenamiento en los días previos a la competencia principal. La idea es que el cuerpo termine de recuperarse del trabajo acumulado y el deportista llegue descansado, sin perder la forma que construyó. No es dejar de entrenar: se baja el volumen y se mantiene la intensidad.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Las revisiones sobre el tema reportan que lo más efectivo suele ser bajar el volumen entre 40 y 60 % durante unos 8 a 14 días, manteniendo la intensidad y la frecuencia de los entrenamientos. Cada deporte y cada edad piden ajustes.",
      },
      { type: "calculator", kind: "planificador-tapering" },
      { type: "h2", content: "Qué se reduce y qué se mantiene" },
      {
        type: "table",
        headers: ["Variable", "Qué hacer", "Por qué"],
        rows: [
          ["Volumen", "Reducirlo de forma progresiva", "Permite recuperar sin perder la forma"],
          ["Intensidad", "Mantenerla", "Evita perder las adaptaciones logradas"],
          ["Frecuencia", "Mantenerla o bajarla muy poco", "Conserva la rutina y la sensación del gesto"],
        ],
      },
      {
        type: "p",
        content:
          "Un meta-análisis de Bosquet y colaboradores, publicado en 2007, encontró que la mejor respuesta se daba con una reducción de volumen de entre 41 y 60 % durante dos semanas, sin tocar la intensidad ni la frecuencia. Es un punto de partida: en deportes de potencia el período suele ser más corto que en los de resistencia.",
      },
      { type: "h2", content: "Cómo se ve un tapering de diez días" },
      {
        type: "ol",
        items: [
          "Días 1 a 3: bajas poco, entre 5 y 15 %, y mantienes las sesiones de calidad.",
          "Días 4 a 7: la reducción sube a entre 20 y 35 %; las series son cortas, rápidas y con buena recuperación.",
          "Días 8 a 10: la reducción llega a cerca de 40 a 50 %, con técnica, activación y ritmo de competencia.",
          "Último día antes de competir: solo activación corta, sueño, comida habitual y nada nuevo.",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "No pruebes nada nuevo la semana de la competencia: ni zapatillas, ni suplementos, ni ejercicios. Y en menores de edad, la puesta a punto se mantiene simple y se centra en llegar tranquilos y con ganas de competir.",
      },
      { type: "h2", content: "Errores comunes" },
      {
        type: "ul",
        items: [
          "Bajar la intensidad junto con el volumen: el deportista llega “plano”.",
          "Dejar de entrenar por completo varios días: se pierde la sensación del gesto.",
          "Empezar el tapering demasiado temprano o demasiado largo en deportes de potencia.",
          "No avisar a las familias: algunos padres creen que se está entrenando poco y presionan al niño.",
        ],
      },
      { type: "h2", content: "Cómo comunicarlo a las familias" },
      {
        type: "p",
        content:
          "Explica el plan antes de la semana de competencia: por qué se baja la carga, qué se mantiene y qué se espera de cada deportista. Un mensaje corto por el grupo de familias evita dudas y quejas, y deja claro que no es descanso sino parte del entrenamiento.",
      },
      CTA,
    ],
    related: ["calendario-temporada-escuela-deportiva-colombia", "planificacion-entrenamiento-mesociclos-escuela"],
    about: ["tapering", "puesta a punto", "planificación de la competencia"],
    mentions: ["Bosquet"],
    faqs: [
      {
        question: "¿Qué es el tapering?",
        answer: "Es la reducción planificada del volumen de entrenamiento en los días previos a la competencia principal, para llegar descansado sin perder la forma.",
      },
      {
        question: "¿Cuántos días dura?",
        answer: "Lo habitual son entre 7 y 14 días. Suele ser más largo en deportes de resistencia y más corto en los de potencia.",
      },
      {
        question: "¿Cuánto se baja el volumen?",
        answer: "Las revisiones reportan reducciones de entre 40 y 60 %, de forma progresiva, manteniendo la intensidad y la frecuencia.",
      },
      {
        question: "¿Sirve para deportes de equipo?",
        answer: "Sí, con ajustes. En torneos con partidos seguidos se prioriza la recuperación entre juegos y se mantiene un volumen bajo de calidad.",
      },
    ],
  },
];
