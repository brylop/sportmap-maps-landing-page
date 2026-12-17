import type { BlogPost } from "../blog-posts";

const AUTHOR = {
  author: "Brayan López",
  authorRole: "CEO de SportMaps",
  authorUrl: "https://www.linkedin.com/in/brayanlopezro/",
};

export const rendimientoDeportivoPosts: BlogPost[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. Periodización simple
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "periodizacion-simple-academia-deportiva-temporada",
    title: "Periodización simple para academias: planea tu temporada",
    excerpt:
      "Cómo dividir el año en bloques claros, sin tecnicismos: base, desarrollo, competencia y descanso, con ejemplos para academias formativas.",
    category: "Guías",
    readTime: "7 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...AUTHOR,
    heroGradient: "from-sport-primary to-sport-accent",
    related: [
      "carga-recuperacion-sueno-hidratacion-deportistas-jovenes",
      "como-medir-progreso-fisico-pruebas-sencillas-academia",
    ],
    about: ["periodización deportiva", "planificación de temporada", "academias deportivas formativas"],
    faqs: [
      {
        question: "¿Qué es la periodización en una academia deportiva?",
        answer:
          "Es organizar el año en bloques con objetivos distintos (base, desarrollo, competencia y descanso) para que la carga de entrenamiento no sea siempre igual y los deportistas lleguen mejor preparados a los momentos importantes.",
      },
      {
        question: "¿Una academia formativa necesita periodizar?",
        answer:
          "Sí, en versión simple. No hace falta un plan sofisticado: basta con alternar semanas de más exigencia con semanas más suaves y definir qué se prioriza en cada etapa del año.",
      },
    ],
    body: [
      {
        type: "p",
        content:
          "Periodizar suena a ciencia del deporte de alto rendimiento, pero en una academia formativa significa algo muy sencillo: decidir con anticipación qué vas a trabajar en cada etapa del año y en qué orden. Sin ese orden, las clases se vuelven repetitivas, la carga sube o baja por azar y los deportistas llegan al torneo cansados o poco preparados.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Divide el año en cuatro bloques (base, desarrollo, competencia y descanso), define un objetivo principal por bloque y alterna semanas más exigentes con semanas de menor carga. Lo demás son detalles que se ajustan con la observación.",
      },
      { type: "h2", content: "Por qué planear la temporada ayuda" },
      {
        type: "p",
        content:
          "Cuando el entrenador improvisa cada semana, suele pasar una de dos cosas: se repite lo que sale cómodo, o se aprieta demasiado cerca de la competencia. Una planeación básica te da tres ventajas: los objetivos se vuelven visibles para el equipo técnico, las familias entienden por qué hay semanas livianas y es más fácil ajustar cuando algo no sale como esperabas.",
      },
      { type: "h2", content: "Los cuatro bloques de una temporada simple" },
      { type: "h3", content: "1. Bloque de base" },
      {
        type: "p",
        content:
          "Es el arranque. Se trabaja la condición general, la técnica fundamental y los hábitos de clase (puntualidad, asistencia, rutina de calentamiento). La intensidad es moderada y el foco está en aprender bien los movimientos, no en exigir al límite.",
      },
      { type: "h3", content: "2. Bloque de desarrollo" },
      {
        type: "p",
        content:
          "Aquí se sube poco a poco la dificultad: más variedad de ejercicios, situaciones de juego más complejas y mayor volumen de práctica. Es la etapa donde se construyen las capacidades que luego se usarán en competencia.",
      },
      { type: "h3", content: "3. Bloque de competencia" },
      {
        type: "p",
        content:
          "Se prioriza aplicar lo aprendido: partidos, amistosos, torneos internos o externos. El entrenamiento se vuelve más específico y se cuida más el descanso entre sesiones para llegar frescos a los eventos.",
      },
      { type: "h3", content: "4. Bloque de descanso activo" },
      {
        type: "p",
        content:
          "Después de una etapa exigente conviene bajar el ritmo: menos carga, más juego libre y variedad de actividades. No es perder tiempo; es parte del plan y ayuda a que los deportistas lleguen con ganas al siguiente ciclo.",
      },
      {
        type: "table",
        headers: ["Bloque", "Objetivo principal", "Sensación de la carga"],
        rows: [
          ["Base", "Técnica fundamental y hábitos", "Moderada, enfocada en aprender"],
          ["Desarrollo", "Más variedad y complejidad", "Creciente de forma gradual"],
          ["Competencia", "Aplicar lo aprendido", "Específica, cuidando el descanso"],
          ["Descanso activo", "Recuperar y mantener el gusto", "Baja y variada"],
        ],
      },
      { type: "h2", content: "Cómo armarlo en una hoja" },
      {
        type: "ol",
        items: [
          "Marca en un calendario las fechas que no se mueven: torneos, festivales, vacaciones escolares y semanas de exámenes de los colegios.",
          "Ubica el bloque de competencia alrededor de esas fechas y trabaja hacia atrás para definir desarrollo y base.",
          "Asigna un objetivo principal por bloque, en una sola frase que todo el equipo técnico pueda repetir.",
          "Dentro de cada bloque, programa semanas de menor carga de forma periódica, por ejemplo después de varias semanas seguidas de exigencia.",
          "Deja espacio para imprevistos: lluvias, cambios de cancha, ausencias. Un plan que no tolera cambios se rompe en la segunda semana.",
        ],
      },
      { type: "h2", content: "Ajustes según la edad" },
      {
        type: "p",
        content:
          "Con niños pequeños, la periodización se parece más a una variación de juegos y habilidades que a un plan de carga. Prioriza la diversión, la variedad de movimientos y el aprendizaje técnico. Con adolescentes puedes ir introduciendo más estructura, siempre con un enfoque de formación y sin cargas máximas ni especialización temprana forzada.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "En categorías infantiles evita planes que exijan al deportista rendir al máximo todo el año. La formación integral importa más que ganar un torneo puntual. Ante dudas sobre la carga de un niño o niña, consulta a un profesional de la salud o de la educación física.",
      },
      { type: "h2", content: "Errores frecuentes" },
      {
        type: "ul",
        items: [
          "Planear solo hasta el próximo torneo y olvidar el resto del año.",
          "No contar con el calendario escolar y programar cargas altas en semanas de exámenes.",
          "Subir la exigencia cada semana sin ningún respiro.",
          "Tener un plan perfecto en la cabeza del entrenador que nadie más conoce.",
          "No revisar el plan a mitad de temporada con lo que se observó en la práctica.",
        ],
      },
      { type: "h2", content: "Revisa y ajusta" },
      {
        type: "p",
        content:
          "El plan es una hipótesis. Al final de cada bloque reúne al equipo técnico y pregunta: ¿se cumplió el objetivo?, ¿cómo estuvo la asistencia?, ¿hubo molestias o cansancio acumulado?, ¿qué cambiamos para el siguiente bloque? Registrar esas respuestas, aunque sea en pocas líneas, hace que la planeación del año siguiente sea mucho más fácil.",
      },
      {
        type: "cta",
        title: "Lleva tu planeación y seguimiento en un solo lugar",
        description:
          "Con SportMaps puedes registrar asistencia, evaluaciones y la ficha técnica de cada deportista para revisar cada bloque con datos y no solo con recuerdos.",
        href: "/escuelas",
        label: "Conocer SportMaps para escuelas",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Carga, recuperación, sueño, hidratación, calor y altura
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "carga-recuperacion-sueno-hidratacion-deportistas-jovenes",
    title: "Carga y recuperación: sueño, hidratación, calor y altura",
    excerpt:
      "Guía educativa para entrenadores y familias: cómo equilibrar esfuerzo y descanso, y qué tener presente al entrenar con calor o en altura.",
    category: "Guías",
    readTime: "8 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...AUTHOR,
    heroGradient: "from-sport-primary to-sport-accent",
    related: [
      "periodizacion-simple-academia-deportiva-temporada",
      "calentamiento-prevencion-lesiones-guia-educativa-academias",
    ],
    about: ["carga de entrenamiento", "recuperación deportiva", "sueño e hidratación en deportistas jóvenes"],
    faqs: [
      {
        question: "¿Cómo sé si un deportista joven está entrenando demasiado?",
        answer:
          "Señales frecuentes son cansancio que no se va, bajón de ánimo, dolores que se repiten o un rendimiento que cae sin explicación. Si aparecen, conviene reducir carga y consultar con un profesional de la salud.",
      },
      {
        question: "¿Hay que cambiar el entrenamiento cuando hace mucho calor?",
        answer:
          "En general sí: más pausas, acceso fácil a agua, ropa adecuada y menor intensidad en las horas más calurosas. Ante cualquier síntoma preocupante, se detiene la actividad y se busca ayuda.",
      },
    ],
    body: [
      {
        type: "p",
        content:
          "Un deportista no mejora durante el entrenamiento, sino después, cuando el cuerpo se adapta al esfuerzo. Por eso la recuperación no es un lujo: es la mitad del trabajo. En este artículo repasamos, a nivel general y educativo, cómo equilibrar carga y descanso, qué papel juegan el sueño y la hidratación y qué conviene tener en cuenta cuando se entrena con calor o en altura.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Este contenido es informativo y no reemplaza la valoración de un médico, un fisioterapeuta o un nutricionista. Si un deportista tiene síntomas, antecedentes de salud o dudas sobre su alimentación o suplementación, la decisión debe pasar por un profesional de la salud.",
      },
      { type: "h2", content: "Qué es la carga de entrenamiento" },
      {
        type: "p",
        content:
          "La carga es el esfuerzo total que recibe el deportista. Depende de cuánto dura la sesión, qué tan intensa es, cuántas veces por semana se entrena y también de lo que pasa fuera de la cancha: exámenes, viajes, tensiones en casa. Dos niños con el mismo horario pueden recibir una carga muy distinta según cómo duermen o cómo vienen del colegio.",
      },
      { type: "h2", content: "Señales de que la carga está pasando de la raya" },
      {
        type: "ul",
        items: [
          "Cansancio que persiste de un día para otro y no mejora con el descanso.",
          "Cambios de ánimo: irritabilidad, desgano o pérdida de interés por entrenar.",
          "Molestias o dolores que se repiten en la misma zona.",
          "Caída del rendimiento o de la coordinación sin una causa clara.",
          "Dificultad para dormir o sueño poco reparador.",
        ],
      },
      {
        type: "p",
        content:
          "Una sola señal no confirma nada, pero varias juntas son motivo para bajar la carga, conversar con el deportista y su familia y, si hace falta, consultar a un profesional.",
      },
      { type: "h2", content: "Recuperación: lo básico que sí funciona" },
      { type: "h3", content: "Alternar días exigentes y días suaves" },
      {
        type: "p",
        content:
          "Evita encadenar sesiones muy intensas sin pausa. Una semana bien armada mezcla días de mayor esfuerzo con otros de técnica, movilidad o juego libre.",
      },
      { type: "h3", content: "Sueño suficiente y regular" },
      {
        type: "p",
        content:
          "Dormir bien es una de las herramientas de recuperación más importantes. En general, niños y adolescentes necesitan más horas de sueño que los adultos, y los horarios regulares ayudan. Las necesidades exactas varían según la edad y la persona, así que ante dudas es mejor preguntar al pediatra o médico deportivo. Como academia, puedes ayudar evitando entrenamientos que terminen muy tarde en días de colegio y recordando a las familias que el descanso también es parte del entrenamiento.",
      },
      { type: "h3", content: "Hidratación como hábito" },
      {
        type: "p",
        content:
          "Lo más práctico es que el agua esté siempre al alcance: cada deportista con su botilla, pausas programadas en la sesión y el hábito de hidratarse antes, durante y después de entrenar, sin esperar a tener mucha sed. No hay una cifra única válida para todos; depende de la edad, el clima y la intensidad. Si hay dudas sobre bebidas deportivas, suplementos o alimentación, corresponde consultarlo con un profesional de la salud.",
      },
      { type: "h2", content: "Entrenar con calor" },
      {
        type: "p",
        content:
          "En climas cálidos y húmedos, el cuerpo tiene más dificultad para regular su temperatura. Algunas prácticas generales de prudencia:",
      },
      {
        type: "ul",
        items: [
          "Programar la parte más exigente en las horas menos calurosas del día.",
          "Hacer pausas más frecuentes, con sombra y agua disponible.",
          "Usar ropa ligera y, al aire libre, protección solar.",
          "Bajar la intensidad los primeros días de una ola de calor o al llegar a una ciudad más cálida, dando tiempo para adaptarse.",
          "Detener la actividad ante mareo, dolor de cabeza fuerte, náuseas o confusión y buscar atención médica.",
        ],
      },
      { type: "h2", content: "Entrenar en altura" },
      {
        type: "p",
        content:
          "Cuando se viaja a una ciudad más alta que la habitual, es normal que el esfuerzo se sienta más pesado al principio. Lo prudente es no exigirse al máximo los primeros días, dar tiempo para adaptarse, mantener buena hidratación y escuchar cómo responde cada persona. En niños y adolescentes, el foco sigue siendo la formación: no es el momento de probar límites. Si alguien tiene condiciones de salud particulares, debe consultar antes con su médico.",
      },
      {
        type: "table",
        headers: ["Situación", "Qué conviene hacer, en general"],
        rows: [
          ["Semana de exámenes", "Bajar la carga y cuidar el sueño"],
          ["Clima muy caluroso", "Más pausas, agua a la mano, menor intensidad"],
          ["Viaje a una ciudad más alta", "Entrada gradual y sin buscar marcas"],
          ["Cansancio persistente", "Reducir carga y consultar a un profesional"],
        ],
      },
      { type: "h2", content: "Un registro simple ayuda a decidir" },
      {
        type: "p",
        content:
          "Anotar al final de cada sesión una valoración breve del esfuerzo percibido y cualquier molestia da al equipo técnico una pista temprana de cuándo ajustar. No necesita ser complicado: una escala sencilla y una línea de observaciones bastan para ver patrones a lo largo de las semanas.",
      },
      {
        type: "cta",
        title: "Haz seguimiento sin papeles sueltos",
        description:
          "Con SportMaps registras asistencia, observaciones y evaluaciones por deportista, y compartes reportes claros con las familias.",
        href: "/escuelas",
        label: "Conocer SportMaps para escuelas",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Calentamiento y prevención de lesiones
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "calentamiento-prevencion-lesiones-guia-educativa-academias",
    title: "Calentamiento y prevención de lesiones: guía para academias",
    excerpt:
      "Cómo armar un calentamiento de 10 a 15 minutos, qué hábitos reducen el riesgo de lesión y cuándo derivar a un profesional de la salud.",
    category: "Guías",
    readTime: "7 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...AUTHOR,
    heroGradient: "from-sport-primary to-sport-accent",
    related: [
      "carga-recuperacion-sueno-hidratacion-deportistas-jovenes",
      "periodizacion-simple-academia-deportiva-temporada",
    ],
    about: ["calentamiento deportivo", "prevención de lesiones", "seguridad en academias deportivas"],
    faqs: [
      {
        question: "¿Cuánto debe durar un calentamiento?",
        answer:
          "En general, entre 10 y 15 minutos suelen ser un punto de partida razonable, adaptado al deporte, la edad del grupo y el clima. Lo importante es que sea progresivo y relacionado con lo que se va a hacer en la sesión.",
      },
      {
        question: "¿El calentamiento elimina el riesgo de lesión?",
        answer:
          "No. Ayuda a preparar el cuerpo y forma parte de un conjunto de hábitos (carga adecuada, buena técnica, descanso, equipamiento seguro), pero ningún hábito elimina el riesgo por completo.",
      },
    ],
    body: [
      {
        type: "p",
        content:
          "Un buen calentamiento es de las inversiones más baratas que puede hacer una academia: no cuesta dinero, toma poco tiempo y prepara a los deportistas para lo que viene. Esta guía es educativa y general. No reemplaza la orientación de un médico o fisioterapeuta, a quienes debes acudir ante cualquier lesión o duda.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Calienta de forma progresiva (de lo suave a lo específico), enseña buena técnica desde el principio, ajusta la carga a la edad y la fase de la temporada y crea una cultura donde avisar de una molestia sea normal y no motivo de burla.",
      },
      { type: "h2", content: "Para qué sirve calentar" },
      {
        type: "p",
        content:
          "El calentamiento sube gradualmente la temperatura corporal y la frecuencia cardiaca, activa los movimientos que se usarán en la sesión y pone la cabeza en modo entrenamiento. También sirve como filtro: un deportista que llega con una molestia suele notarlo ahí, y el entrenador tiene la oportunidad de preguntar y adaptar.",
      },
      { type: "h2", content: "Estructura de un calentamiento de 10 a 15 minutos" },
      {
        type: "ol",
        items: [
          "Activación general (3 a 5 minutos): trote suave, juegos de desplazamiento o movimientos continuos que suban el pulso poco a poco.",
          "Movilidad dinámica (3 a 5 minutos): círculos de brazos, rotaciones de cadera, zancadas con giro, sentadillas sin peso. Movimientos controlados, sin rebotes bruscos.",
          "Activación específica (3 a 5 minutos): gestos propios del deporte a intensidad creciente, como pases, saltos cortos, cambios de dirección, remates suaves o brazadas.",
          "Aviso final: una pregunta rápida al grupo, ¿alguien siente alguna molestia hoy?",
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "Los tiempos son una referencia general. Ajústalos al deporte, a la edad del grupo y al clima: con calor el cuerpo se activa más rápido y con frío suele necesitar algo más de tiempo.",
      },
      { type: "h2", content: "Hábitos que ayudan a prevenir lesiones" },
      { type: "h3", content: "Técnica antes que intensidad" },
      {
        type: "p",
        content:
          "Un gesto mal aprendido repetido cientos de veces es una fuente de problemas. Corregir con paciencia y con ejemplos claros vale más que exigir velocidad o potencia antes de tiempo.",
      },
      { type: "h3", content: "Progresión gradual" },
      {
        type: "p",
        content:
          "Los aumentos bruscos de volumen o intensidad suelen ser un escenario frecuente de molestias. Después de vacaciones o de una pausa, vuelve de forma escalonada y no retomes donde lo dejaste.",
      },
      { type: "h3", content: "Fuerza y control corporal a nivel formativo" },
      {
        type: "p",
        content:
          "Ejercicios con el propio peso del cuerpo, equilibrio, saltos y aterrizajes controlados y trabajo de core ayudan a que los deportistas se muevan con más seguridad. En menores, el enfoque es de aprendizaje del movimiento: sin cargas máximas ni exigencias propias de adultos.",
      },
      { type: "h3", content: "Espacio, implementos y calzado" },
      {
        type: "ul",
        items: [
          "Revisa la superficie de juego antes de empezar: huecos, charcos, objetos sueltos.",
          "Verifica que porterías, arcos y estructuras estén bien ancladas.",
          "Pide calzado adecuado al deporte y en buen estado.",
          "Respeta las protecciones propias de cada disciplina cuando corresponda.",
        ],
      },
      { type: "h3", content: "Descanso y variedad" },
      {
        type: "p",
        content:
          "Repetir siempre los mismos movimientos sin pausa puede generar molestias por sobrecarga. Alternar actividades y respetar los días de descanso es parte de la prevención. Si quieres profundizar, revisa nuestro artículo sobre carga y recuperación.",
      },
      { type: "h2", content: "Qué hacer cuando alguien se molesta o se lesiona" },
      {
        type: "ul",
        items: [
          "Detén la actividad de esa persona y no la presiones para continuar.",
          "Ofrece ayuda y avisa a la familia.",
          "No improvises diagnósticos ni tratamientos: la valoración le corresponde a un profesional de la salud.",
          "Registra lo ocurrido: fecha, qué pasó y qué se hizo. Ese dato es útil para la familia y para el médico.",
          "Facilita un regreso gradual a la actividad cuando el profesional lo indique.",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Un golpe en la cabeza, dolor intenso, hinchazón marcada, imposibilidad de apoyar o cualquier síntoma que preocupe requiere atención médica. Ante la duda, no sigas entrenando y consulta.",
      },
      { type: "h2", content: "Una cultura que cuida" },
      {
        type: "p",
        content:
          "Ninguna rutina funciona si los deportistas ocultan lo que sienten por miedo a perder su puesto. Deja claro, con palabras y con el ejemplo, que avisar a tiempo es responsabilidad y no debilidad. Con las familias, comunica qué se hace para cuidar a los niños y qué se espera de ellas: puntualidad, hidratación, calzado correcto y aviso de cualquier novedad de salud.",
      },
      {
        type: "cta",
        title: "Un registro claro por deportista",
        description:
          "En SportMaps puedes mantener la ficha técnica de cada deportista con observaciones y novedades, y compartir reportes ordenados con las familias.",
        href: "/escuelas",
        label: "Conocer SportMaps para escuelas",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. Medir progreso con pruebas físicas sencillas
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "como-medir-progreso-fisico-pruebas-sencillas-academia",
    title: "Cómo medir el progreso con pruebas físicas sencillas",
    excerpt:
      "Pruebas fáciles de aplicar en cualquier cancha, cómo estandarizarlas y cómo comunicar los resultados a las familias sin comparaciones dañinas.",
    category: "Guías",
    readTime: "8 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...AUTHOR,
    heroGradient: "from-sport-primary to-sport-accent",
    related: [
      "periodizacion-simple-academia-deportiva-temporada",
      "psicologia-deportista-joven-motivacion-y-progreso",
    ],
    about: ["evaluación física deportiva", "seguimiento de progreso", "pruebas físicas en academias"],
    faqs: [
      {
        question: "¿Cada cuánto conviene repetir las pruebas físicas?",
        answer:
          "Una práctica habitual es evaluar al inicio, a mitad y al final de la temporada, en condiciones lo más parecidas posible, para comparar a cada deportista consigo mismo.",
      },
      {
        question: "¿Se deben comparar los resultados entre niños?",
        answer:
          "Es mejor comparar a cada niño con su propio punto de partida. Los niños crecen a ritmos distintos y comparar entre ellos puede desmotivar sin aportar información útil.",
      },
    ],
    body: [
      {
        type: "p",
        content:
          "Decir que un deportista mejoró es una sensación; mostrarlo es otra cosa. Las pruebas físicas sencillas permiten convertir la intuición del entrenador en datos que cualquier familia entiende. Y no necesitas laboratorio: con cinta métrica, cronómetro y conos puedes montar una batería de evaluación útil en una mañana.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Elige pocas pruebas, aplícalas siempre igual, repítelas en momentos fijos del año y compara a cada deportista contra sí mismo, no contra sus compañeros.",
      },
      { type: "h2", content: "Qué sí y qué no buscan estas pruebas" },
      {
        type: "p",
        content:
          "Su propósito es ver la evolución individual y orientar el entrenamiento: dónde hay fortalezas, qué aspecto merece más trabajo. No sirven para ranquear niños, decidir quién merece jugar ni etiquetar el talento. En edades formativas, un resultado bajo en una prueba no predice nada sobre el futuro deportivo de un niño.",
      },
      { type: "h2", content: "Una batería básica de pruebas" },
      {
        type: "table",
        headers: ["Capacidad", "Prueba sencilla", "Material"],
        rows: [
          ["Velocidad", "Carrera corta en distancia fija, cronometrada", "Conos, cronómetro, cinta métrica"],
          ["Agilidad", "Recorrido con cambios de dirección entre conos", "Conos, cronómetro"],
          ["Salto", "Salto horizontal a pies juntos, medido en distancia", "Cinta métrica"],
          ["Resistencia", "Carrera continua por tiempo y registro de distancia o vueltas", "Conos, cronómetro"],
          ["Fuerza del tronco", "Plancha o abdominales en tiempo fijo, con buena técnica", "Cronómetro, colchoneta"],
          ["Flexibilidad", "Alcance sentado hacia los pies", "Cinta métrica"],
          ["Equilibrio", "Mantenerse en un pie, tiempo registrado", "Cronómetro"],
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "No necesitas todas. Escoge tres o cuatro que tengan sentido para tu deporte y tu grupo de edad. Menos pruebas, bien hechas, valen más que muchas aplicadas al apuro.",
      },
      { type: "h2", content: "Cómo estandarizar para que los datos valgan" },
      {
        type: "ol",
        items: [
          "Escribe el protocolo de cada prueba: distancia, cuántos intentos, cómo se cuenta un intento válido.",
          "Usa el mismo lugar y superficie siempre que sea posible, y anota si cambió el clima.",
          "Calienta al grupo igual antes de cada medición.",
          "Que la misma persona cronometre o mida en cada ocasión, o al menos que todos sigan el mismo criterio.",
          "Registra la fecha, la edad y el resultado de cada deportista el mismo día, sin dejarlo para después.",
        ],
      },
      { type: "h2", content: "Cuándo evaluar" },
      {
        type: "p",
        content:
          "Un esquema simple es medir al inicio de la temporada, a mitad y al final. Si manejas bloques de entrenamiento, puedes ubicar las mediciones al comienzo o cierre de cada uno. Evita evaluar justo después de una semana de mucha carga, en días de calor extremo o cuando el grupo viene con cansancio acumulado, porque los datos no reflejarán su nivel real.",
      },
      { type: "h2", content: "Cómo leer los resultados" },
      {
        type: "ul",
        items: [
          "Compara cada resultado con el anterior del mismo deportista.",
          "Ten presente que en la adolescencia el crecimiento puede cambiar el rendimiento de forma temporal; un estancamiento no siempre es un mal signo.",
          "Mira el conjunto: asistencia, actitud, técnica y resultados de las pruebas cuentan una historia más completa que un solo número.",
          "Si un resultado te preocupa por motivos de salud, sugiere a la familia consultar a un profesional.",
        ],
      },
      { type: "h2", content: "Cómo comunicarlo a las familias" },
      {
        type: "p",
        content:
          "Un reporte útil explica qué se midió, cómo le fue al deportista frente a su medición anterior y qué se va a trabajar a continuación. Usa un lenguaje positivo y concreto: en vez de 'está flojo en resistencia', algo como 'vamos a trabajar su resistencia con juegos de mayor duración durante el próximo bloque'. Evita publicar tablas con nombres y posiciones en grupos de WhatsApp: la información individual es del deportista y su familia.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "No uses los resultados de las pruebas para ejercer presión sobre los niños ni para excluirlos. En edades formativas el objetivo es acompañar el desarrollo.",
      },
      { type: "h2", content: "Cierra el ciclo" },
      {
        type: "p",
        content:
          "Medir solo tiene sentido si después se toma una decisión: ajustar contenidos, reforzar una capacidad, felicitar un avance. Al terminar cada ronda, pregúntate qué vas a hacer distinto gracias a lo que viste.",
      },
      {
        type: "cta",
        title: "Evaluaciones y reportes sin hojas de cálculo",
        description:
          "SportMaps te permite registrar evaluaciones por deportista, ver su evolución en la ficha técnica y enviar reportes claros a las familias.",
        href: "/escuelas",
        label: "Conocer SportMaps para escuelas",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. Psicología del deportista joven y motivación
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "psicologia-deportista-joven-motivacion-y-progreso",
    title: "Psicología del deportista joven: motivación y permanencia",
    excerpt:
      "Cómo cuidar la motivación, manejar la presión de competir y acompañar a niños y adolescentes para que disfruten y permanezcan en el deporte.",
    category: "Guías",
    readTime: "8 min",
    date: "16 Dic 2026",
    isoDate: "2026-12-16",
    ...AUTHOR,
    heroGradient: "from-sport-primary to-sport-accent",
    related: [
      "como-medir-progreso-fisico-pruebas-sencillas-academia",
      "carga-recuperacion-sueno-hidratacion-deportistas-jovenes",
    ],
    about: ["psicología del deporte infantil", "motivación deportiva", "acompañamiento a deportistas jóvenes"],
    faqs: [
      {
        question: "¿Cómo mantener motivado a un niño en el deporte?",
        answer:
          "Priorizando la diversión, reconociendo el esfuerzo y no solo el resultado, dándole metas pequeñas y alcanzables y escuchando sus intereses. La motivación que nace del disfrute suele sostenerse más que la que depende solo de premios.",
      },
      {
        question: "¿Qué hacer si un deportista joven siente mucha ansiedad antes de competir?",
        answer:
          "Conversar con calma, bajar la presión sobre el resultado y enfocar la atención en lo que sí puede controlar. Si la ansiedad es intensa o persistente, conviene consultar a un profesional de la salud mental.",
      },
    ],
    body: [
      {
        type: "p",
        content:
          "Muchos niños dejan el deporte no por falta de condiciones, sino porque dejó de ser divertido o sintieron demasiada presión. Cuidar la mente del deportista joven es tan importante como cuidar su cuerpo. Esta guía reúne principios generales para entrenadores y familias; no reemplaza la orientación de un psicólogo del deporte o de un profesional de la salud mental.",
      },
      { type: "h2", content: "En resumen" },
      {
        type: "callout",
        variant: "tip",
        content:
          "Prioriza el disfrute, elogia el esfuerzo y la mejora más que el marcador, ofrece metas pequeñas y deja que el deportista sienta que tiene voz. Una academia que cuida esto retiene mejor a sus alumnos y forma mejores personas.",
      },
      { type: "h2", content: "Por qué se mueven los jóvenes a entrenar" },
      {
        type: "p",
        content:
          "Las razones suelen mezclarse: divertirse, estar con amigos, sentirse competentes, aprender algo nuevo, ganar. Un entrenador atento descubre qué pesa más en cada niño. Quien viene por los amigos necesita sentirse parte del grupo; quien viene por aprender agradece feedback técnico claro; quien disfruta competir necesita retos adecuados a su nivel.",
      },
      { type: "h2", content: "Motivación desde el disfrute y la competencia" },
      {
        type: "ul",
        items: [
          "Sentirse capaz: tareas con un nivel de dificultad desafiante pero posible.",
          "Sentirse parte: un grupo donde nadie es ridiculizado por equivocarse.",
          "Sentir autonomía: poder elegir en ocasiones un ejercicio, un rol o una meta personal.",
          "Ver progreso: señalar con claridad lo que mejoró desde la última vez.",
        ],
      },
      { type: "h2", content: "Cómo dar retroalimentación que sume" },
      { type: "h3", content: "Específica y sobre lo que se puede cambiar" },
      {
        type: "p",
        content:
          "Decir 'bien' o 'mal' ayuda poco. Es más útil algo como 'mejoraste la posición del cuerpo al recibir; ahora vamos a trabajar el segundo toque'. Conecta lo observable con la siguiente acción.",
      },
      { type: "h3", content: "Reconoce el esfuerzo y las decisiones" },
      {
        type: "p",
        content:
          "Elogiar solo los goles o las victorias enseña que lo único que vale es el resultado. Reconocer la persistencia, el apoyo al compañero y los intentos valientes construye una cultura más sana.",
      },
      { type: "h3", content: "Corrige en privado cuando sea posible" },
      {
        type: "p",
        content:
          "Una corrección frente a todo el grupo puede sentirse como humillación, sobre todo en la adolescencia. Una conversación breve, a un lado, suele funcionar mejor.",
      },
      { type: "h2", content: "Manejar la presión de competir" },
      {
        type: "ol",
        items: [
          "Habla antes del torneo de lo que se puede controlar: la actitud, el esfuerzo, la comunicación con el equipo.",
          "Normaliza los nervios: sentirlos es habitual y no significa que algo vaya mal.",
          "Propón rutinas sencillas de respiración o de concentración que el deportista pueda usar solo.",
          "Después de un partido perdido, deja pasar un momento antes de analizar y empieza por lo que se hizo bien.",
          "Aleja la conversación de comparaciones con otros niños.",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Si notas ansiedad intensa, tristeza persistente, cambios fuertes de conducta o rechazo repentino al deporte, habla con la familia y sugiere consultar a un profesional de la salud mental. No es un diagnóstico que debas hacer tú.",
      },
      { type: "h2", content: "El papel de las familias" },
      {
        type: "p",
        content:
          "Los padres y cuidadores son parte del ambiente emocional del niño. Un buen acuerdo con ellos incluye: animar sin gritar instrucciones desde la tribuna, respetar la autoridad técnica del entrenador, evitar interrogar al niño sobre el resultado apenas termina el partido y mostrar interés por cómo se sintió. Una frase como 'me encantó verte jugar' pesa más de lo que parece.",
      },
      { type: "h2", content: "Formación antes que especialización" },
      {
        type: "p",
        content:
          "En edades tempranas, practicar varias actividades y desarrollar habilidades motrices amplias suele ser más valioso que concentrarse en un único deporte con cargas altas. Evita presionar a los niños hacia una especialización temprana forzada: el objetivo es que construyan una relación sana con el movimiento que les dure toda la vida.",
      },
      { type: "h2", content: "Señales de que la motivación baja" },
      {
        type: "ul",
        items: [
          "Faltas repetidas o llegadas tardes sin explicación.",
          "Menor participación o desgano evidente en las actividades.",
          "Excusas frecuentes para no ir a entrenar.",
          "Cambios en la relación con compañeros o con el entrenador.",
        ],
      },
      {
        type: "p",
        content:
          "Detectarlas a tiempo permite conversar, ajustar y evitar que el niño abandone sin que nadie se entere de por qué. Llevar un registro de asistencia ayuda a notar estos patrones antes de que sea tarde.",
      },
      {
        type: "cta",
        title: "Detecta a tiempo y acompaña mejor",
        description:
          "Con SportMaps puedes seguir la asistencia, registrar observaciones en la ficha técnica y compartir con las familias reportes del progreso de cada deportista.",
        href: "/escuelas",
        label: "Conocer SportMaps para escuelas",
      },
    ],
  },
];
