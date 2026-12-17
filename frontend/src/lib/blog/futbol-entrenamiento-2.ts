import type { BlogPost } from "../blog-posts";

const autor = {
  author: "Brayan López",
  authorRole: "CEO de SportMaps",
  authorUrl: "https://www.linkedin.com/in/brayanlopezro/",
};

export const futbolEntrenamiento2Posts: BlogPost[] = [
  // ───────────────────────── 1. Porteros ─────────────────────────
  {
    slug: "entrenamiento-de-porteros-futbol-formativo",
    title: "Entrenamiento de porteros en fútbol formativo: por dónde empezar",
    excerpt:
      "El portero también es jugador: fundamentos, juego con los pies, sesiones propias y cómo cuidar la motivación de los niños que eligen esa posición.",
    category: "Guías",
    readTime: "7 min",
    date: "17 Dic 2026",
    isoDate: "2026-12-17",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "En muchas escuelas el portero es el niño al que nadie le enseña nada. Se le pone entre los palos porque llegó tarde, porque no le gusta correr o porque \"alguien tiene que ir\", y durante la sesión espera su turno mientras los demás tiran. El resultado es previsible: aprende poco, se aburre y, con frecuencia, abandona. Esta guía propone una forma sencilla de integrar a los porteros en la escuela, con trabajo propio, sin cargas excesivas y sin convertirlos en un compartimento aparte del equipo.",
      },
      { type: "h2", content: "El portero es un jugador más" },
      {
        type: "p",
        content:
          "En formación conviene pensar al portero como un futbolista que usa las manos en una zona concreta. Participa en la salida de balón, ve todo el campo de frente, comunica y decide. Por eso, en las categorías pequeñas es muy recomendable que todos los niños pasen por la portería en juegos y partidos reducidos. Así nadie queda etiquetado a los seis años y el entrenador descubre quién disfruta de verdad esa posición.",
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "Antes de los 10 u 11 años, rotar la portería entre todos suele ser mejor que especializar. La especialización puede llegar después, cuando el propio jugador la pida y la disfrute.",
      },
      { type: "h2", content: "Fundamentos que se pueden trabajar desde pronto" },
      {
        type: "p",
        content:
          "No hace falta un entrenador especialista para empezar. Con un balón liviano y espacios pequeños se pueden practicar los gestos básicos de forma progresiva y lúdica.",
      },
      {
        type: "ul",
        items: [
          "Posición base: pies al ancho de los hombros, peso adelante, manos listas y mirada en el balón.",
          "Atrapar balones por el suelo y a media altura, primero lanzados con la mano a poca velocidad.",
          "Desplazamientos laterales cortos sin cruzar los pies.",
          "Caída controlada hacia un lado, sobre colchonetas o césped blando, empezando de rodillas.",
          "Reanudar con la mano (rodado y por encima del hombro) y después con el pie.",
          "Comunicación: hablar a la defensa con palabras cortas y claras (\"mía\", \"sal\", \"hombre\").",
        ],
      },
      {
        type: "p",
        content:
          "Cada gesto se enseña primero sin presión y luego se mete en un juego pequeño. Un portero que repite diez veces la misma caída sin contexto aprende menos que uno que la usa dentro de un 3 contra 3 con porterías pequeñas.",
      },
      { type: "h2", content: "Jugar con los pies: la parte que más se descuida" },
      {
        type: "p",
        content:
          "El fútbol actual le pide al portero participar en la construcción del juego. En formación esto se trabaja con tareas sencillas: pasar a un compañero cercano, controlar un pase atrás y decidir hacia dónde jugar. Cuando los rondos y juegos reducidos incluyen al portero como un apoyo más, la habilidad con el pie mejora sin sesiones adicionales.",
      },
      {
        type: "ul",
        items: [
          "Rondo con el portero como jugador extra que siempre ofrece una línea de pase.",
          "Salida desde la portería contra dos o tres presionantes en un espacio reducido.",
          "Juego de pases con dos toques máximo donde el portero debe mover el balón rápido.",
        ],
      },
      {
        type: "p",
        content:
          "Un detalle importante: acepta el error. Un pase fallido del portero se ve más porque termina cerca de su arco. Si el entrenador reacciona con enojo, el niño dejará de intentarlo. Si lo celebra como parte del aprendizaje, el niño tendrá la confianza para volver a intentarlo.",
      },
      { type: "h2", content: "Cómo organizar la sesión con porteros" },
      {
        type: "p",
        content:
          "Lo más práctico es combinar un bloque corto de trabajo específico con el trabajo colectivo. Por ejemplo, durante 10 o 15 minutos al inicio, mientras el grupo hace su activación, los porteros hacen sus fundamentos con un entrenador o un asistente. Después se integran al resto de la sesión. Si la escuela no tiene entrenador especializado, un asistente con paciencia y una lista corta de ejercicios es suficiente para esta etapa.",
      },
      {
        type: "table",
        headers: ["Momento", "Qué hace el portero", "Qué cuidar"],
        rows: [
          ["Activación", "Fundamentos propios: posición, atrapadas y desplazamientos cortos", "Pocas repeticiones, buena técnica y mucha variedad"],
          ["Parte principal", "Juego reducido con el grupo, participando en la salida", "Que no quede esperando mucho tiempo sin intervenir"],
          ["Final", "Partido o juego libre, rotando la portería", "Que todos disfruten el rol y nadie quede de portero castigado"],
        ],
      },
      { type: "h2", content: "Cuidar el cuerpo sin obsesionarse" },
      {
        type: "p",
        content:
          "Los niños que se lanzan al suelo repetidamente necesitan superficies razonables, calzado adecuado y descansos. Evita bloques largos de tiros seguidos al mismo portero: mejor rotar al que dispara y al que ataja, y cortar la tarea cuando notes cansancio o pérdida de atención. Si un niño refiere dolor persistente, la decisión no es del entrenador: se le sugiere a la familia consultar a un profesional de la salud y se ajusta la participación mientras tanto.",
      },
      { type: "h2", content: "La parte emocional del puesto" },
      {
        type: "p",
        content:
          "Un gol recibido es un momento muy visible. Los niños porteros suelen cargar con culpas que no les corresponden, porque el gol se construyó mucho antes, con una pérdida o una defensa mal ubicada. Conviene instalar una cultura de equipo donde el gol en contra es de todos y donde se felicita la intención, no solo la atajada espectacular.",
      },
      {
        type: "ul",
        items: [
          "Evita preguntar \"¿qué hiciste?\" tras un gol; mejor \"¿qué viste?\" o \"¿qué harías distinto?\".",
          "Reconoce públicamente cosas que no aparecen en el marcador: una buena comunicación, una salida acertada, un pase preciso.",
          "Habla con las familias para que no señalen al portero desde la tribuna.",
        ],
      },
      { type: "h2", content: "Qué registrar para hacerle seguimiento" },
      {
        type: "p",
        content:
          "Como cualquier jugador, el portero progresa mejor cuando alguien observa su proceso. No necesitas estadísticas complicadas: unas notas breves por trimestre sobre su posición base, su comunicación, su juego con los pies y su actitud ante el error ya son un buen mapa. Si usas una herramienta de evaluaciones, crea criterios específicos para esta posición en lugar de forzarlo a la misma ficha que un delantero.",
      },
      { type: "h2", content: "Errores frecuentes con los porteros" },
      {
        type: "ul",
        items: [
          "Dejarlo siempre de portero al niño que menos juega o que llegó tarde.",
          "Hacerle repetir tiros uno tras otro hasta que se canse o se frustre.",
          "Pedirle que despeje siempre lejos en lugar de buscar un compañero libre cuando es posible.",
          "Compararlo con porteros profesionales que ve en televisión.",
          "Olvidarlo en las evaluaciones porque no hace goles ni asistencias.",
        ],
      },
      {
        type: "p",
        content:
          "Si logras evitar estos cinco, ya vas por delante de muchas escuelas. La idea de fondo es simple: el portero merece la misma atención, el mismo trato y las mismas oportunidades de aprender que cualquier otro jugador del grupo. Cuando un niño siente que su puesto importa, se compromete con el entrenamiento, escucha más y empieza a disfrutar de una posición que antes veía como un castigo.",
      },
      {
        type: "p",
        content:
          "También vale la pena preguntarle al niño qué le gusta de estar en la portería y qué le cuesta. Sus respuestas orientan al entrenador mejor que cualquier manual: algunos disfrutan las atajadas, otros la comunicación, otros salir jugando con los pies. Desde ahí se puede diseñar un trabajo más personal y motivante.",
      },
      {
        type: "cta",
        title: "Evalúa a cada jugador según su posición",
        description:
          "Con SportMaps registras asistencia, planeas tus sesiones y llevas evaluaciones por jugador, para que el trabajo con tus porteros no se pierda entre cuadernos y chats. Empieza gratis con hasta 20 alumnos.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "rondos-y-juegos-reducidos-futbol-formativo",
      "evaluar-jugadores-y-comunicar-a-las-familias-futbol",
      "juego-sin-balon-futbol-formativo",
    ],
    about: ["entrenamiento de porteros", "fútbol formativo", "escuelas de fútbol"],
    faqs: [
      {
        question: "¿A qué edad conviene que un niño se especialice como portero?",
        answer:
          "No hay una edad única. En las categorías pequeñas suele ser mejor rotar la portería entre todos y dejar que la especialización llegue más adelante, cuando el niño la elija y la disfrute.",
      },
      {
        question: "¿Hace falta un entrenador de porteros en una escuela formativa?",
        answer:
          "Es muy útil pero no imprescindible al comienzo. Un entrenador o asistente con una lista corta de ejercicios, buen trato y paciencia puede cubrir los fundamentos y la integración del portero con el equipo.",
      },
      {
        question: "¿Cómo ayudo a un niño que se frustra cuando le hacen un gol?",
        answer:
          "Quita el foco de la culpa individual, reconoce lo que hizo bien y habla con la familia para que no lo señalen. El gol en contra es una responsabilidad compartida del equipo.",
      },
    ],
  },

  // ───────────────────────── 2. Juego sin balón ─────────────────────────
  {
    slug: "juego-sin-balon-futbol-formativo",
    title: "El juego sin balón en fútbol formativo: enseñar a moverse cuando no se toca la pelota",
    excerpt:
      "Desmarques, apoyos, ocupación de espacios y mirada al entorno: cómo enseñar a los niños lo que pasa durante la mayor parte del partido.",
    category: "Guías",
    readTime: "7 min",
    date: "17 Dic 2026",
    isoDate: "2026-12-17",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "En un partido, cada jugador tiene el balón durante una parte muy pequeña del tiempo. El resto, está sin él: buscando espacios, ofreciéndose, cerrando líneas de pase o preparando la siguiente acción. Aun así, muchas sesiones de formación se dedican casi por completo a lo que se hace con la pelota en los pies. Esta guía propone formas simples de enseñar el juego sin balón, con lenguaje que los niños entienden y ejercicios que se pueden montar con pocos materiales.",
      },
      { type: "h2", content: "Qué significa jugar sin balón" },
      {
        type: "p",
        content:
          "Jugar sin balón no es correr por correr. Es tomar decisiones útiles para el equipo mientras otro compañero tiene la pelota. Estas son las ideas principales que se pueden trabajar en formación, adaptadas a cada edad.",
      },
      {
        type: "ul",
        items: [
          "Ofrecerse: ubicarse donde el compañero con balón pueda pasarte con facilidad.",
          "Desmarcarse: moverse para librarse de un rival y recibir con ventaja.",
          "Ocupar espacios: repartirse por el campo para no amontonarse todos alrededor del balón.",
          "Dar amplitud y profundidad: abrir el campo y ofrecer opciones adelante y atrás.",
          "Mirar antes de recibir: tener información del entorno antes de que llegue el pase.",
          "En defensa, cerrar líneas de pase y ayudar al compañero que presiona.",
        ],
      },
      { type: "h2", content: "Empieza por una sola idea, con lenguaje de niño" },
      {
        type: "p",
        content:
          "Un error habitual es llenar a los niños de conceptos tácticos que no pueden aplicar. Con las categorías menores funciona mejor una frase única, repetida y comprobable: \"cuando tu compañero tiene el balón, ¿le das una opción de pase?\". El entrenador mira y pregunta, y el niño descubre la respuesta jugando. Con el tiempo se agregan matices: a qué distancia, con qué ángulo, cuándo moverse y cuándo quedarse quieto.",
      },
      {
        type: "callout",
        variant: "tip",
        content:
          "Haz preguntas en vez de dar órdenes. \"¿Dónde hay espacio libre?\" enseña más que \"muévete a la derecha\", porque el niño aprende a leer el juego y no a esperar instrucciones.",
      },
      { type: "h2", content: "Juegos que lo trabajan sin explicar mucho" },
      {
        type: "h3",
        content: "Rondo con una regla de movimiento",
      },
      {
        type: "p",
        content:
          "En un rondo de cuatro contra dos, añade una regla simple: quien pasa el balón debe moverse a otro lugar antes de volver a recibir. Eso obliga a pensar en el movimiento después del pase, que es una de las bases del juego sin balón.",
      },
      {
        type: "h3",
        content: "Juego de posición con zonas",
      },
      {
        type: "p",
        content:
          "Divide un espacio en tres o cuatro zonas con conos y establece que en cada zona solo pueden estar dos jugadores del mismo equipo. Los niños aprenden a repartirse y a rotar sin que el entrenador tenga que explicar el concepto de ocupación de espacios.",
      },
      {
        type: "h3",
        content: "Superioridad numérica con porterías pequeñas",
      },
      {
        type: "p",
        content:
          "Un 4 contra 3 o un 5 contra 4 en espacio reducido hace que el equipo en superioridad deba mover al rival para encontrar al hombre libre. Quien no tiene el balón se convierte en protagonista porque su posición decide si hay pase o no.",
      },
      { type: "h2", content: "La mirada: el gesto que casi nadie enseña" },
      {
        type: "p",
        content:
          "Antes de recibir, un jugador con buena lectura mira a su alrededor: dónde están el rival, el compañero libre y el espacio. Se puede entrenar con un juego muy simple: antes de que llegue el pase, el entrenador pregunta en voz alta qué había detrás o a los lados. Con el tiempo, el niño toma el hábito de escanear el entorno de forma natural.",
      },
      { type: "h2", content: "Cómo corregir sin cortar el juego" },
      {
        type: "p",
        content:
          "Las pausas largas apagan la intensidad y la atención. Una forma de corregir sin detener todo es usar congelaciones breves: el entrenador dice \"quietos\" por unos segundos, señala una situación concreta y pregunta qué opciones había. Después el juego sigue. Si la sesión se llena de pausas, los niños pasan más tiempo escuchando que jugando.",
      },
      { type: "h2", content: "Lo que hacen los jugadores que no son titulares" },
      {
        type: "p",
        content:
          "En una escuela formativa todos deben jugar y todos deben aprender. El juego sin balón es una buena oportunidad para integrar a niños con menos habilidad técnica, porque aporta un camino de contribución al equipo que no depende solo de lo bien que controlan o disparan. Un niño que lee los espacios y se ofrece bien suele ser muy valioso aunque su técnica aún esté en construcción.",
      },
      { type: "h2", content: "Cómo darte cuenta de que mejora" },
      {
        type: "ul",
        items: [
          "Los niños dejan de agruparse alrededor del balón.",
          "El portador tiene más opciones de pase cercanas.",
          "Se ve a jugadores cambiando de posición sin que nadie se lo pida.",
          "Hay más conversación entre los jugadores durante el juego.",
        ],
      },
      {
        type: "p",
        content:
          "Anota estas observaciones en tu registro de sesión. Con unas pocas líneas por semana puedes comprobar si el objetivo de la planificación se está cumpliendo o si conviene ajustarlo, y así comunicarlo mejor a las familias cuando llegue el momento del informe.",
      },
      { type: "h2", content: "Un ejemplo de bloque de 20 minutos" },
      {
        type: "p",
        content:
          "Para que la idea no se quede en teoría, aquí tienes una secuencia que puedes adaptar a tu categoría. No es una receta cerrada: ajusta los espacios, el número de jugadores y las reglas según lo que veas en el grupo.",
      },
      {
        type: "ul",
        items: [
          "Minutos 1 a 6: rondo de cuatro contra dos con la regla de moverse después de pasar. Pregunta al final: ¿quién se movió más rápido y por qué?",
          "Minutos 7 a 14: juego de posición con zonas. Cada equipo busca dar diez pases seguidos; el entrenador congela el juego una o dos veces para señalar un espacio libre.",
          "Minutos 15 a 20: 4 contra 3 con porterías pequeñas. Se cambia de rol cada dos minutos para que todos vivan la superioridad y la inferioridad.",
        ],
      },
      {
        type: "p",
        content:
          "Observa sin interrumpir demasiado. Al terminar, haz tres preguntas abiertas al grupo: qué hicieron para tener más pases, dónde encontraron espacio y qué harían distinto. Escuchar las respuestas de los niños te dice mucho más sobre lo que entendieron que cualquier exigencia desde la línea.",
      },
      { type: "h2", content: "Adaptarlo según la edad" },
      {
        type: "p",
        content:
          "En las categorías más pequeñas, quédate con la idea de ofrecerse y de no amontonarse; con eso ya hay trabajo para toda la temporada. En las intermedias se pueden añadir el desmarque y la ocupación de zonas. En las mayores se puede conversar sobre la amplitud, la profundidad y cómo cambian las posiciones según donde está el balón. Lo importante es que cada paso se construya sobre el anterior y no se salte etapas solo porque el grupo se ve dispuesto.",
      },
      {
        type: "cta",
        title: "Lleva el objetivo de cada sesión en un solo lugar",
        description:
          "El planificador de SportMaps te permite definir el objetivo por categoría, registrar la asistencia y anotar lo que funcionó para ajustar la siguiente semana. Empieza gratis con hasta 20 alumnos.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "rondos-y-juegos-reducidos-futbol-formativo",
      "transiciones-ataque-defensa-futbol-formativo",
      "planificacion-semanal-sesiones-escuela-de-futbol",
    ],
    about: ["juego sin balón", "táctica en fútbol formativo", "desmarques y apoyos"],
    faqs: [
      {
        question: "¿A qué edad se puede empezar a enseñar el juego sin balón?",
        answer:
          "Desde las categorías menores, con ideas muy simples como ofrecerse al compañero o no amontonarse alrededor del balón. La complejidad se aumenta de forma gradual con la edad.",
      },
      {
        question: "¿Cómo trabajo el juego sin balón si tengo pocos materiales?",
        answer:
          "Con conos, petos y un espacio reducido es suficiente. Los rondos con reglas de movimiento y los juegos en superioridad numérica trabajan estos conceptos sin necesitar equipamiento especial.",
      },
    ],
  },

  // ───────────────────────── 3. Transiciones ─────────────────────────
  {
    slug: "transiciones-ataque-defensa-futbol-formativo",
    title: "Transiciones en fútbol formativo: qué hacer en los segundos después de perder o ganar el balón",
    excerpt:
      "Cómo enseñar a reaccionar rápido al cambio de posesión con juegos simples, reglas claras y un lenguaje que los niños puedan recordar.",
    category: "Guías",
    readTime: "7 min",
    date: "17 Dic 2026",
    isoDate: "2026-12-17",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "El fútbol cambia de dueño del balón muchas veces durante un partido, y los momentos justo después de ese cambio son decisivos: un equipo que pierde la pelota y se queda mirando suele recibir un contraataque, y uno que la recupera y no sabe qué hacer la devuelve enseguida. A esos instantes se les llama transiciones. Esta guía explica cómo introducirlas en una escuela formativa sin convertirlas en un tema complicado, con ejercicios sencillos y mensajes que los niños puedan aplicar.",
      },
      { type: "h2", content: "Dos transiciones, dos decisiones" },
      {
        type: "p",
        content:
          "Para explicarlo a los niños, ayuda separar las dos situaciones con frases cortas que se puedan repetir.",
      },
      {
        type: "table",
        headers: ["Momento", "Pregunta clave", "Ideas para trabajar"],
        rows: [
          [
            "Pierdo el balón",
            "¿Puedo recuperarlo ya o debo reorganizarme?",
            "Presionar al que lo tiene si estoy cerca, cerrar el pase más peligroso y replegar si no hay apoyo.",
          ],
          [
            "Recupero el balón",
            "¿Hay espacio para avanzar o debo asegurarlo?",
            "Mirar rápido, jugar a un compañero libre y evitar entregarlo de vuelta de inmediato.",
          ],
        ],
      },
      {
        type: "callout",
        variant: "info",
        content:
          "No hay una respuesta única. A veces lo correcto es presionar y a veces es replegar. Lo que se entrena es la capacidad de decidir rápido y en conjunto, no una receta fija.",
      },
      { type: "h2", content: "Cuándo introducirlas" },
      {
        type: "p",
        content:
          "En las categorías más pequeñas, el objetivo es que los niños tengan una reacción básica: si pierdo el balón, intento recuperarlo cerca; si lo recupero, busco a un compañero. A medida que crecen, se pueden añadir ideas de equipo: quién presiona, quién cubre y hacia dónde se juega tras recuperar. Es importante no obsesionarse con sistemas complejos antes de que los jugadores dominen los fundamentos del pase y la recepción.",
      },
      { type: "h2", content: "Juegos para entrenarlas" },
      {
        type: "h3",
        content: "Juego de los cinco segundos",
      },
      {
        type: "p",
        content:
          "En un juego reducido, cuando un equipo pierde el balón, tiene cinco segundos para intentar recuperarlo con presión inmediata. Si no lo logra, debe replegar a su zona. Los niños viven la decisión de forma divertida y el entrenador observa cómo reaccionan.",
      },
      {
        type: "h3",
        content: "Gol de transición",
      },
      {
        type: "p",
        content:
          "Un equipo ataca contra otro en superioridad. Cuando los defensores recuperan, pueden marcar en dos porterías pequeñas laterales si lo hacen en menos de ocho segundos. Esta regla premia la rapidez en la reacción tras recuperar y evita que el equipo recupere y se quede quieto.",
      },
      {
        type: "h3",
        content: "Dos partidos en uno",
      },
      {
        type: "p",
        content:
          "Con dos campos pequeños contiguos, un equipo ataca en uno y, cuando pierde el balón, la acción se traslada al otro campo con un compañero extra. Obliga a reaccionar y a comunicarse rápido, y se adapta con facilidad a diferentes edades cambiando el tamaño de los espacios.",
      },
      { type: "h2", content: "Lo que el entrenador debe observar" },
      {
        type: "ul",
        items: [
          "¿Quién reacciona primero tras la pérdida: el más cercano o todos miran?",
          "¿Los compañeros cercanos apoyan al que presiona o lo dejan solo?",
          "Tras recuperar, ¿el jugador levanta la cabeza antes de pasar?",
          "¿Hay una comunicación sencilla entre los jugadores durante el cambio?",
        ],
      },
      {
        type: "p",
        content:
          "Estas observaciones son más útiles que el marcador. Sirven para decidir qué ajustar la semana siguiente y se pueden convertir en comentarios concretos para cada jugador, sin comparaciones entre niños.",
      },
      { type: "h2", content: "Cuidar la intensidad en niños" },
      {
        type: "p",
        content:
          "Las transiciones suelen trabajarse con acciones rápidas y explosivas, así que conviene planificar pausas y bloques cortos. Alterna series breves de juego con descansos suficientes, ajusta el tamaño del espacio a la edad y evita encadenar demasiadas repeticiones intensas seguidas. En formación, el objetivo es aprender a decidir, no agotar al grupo. Si notas que la calidad cae o que los niños pierden la atención, reduce el tiempo o cambia de actividad.",
      },
      { type: "h2", content: "Un lenguaje común dentro del cuerpo técnico" },
      {
        type: "p",
        content:
          "Para que los niños no reciban mensajes contradictorios, es útil que todos los entrenadores de la escuela usen palabras parecidas para hablar de transiciones. Puede bastar con un documento corto compartido que defina dos o tres consignas por categoría, por ejemplo \"presiona o cierra\" al perder y \"mira y juega\" al recuperar. La pizarra táctica de una herramienta digital ayuda a dibujar estas situaciones, compartirlas con el equipo técnico y retomarlas en la sesión siguiente.",
      },
      { type: "h2", content: "Errores frecuentes" },
      {
        type: "ul",
        items: [
          "Gritar \"¡corre!\" sin enseñar hacia dónde ni por qué.",
          "Exigir a categorías pequeñas una organización táctica de adultos.",
          "Corregir a un solo niño por una pérdida que fue de todo el equipo.",
          "Dejar este trabajo solo para las semanas previas a un torneo.",
        ],
      },
      { type: "h2", content: "Un microciclo de ejemplo para trabajar transiciones" },
      {
        type: "p",
        content:
          "Si quieres convertir esto en un objetivo de semana, puedes repartir el trabajo en dos o tres sesiones sin repetir los mismos ejercicios. Aquí va una propuesta orientativa que puedes ajustar a tu calendario y a la edad de tu grupo.",
      },
      {
        type: "ul",
        items: [
          "Primera sesión: presentar la idea con el juego de los cinco segundos y hablar con los niños sobre qué sintieron al perder el balón.",
          "Segunda sesión: gol de transición en espacio reducido, con énfasis en mirar antes de jugar tras recuperar.",
          "Tercera sesión: partido con reglas especiales, por ejemplo gol doble si se anota tras recuperar dentro de un tiempo corto, y cierre con una conversación breve.",
        ],
      },
      {
        type: "p",
        content:
          "Al final de la semana, anota si los niños reaccionaron más rápido, si se comunicaron mejor y qué situaciones siguen costando. Esa nota te sirve para la planificación de la semana siguiente y evita empezar desde cero cada vez.",
      },
      { type: "h2", content: "Transiciones y estado emocional" },
      {
        type: "p",
        content:
          "Perder el balón en un momento importante puede generar frustración, y esa emoción afecta la reacción inmediata. Enseña a los niños a reiniciar mentalmente: respirar, mirar y actuar. Celebra el esfuerzo de presionar aunque no se recupere el balón. Cuando los jugadores sienten que equivocarse no tiene un castigo, se atreven a reaccionar más rápido y con más decisión.",
      },
      {
        type: "p",
        content:
          "Una última idea: no esperes resultados inmediatos. Las transiciones se aprenden con repetición en contextos distintos y con paciencia. Algunas semanas verás grandes avances y otras parecerá que el grupo retrocede, sobre todo cuando hay cansancio o cambios de ánimo. Mantén las consignas simples, repite los juegos con pequeñas variaciones y celebra los progresos pequeños: un niño que presiona un segundo antes, o que levanta la cabeza tras recuperar, ya está mostrando que entendió la idea. Con el tiempo, esas pequeñas conductas se vuelven hábito y se notan en los partidos.",
      },
      {
        type: "cta",
        title: "Dibuja y comparte tus ejercicios con el cuerpo técnico",
        description:
          "SportMaps incluye una pizarra táctica y un planificador de sesiones para que todos los entrenadores de tu escuela trabajen con las mismas ideas. Empieza gratis con hasta 20 alumnos.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "juego-sin-balon-futbol-formativo",
      "rondos-y-juegos-reducidos-futbol-formativo",
      "gestion-de-cargas-futbol-formativo-que-medir",
    ],
    about: ["transiciones en fútbol", "táctica en fútbol formativo", "presión tras pérdida"],
    faqs: [
      {
        question: "¿Qué es una transición en fútbol?",
        answer:
          "Es el momento inmediatamente posterior al cambio de posesión: la transición defensiva ocurre cuando un equipo pierde el balón y la ofensiva cuando lo recupera.",
      },
      {
        question: "¿Se puede trabajar transiciones con niños pequeños?",
        answer:
          "Sí, con reglas muy simples como intentar recuperar cerca o buscar enseguida a un compañero libre. Los sistemas más organizados se dejan para categorías mayores.",
      },
    ],
  },

  // ───────────────────────── 4. Torneos formativos ─────────────────────────
  {
    slug: "torneos-formativos-futbol-como-prepararlos-y-vivirlos",
    title: "Torneos formativos de fútbol: cómo prepararlos y vivirlos sin perder el foco",
    excerpt:
      "Logística, tiempos de juego, comunicación con las familias y un mensaje claro para los niños: la guía para que el torneo sume al proceso formativo.",
    category: "Guías",
    readTime: "8 min",
    date: "17 Dic 2026",
    isoDate: "2026-12-17",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "Un torneo es una de las experiencias más esperadas por los niños y por las familias, y también una de las que más fácilmente se desvían del propósito formativo. Cuando todo gira en torno a ganar, los niños que menos juegan se desmotivan, los entrenadores se llenan de presión y el aprendizaje queda en segundo plano. Esta guía te ayuda a prepararte para un torneo con logística ordenada, minutos repartidos con criterio y una conversación honesta con las familias.",
      },
      { type: "h2", content: "Antes de inscribirte: define para qué vas" },
      {
        type: "p",
        content:
          "Antes de aceptar una invitación, conversa en el cuerpo técnico sobre el propósito. En formación, algunos objetivos razonables son que todos los niños jueguen, que apliquen lo trabajado en entrenamiento, que convivan con otros equipos y que disfruten. Si el torneo exige otra cosa, conviene preguntarse si es el adecuado para la categoría.",
      },
      {
        type: "ul",
        items: [
          "Revisa el reglamento: tamaño de campo, número de jugadores, duración de los partidos y reglas de sustituciones.",
          "Confirma las categorías por año de nacimiento y la documentación que piden a los jugadores.",
          "Verifica si el torneo permite rotar libremente a los jugadores.",
          "Consulta los horarios y desplazamientos para que no sean excesivos para los niños.",
        ],
      },
      { type: "h2", content: "Logística: lo que no debe quedar para el último día" },
      {
        type: "p",
        content:
          "Gran parte del estrés de un torneo viene de lo que se pudo resolver antes. Una lista de verificación compartida con el cuerpo técnico evita olvidos y reduce los reclamos de las familias.",
      },
      {
        type: "table",
        headers: ["Tema", "Qué confirmar", "Cuándo"],
        rows: [
          ["Inscripción y documentos", "Listado de jugadores, autorizaciones de los acudientes y datos de contacto", "Varios días antes"],
          ["Uniformes", "Camisetas numeradas, medias, balones y petos", "Una semana antes"],
          ["Transporte y horarios", "Punto de encuentro, hora de llegada y plan si hay retrasos", "Tres a cinco días antes"],
          ["Hidratación y primeros auxilios", "Agua para todos, botiquín básico y alguien responsable", "Día anterior"],
          ["Comunicación a las familias", "Mensaje con horarios, lugar, normas y reglas de convivencia", "Con antelación suficiente"],
        ],
      },
      { type: "h2", content: "Reparte los minutos con criterio" },
      {
        type: "p",
        content:
          "Este es el punto más sensible. Las familias notan quién juega más y quién menos, y los niños también. Una buena práctica es definir antes del torneo una regla de rotación y comunicarla: por ejemplo, que todos los convocados tengan minutos en cada partido, o al menos una participación equitativa a lo largo de la jornada. Conviene escribirla y compartirla para no improvisarla en medio de la presión del marcador.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Un niño que viaja, madruga y se viste de uniforme para pasar el torneo en la banca pierde más de lo que ganaría el equipo con ese cambio de minutos. En formación, el resultado importa mucho menos que la participación.",
      },
      { type: "h2", content: "Hablar con los niños antes, durante y después" },
      {
        type: "h3",
        content: "Antes del partido",
      },
      {
        type: "p",
        content:
          "Un mensaje corto y enfocado en el proceso: qué quieres ver del equipo, qué ideas del entrenamiento van a intentar y recordarles que equivocarse es parte del juego. Evita cargar la charla de frases como \"tenemos que ganar\".",
      },
      {
        type: "h3",
        content: "Durante el partido",
      },
      {
        type: "p",
        content:
          "Menos instrucciones desde la línea, más confianza en los jugadores. Un niño que recibe órdenes constantes juega pendiente del banco y no del partido. Reserva las indicaciones para momentos clave y reconoce las buenas acciones, aunque no terminen en gol.",
      },
      {
        type: "h3",
        content: "Después del partido",
      },
      {
        type: "p",
        content:
          "Deja pasar unos minutos antes de analizar. Pregunta a los niños cómo se sintieron, destaca algo que hicieron bien y deja los aspectos a mejorar para la siguiente sesión, cuando la cabeza esté más tranquila. Perder un partido puede ser una buena ocasión para aprender, siempre que el entorno lo permita.",
      },
      { type: "h2", content: "Las familias en las gradas" },
      {
        type: "p",
        content:
          "Las familias son parte del torneo, y su comportamiento influye en la experiencia de los niños. Una reunión corta o un mensaje previo con unas pocas normas puede marcar la diferencia: animar a todos los equipos, no dar instrucciones técnicas a los niños, respetar a los árbitros y a los rivales, y evitar comentarios sobre los compañeros de sus hijos.",
      },
      {
        type: "ul",
        items: [
          "Informa quién será el vocero de la escuela para resolver dudas.",
          "Pide que los reclamos se canalicen después del partido y por los medios definidos.",
          "Recuerda que los jugadores son menores y que el ambiente debe ser respetuoso.",
        ],
      },
      { type: "h2", content: "Fotos y datos de los niños" },
      {
        type: "p",
        content:
          "En los torneos se toman muchas fotos y videos. Antes de publicarlos en redes o en grupos abiertos, asegúrate de contar con la autorización de los acudientes y evita incluir datos personales de los menores como nombres completos, documentos o ubicaciones precisas. Si tienes dudas, consulta con un profesional que conozca la normativa de protección de datos aplicable.",
      },
      { type: "h2", content: "Evaluar el torneo después" },
      {
        type: "p",
        content:
          "Cuando termina el torneo, reúne al cuerpo técnico y revisa qué salió bien, qué se complicó y qué cambiarías. Anota cuántos minutos jugó cada niño, qué ideas se vieron aplicadas y qué aspectos conviene reforzar en las próximas semanas. Esa información alimenta la planificación y la conversación con las familias en la siguiente evaluación.",
      },
      { type: "h2", content: "Una semana previa al torneo" },
      {
        type: "p",
        content:
          "La semana antes del torneo no es el momento de introducir ideas nuevas ni de entrenar con intensidad extrema. Conviene mantener la rutina, ajustar detalles y cuidar el ánimo del grupo.",
      },
      {
        type: "ul",
        items: [
          "Repasa con los niños las ideas que ya conocen, sin sumar conceptos nuevos.",
          "Mantén sesiones de duración normal o ligeramente más cortas, con mucho juego.",
          "Confirma la asistencia con las familias y define los suplentes de cada partido.",
          "Habla con el grupo sobre cómo manejar un resultado adverso y cómo tratar a los rivales.",
          "Asegura que cada niño sepa a qué hora y dónde debe estar.",
        ],
      },
      { type: "h2", content: "Cuando el torneo sale mal" },
      {
        type: "p",
        content:
          "Habrá torneos con derrotas seguidas, discusiones con un árbitro o un niño que lloró al final. Son momentos delicados pero también oportunidades de formación. Acompaña al niño sin restar importancia a lo que siente, conversa con el grupo en un ambiente tranquilo y evita buscar culpables. Una escuela que sabe perder con dignidad y ganar con humildad educa más que la que solo acumula copas.",
      },
      {
        type: "p",
        content:
          "Si ocurre algún incidente de convivencia, trátalo según las normas de la escuela y comunícalo a las familias involucradas con respeto y claridad. Tener un protocolo corto, conocido por todos antes del torneo, evita improvisar en medio de la tensión.",
      },
      {
        type: "cta",
        title: "Organiza convocatorias y comunica a las familias",
        description:
          "Con SportMaps llevas la asistencia de tus jugadores y envías recordatorios por WhatsApp a las familias, para que nadie se pierda un horario ni un punto de encuentro. Empieza gratis con hasta 20 alumnos.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "evaluar-jugadores-y-comunicar-a-las-familias-futbol",
      "planificacion-semanal-sesiones-escuela-de-futbol",
      "scouting-interno-escuela-de-futbol-sin-datos-de-menores",
    ],
    about: ["torneos de fútbol formativo", "organización de torneos", "comunicación con familias"],
    faqs: [
      {
        question: "¿Todos los niños deben jugar en un torneo formativo?",
        answer:
          "Es lo recomendable. En formación conviene definir antes del torneo una regla de rotación que garantice participación a todos los convocados y comunicarla a las familias.",
      },
      {
        question: "¿Cómo manejo a las familias que presionan por ganar?",
        answer:
          "Con comunicación previa y clara: explica el propósito formativo, comparte unas normas de comportamiento en las gradas y canaliza los reclamos después del partido, por los medios que definas.",
      },
      {
        question: "¿Puedo publicar fotos de los niños del torneo?",
        answer:
          "Solo con la autorización de los acudientes y evitando datos personales de los menores. Ante dudas sobre la normativa aplicable, consulta con un profesional.",
      },
    ],
  },

  // ───────────────────────── 5. Scouting interno ─────────────────────────
  {
    slug: "scouting-interno-escuela-de-futbol-sin-datos-de-menores",
    title: "Scouting interno en una escuela de fútbol: observar el talento sin exponer datos de menores",
    excerpt:
      "Cómo observar el progreso de tus jugadores con criterios claros, sin etiquetar a los niños y cuidando la privacidad de sus datos.",
    category: "Guías",
    readTime: "8 min",
    date: "17 Dic 2026",
    isoDate: "2026-12-17",
    ...autor,
    heroGradient: "from-sport-primary to-sport-accent",
    body: [
      {
        type: "p",
        content:
          "Toda escuela de fútbol quiere saber qué jugadores tiene, quiénes están listos para un grupo superior y quiénes necesitan más apoyo. A esa observación interna se le suele llamar scouting. En categorías formativas es una herramienta útil, pero también una que se puede usar mal: clasificar a niños de 8 años como \"talentos\" o \"descartes\", compartir fichas con datos personales por chats abiertos o tomar decisiones definitivas con información muy parcial. Esta guía propone un enfoque prudente: observar para acompañar mejor, no para etiquetar.",
      },
      { type: "h2", content: "Para qué sirve observar internamente" },
      {
        type: "p",
        content:
          "Bien hecho, el seguimiento interno ayuda a tomar decisiones razonables y a ofrecer a cada niño lo que necesita en su momento.",
      },
      {
        type: "ul",
        items: [
          "Decidir en qué grupo puede aprender mejor, no solo en cuál rinde más.",
          "Detectar a quien necesita apoyo adicional en algún aspecto.",
          "Identificar a quienes están listos para un desafío mayor, con el acuerdo de la familia.",
          "Dar a los entrenadores una visión compartida del proceso de cada jugador.",
          "Preparar conversaciones honestas con las familias.",
        ],
      },
      { type: "h2", content: "Por qué hay que ser cuidadoso con los menores" },
      {
        type: "p",
        content:
          "Los niños cambian muchísimo en poco tiempo. Quien hoy parece más lento puede ser quien más crezca el próximo año, y las diferencias de desarrollo físico entre compañeros de la misma edad pueden confundir cualquier observación. Por eso las conclusiones sobre el \"potencial\" de un niño pequeño deberían ser siempre provisionales y revisarse con regularidad. Además, la información sobre menores merece un manejo especial de privacidad.",
      },
      {
        type: "callout",
        variant: "warning",
        content:
          "Evita etiquetas permanentes como \"crack\" o \"sin condiciones\". Las etiquetas condicionan la mirada del entrenador, la confianza del niño y la expectativa de la familia.",
      },
      { type: "h2", content: "Criterios de observación claros y compartidos" },
      {
        type: "p",
        content:
          "Para que la observación sea justa, el cuerpo técnico necesita criterios acordados de antemano. No hace falta una lista larga: unos pocos aspectos observables por categoría ya son suficientes.",
      },
      {
        type: "table",
        headers: ["Área", "Ejemplos de lo que se observa", "Cómo registrarlo"],
        rows: [
          ["Técnica", "Control, pase y conducción en situaciones de juego", "Nota breve y ejemplo concreto de una sesión"],
          ["Comprensión del juego", "Ofrecerse, elegir bien el pase, leer espacios", "Observación en juegos reducidos y partidos"],
          ["Actitud", "Esfuerzo, respeto, trabajo en equipo y manejo del error", "Comentario descriptivo, sin comparar con otros niños"],
          ["Constancia", "Asistencia y puntualidad a lo largo del tiempo", "Registro de asistencia por sesión"],
        ],
      },
      {
        type: "p",
        content:
          "Procura observar en varios momentos y contextos, y que más de un entrenador aporte su mirada. Una sola sesión o un solo partido dicen muy poco de un niño.",
      },
      { type: "h2", content: "Cómo proteger los datos de los menores" },
      {
        type: "p",
        content:
          "El scouting interno genera información sobre menores que debe cuidarse. Estas prácticas ayudan a reducir riesgos y a respetar a las familias.",
      },
      {
        type: "ul",
        items: [
          "Guarda las evaluaciones en una herramienta con acceso por roles, no en chats grupales ni en hojas abiertas.",
          "Comparte con cada familia únicamente la información de su propio hijo.",
          "No publiques rankings ni listas comparativas de niños.",
          "Usa nombres o identificadores solo donde sea necesario y limita quién puede verlos.",
          "Evita incluir en las notas datos sensibles o de salud que no sean indispensables.",
          "Define cuánto tiempo se conserva la información y quién responde por ella.",
        ],
      },
      {
        type: "p",
        content:
          "Si la escuela comparte información sobre sus jugadores con terceros, por ejemplo clubes interesados, hazlo solo con autorización expresa de los acudientes y limitando los datos a lo necesario. Ante cualquier duda sobre la normativa de protección de datos aplicable, consulta con un profesional del derecho.",
      },
      { type: "h2", content: "Evaluar el progreso, no solo el nivel" },
      {
        type: "p",
        content:
          "Un jugador con nivel alto puede estar estancado, y uno con nivel inicial más bajo puede estar progresando mucho. Registrar la evolución de cada niño frente a sí mismo permite reconocer el esfuerzo y detectar a quienes necesitan estímulos distintos. Una línea base al inicio de temporada, un corte a mitad y un cierre al final suelen ser suficientes para ver la trayectoria sin sobrecargar a los entrenadores.",
      },
      { type: "h2", content: "Cómo conversar con las familias" },
      {
        type: "p",
        content:
          "Si observas que un niño podría beneficiarse de pasar a un grupo superior o de recibir apoyo en algún aspecto, preséntalo como una propuesta de acompañamiento, no como un veredicto. Usa ejemplos concretos, destaca lo positivo, explica qué se va a trabajar y deja claro que la decisión se revisa con el tiempo. Evita prometer carreras o resultados: nadie puede garantizarlos.",
      },
      { type: "h2", content: "Un proceso sencillo para empezar" },
      {
        type: "ol",
        items: [
          "Acuerda con el cuerpo técnico tres o cuatro criterios de observación por categoría.",
          "Define cada cuánto se registran observaciones y quién las escribe.",
          "Guarda la información en un solo lugar con acceso por roles.",
          "Revisa a mitad de temporada y ajusta grupos solo cuando haya razones claras.",
          "Comparte con cada familia el avance de su hijo, con lenguaje respetuoso.",
        ],
      },
      { type: "h2", content: "Qué no debería hacer una escuela con esta información" },
      {
        type: "ul",
        items: [
          "Usarla para presionar a los niños o compararlos entre sí delante del grupo.",
          "Enviar fichas completas de los jugadores a terceros sin autorización de los acudientes.",
          "Tomar decisiones de exclusión basadas en una sola observación o en un mal día.",
          "Publicar listas de seleccionados o descartados en canales abiertos.",
          "Guardar la información de forma indefinida sin un propósito claro.",
        ],
      },
      {
        type: "p",
        content:
          "El respeto por la privacidad no es un obstáculo para el trabajo deportivo, sino parte de la confianza que las familias depositan en la escuela. Cuando los acudientes saben que la información de sus hijos se maneja con cuidado, se vuelven aliados del proceso y no una fuente de tensión.",
      },
      { type: "h2", content: "Y si un club externo muestra interés" },
      {
        type: "p",
        content:
          "Puede ocurrir que alguien de otra institución pregunte por un jugador. La respuesta prudente es no entregar datos por iniciativa propia: primero habla con la familia, explica de qué se trata, escucha su decisión y, si la autorizan, comparte solo lo necesario. Acompaña a la familia con información honesta y sin crear falsas expectativas, recordando que un interés puntual no garantiza ningún resultado.",
      },
      {
        type: "p",
        content:
          "Recuerda también que quien observa tiene sus propios sesgos: es fácil preferir al niño más extrovertido, al que ya destacaba el año pasado o al que más se parece al jugador que uno admira. Conversar las observaciones con otro entrenador, volver a mirar con calma y escribir lo que realmente se vio, y no lo que se supone, ayuda a corregir esos sesgos. El objetivo de todo este proceso es que cada niño tenga la oportunidad de crecer en el entorno adecuado, no que la escuela fabrique rankings.",
      },
      {
        type: "cta",
        title: "Evaluaciones por jugador, con acceso por roles",
        description:
          "SportMaps te permite registrar evaluaciones por jugador y llevar la asistencia en un solo lugar, para que la información de tus alumnos no ande dispersa en chats. Empieza gratis con hasta 20 alumnos.",
        href: "/escuelas",
        label: "Ver SportMaps para escuelas",
      },
    ],
    related: [
      "evaluar-jugadores-y-comunicar-a-las-familias-futbol",
      "torneos-formativos-futbol-como-prepararlos-y-vivirlos",
      "entrenamiento-de-porteros-futbol-formativo",
    ],
    about: ["scouting interno", "evaluación de jugadores", "protección de datos de menores"],
    faqs: [
      {
        question: "¿Qué es el scouting interno en una escuela de fútbol?",
        answer:
          "Es la observación sistemática que hace el cuerpo técnico de sus propios jugadores para acompañar su progreso, decidir grupos y orientar las conversaciones con las familias.",
      },
      {
        question: "¿Se pueden compartir datos de los niños con clubes externos?",
        answer:
          "Solo con autorización expresa de los acudientes y limitando la información a lo necesario. Ante dudas sobre la normativa aplicable, conviene consultar con un profesional del derecho.",
      },
      {
        question: "¿Conviene clasificar a los niños pequeños como talentos?",
        answer:
          "No. A edades tempranas las diferencias de desarrollo cambian mucho y las etiquetas condicionan al niño y a su entorno. Es preferible observar el progreso individual y revisarlo con frecuencia.",
      },
    ],
  },
];
