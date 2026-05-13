/* ═══════════════════════════════════════════════════════════════
   THE ANALYST'S DESK — main.js
   Para agregar un nivel nuevo: agregá un objeto al array LEVELS.
   El motor lo renderiza automáticamente, no hay que tocar el HTML.
   ═══════════════════════════════════════════════════════════════ */

/* ─── LEVELS DATA ────────────────────────────────────────────── */
const LEVELS = [

  /* ── NIVEL 1 ─────────────────────────────────────────────── */
  {
    id: 1,
    client: {
      name:   'Ramiro Sotomayor',
      role:   'Director de TI — Ministerio de Educación de la Nación',
      image:  'assets/images/nivel1.png',
      speech: 'Buenos días. Venimos hoy a nuestra primera reunión formal con su consultora. Necesitamos un sistema de gestión de becas estudiantiles. Los requisitos están detallados en una resolución ministerial de 87 páginas aprobada hace tres meses: están firmados, auditados y congelados por ley. Cualquier cambio requiere una nueva resolución que tarda al menos seis meses. El presupuesto está asignado y el plazo es fijo.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida es el correcto para usar?',
        options: [
          { label: 'Pure Waterfall',                   correct: true,  feedback: 'Los requisitos están completamente definidos en 87 páginas firmadas, auditadas y congeladas por ley. El Pure Waterfall está diseñado exactamente para este contexto: requisitos completos, estables y sin posibilidad de cambio. Las fases avanzan secuencialmente sin revisión iterativa. El dominio es conocido, el alcance está cerrado y el contexto burocrático exige trazabilidad y documentación formal entre fases.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix es la ausencia total de proceso metodológico: se codifica sin análisis previo y se corrigen errores reactivamente. Un sistema estatal que administra fondos públicos y está regulado por resolución ministerial jamás podría desarrollarse sin documentación ni trazabilidad. No genera los artefactos legales que el Estado requiere para auditar el sistema.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral se justifica cuando el riesgo técnico es alto o los requisitos son inciertos. En este proyecto, los requisitos están completamente definidos y el dominio de becas estudiantiles es conocido. No hay incertidumbre que justifique los ciclos de análisis de riesgo propios de la Espiral, que además añadiría overhead y alargaría los tiempos en un proyecto con presupuesto fijo.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi permite el solapamiento entre fases para ganar tiempo. Sin embargo, en un contexto burocrático estatal el solapamiento introduce riesgos de inconsistencia entre artefactos paralelos, dificultando las auditorías. Los requisitos están tan bien definidos que no hay apuro que justifique arrancar el diseño antes de cerrar el análisis.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos agrega una etapa inicial para atacar riesgos críticos mediante pruebas de concepto. Con 87 páginas de requisitos congelados por ley y un dominio conocido, no hay riesgos técnicos que necesiten ataque anticipado. Sería un paso innecesario que extendería el cronograma sin agregar valor real.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo está diseñado para proyectos con requisitos inciertos: se construye una versión inicial y el sistema evoluciona con feedback. Aquí los requisitos son tan exhaustivos que construir prototipos sería redundante. Peor aún: en un contexto legal donde los requisitos están congelados por resolución ministerial, las iteraciones serían técnicamente ilegales sin nueva ordenanza.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable construye algo que se descartará para recolectar información cuando los requisitos son difusos. Aquí existe un documento de 87 páginas que detalla exactamente qué debe construirse. No hay ninguna incertidumbre que justifique invertir tiempo y recursos en algo que se va a descartar.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil prioriza la adaptación continua sobre el cumplimiento de un plan fijo. En este proyecto, los requisitos están jurídicamente congelados y no pueden modificarse sin un proceso legislativo de seis meses. La flexibilidad inherente al Ágil —backlog modificable, sprints adaptativos— es directamente incompatible con la rigidez legal del contexto.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Reconocimiento',          correct: true,  feedback: 'El enunciado dice explícitamente "venimos hoy a nuestra primera reunión formal". El objetivo del Reconocimiento es exactamente este: conocer la necesidad del cliente, sus expectativas y las restricciones, y planificar el relevamiento. El hecho de que los requisitos estén documentados no significa que el equipo consultor ya los conoce. Todavía no se entrevistó a los operadores, no se mapearon procesos ni se construyó ningún modelo de realidad.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento comienza una vez que el Reconocimiento terminó: cuando ya se conoce la organización y se planificó cómo mapear los procesos. En este primer encuentro todavía se está tomando contacto inicial con el cliente. No se puede relevar procesos en una primera reunión donde ni siquiera se terminó de presentar el equipo.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico requiere haber construido previamente el modelo de realidad a través del Relevamiento, para analizar los problemas y sus causas. Es imposible diagnosticar algo antes de conocer la organización. Hay al menos dos etapas previas —Reconocimiento y Relevamiento— que deben completarse primero.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evalúa alternativas de solución surgidas del Diagnóstico y selecciona la más conveniente. Para llegar aquí se necesitan Relevamiento, Diagnóstico y generación de alternativas: tres etapas que aún no ocurrieron. Es temporalmente imposible en la primera reunión.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño crea el modelo de solución basado en la alternativa elegida. Para diseñar es necesario haber completado Relevamiento, Diagnóstico, Estudio de factibilidad y selección de solución. En la primera reunión no se tiene ninguno de esos insumos.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo construye lo que fue diseñado. Para llegar aquí se necesitan al menos cinco etapas previas. Están en la primera reunión: iniciar desarrollo ahora produciría un sistema sin análisis ni diseño, equivalente a Code and Fix.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba ocurre después del Desarrollo, cuando el sistema ya está construido. No existe ningún artefacto que pueda ser testeado todavía. Aplicar la etapa de Prueba en la primera reunión carece de sentido lógico.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala la solución desarrollada y probada. Están en el primer contacto con el cliente: hablar de implementación es saltar por encima de todas las etapas intermedias.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento sostiene la solución una vez en producción. No hay ningún sistema en producción todavía; ni siquiera comenzó el análisis. El Mantenimiento está a años de distancia del momento actual.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución implica la baja o reemplazo de un sistema que ya estuvo en producción. Se está construyendo un sistema nuevo desde cero: no hay nada que sustituir.' }
        ]
      }
    ]
  },

  /* ── NIVEL 2 ─────────────────────────────────────────────── */
  {
    id: 2,
    client: {
      name:   'Martina Solís',
      role:   'Jefa de Sistemas — Distribuidora Norte S.R.L.',
      image:  'assets/images/nivel2.png',
      speech: 'Hola, soy Martina Solís, jefa de sistemas de Distribuidora Norte S.R.L. Mi empresa tiene 15 años. El sistema de ventas lo armó un empleado que ya no trabaja aquí: fue agregando funcionalidades sin documentación ni planificación. Cada vez que alguien toca algo, se rompe otra cosa. Los contrato para que vengan a entrevistar a los operadores de facturación, stock y cobranzas, y documenten cómo funcionan esos procesos en la realidad, sin ningún filtro tecnológico. Quiero entender qué hace realmente mi empresa antes de pensar en cualquier solución.'
    },
    questions: [
      {
        text: '¿Qué ciclo de vida describe cómo fue construido el sistema actual?',
        options: [
          { label: 'Code and Fix',                     correct: true,  feedback: 'El sistema existente de Distribuidora Norte fue construido sin ninguna fase de análisis, diseño ni prueba formal. Un empleado fue agregando funcionalidades directamente sobre el código a medida que surgían necesidades, sin documentar ni planificar. El resultado es un sistema donde cada cambio rompe otra cosa, lo que es la consecuencia directa y clásica del Code and Fix: deuda técnica acumulada, alta fragilidad, ausencia de arquitectura y dependencia del conocimiento individual del programador original.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall implica fases formales y documentadas: análisis de requisitos, diseño, desarrollo, prueba e implementación, cada una con entregables definidos antes de pasar a la siguiente. El sistema de Distribuidora Norte no pasó por ninguna de esas fases. No hay documentación de análisis, no existe diseño previo y nunca se realizaron pruebas formales. Pure Waterfall es un proceso riguroso; lo que ocurrió aquí fue la ausencia total de proceso.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral implica una metodología deliberada con análisis explícito de riesgos, alternativas evaluadas y ciclos formales de revisión. El empleado que construyó el sistema no evaluó riesgos ni planificó iteraciones: simplemente agregó código cuando alguien pedía algo. Confundir el Spiral con el Code and Fix sería un error grave: el Spiral es uno de los modelos más rigurosos y estructurados; el Code and Fix es su antítesis.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi es una variante del cascada donde las fases se solapan deliberadamente como estrategia para ganar tiempo. Implica que alguien planificó fases, decidió cuáles solapar y coordinó equipos para trabajar en paralelo. En Distribuidora Norte no hubo planificación, no hubo fases y no hubo solapamiento deliberado. El sistema fue construido por una sola persona que agregaba código sin orden.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos implica identificar conscientemente los riesgos más críticos del proyecto y atacarlos con pruebas de concepto antes de iniciar las fases formales. Requiere planificación proactiva de riesgos. El empleado que construyó el sistema no identificó riesgos, no hizo pruebas de concepto y no planificó nada.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo tiene una intención exploratoria deliberada: construir versiones del sistema con el objetivo de refinar los requisitos a través del feedback del usuario. Aunque superficialmente podría parecer similar —se fue construyendo y modificando con el tiempo—, la diferencia es la intencionalidad. El Code and Fix de Distribuidora Norte fue simplemente construir sin plan y arreglar cuando algo falla, sin ninguna lógica de evolución deliberada.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable se construye con la intención explícita de descartarlo después de aprender lo necesario. El sistema de Distribuidora Norte no fue construido para ser descartado: fue construido para funcionar en producción y lleva 15 años haciéndolo. No hay ningún elemento de exploración consciente ni de descarte planificado en su historia.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil requiere prácticas específicas y deliberadas: sprints, backlog, ceremonias, roles definidos, entregas incrementales y retroalimentación sistemática. Nada de eso existió en el desarrollo del sistema de Distribuidora Norte. Ágil es una metodología estructurada y consciente; lo que ocurrió en esta empresa es exactamente lo opuesto: ausencia total de metodología.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra la consultora ahora?',
        options: [
          { label: 'Relevamiento',            correct: true,  feedback: 'El cliente pide entrevistar a los operadores de facturación, stock y cobranzas para documentar cómo funcionan esos procesos en la realidad, sin ningún filtro tecnológico. Esa descripción es exactamente la definición del Relevamiento: construir el modelo de realidad a través de entrevistas y documentación de procedimientos, para entender las áreas y procesos tal como son. El Reconocimiento ya ocurrió cuando se acordó la contratación y se definió el alcance general del trabajo.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento ya fue completado: la empresa ya contrató a la consultora, ya se conocen las necesidades generales y las restricciones, y ya se planificó el trabajo a realizar. Si todavía estuvieran en Reconocimiento, no sabrían a qué áreas ir a entrevistar ni qué procesos mapear. El nivel de detalle con que Martina describe lo que necesita indica que el Reconocimiento está cerrado.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico requiere primero construir el modelo de realidad a través del Relevamiento. Sin haber entrevistado a los operadores ni documentado los procesos, no existe ninguna base de información objetiva sobre la que emitir un diagnóstico riguroso. No se puede diagnosticar lo que aún no se conoce en profundidad.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evalúa alternativas de solución que surgieron del Diagnóstico. Para poder evaluar alternativas, primero hay que saber cuáles son los problemas reales y sus causas, lo que requiere el Diagnóstico completo. Estudio de factibilidad está a dos etapas de distancia mínimo.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño crea el modelo de solución con las limitaciones de la tecnología elegida en el Estudio de factibilidad. Es imposible diseñar una solución antes de saber qué problemas se están resolviendo y qué solución fue elegida. Están en la fase de mapeo de procesos reales; el Diseño está a cuatro etapas de distancia.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo construye lo que fue diseñado. Para llegar al Desarrollo se necesitan Relevamiento, Diagnóstico, Estudio de factibilidad y Diseño completados. Iniciar desarrollo ahora sería repetir exactamente el mismo error metodológico que generó el sistema problemático que tienen actualmente.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba ocurre después del Desarrollo, cuando el sistema ya está construido. No existe ningún artefacto construido que pueda testearse en este momento. Primero hay que construir el sistema, y para eso hay que pasar por al menos cuatro etapas previas.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala la solución desarrollada y probada. Están en la fase de mapeo de procesos existentes; el sistema nuevo ni siquiera fue pensado todavía. La Implementación ocurre al final del proceso, cuando ya existe algo terminado y validado para instalar.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento sostiene un sistema en producción que ya fue implementado formalmente. Lo que Martina está buscando es entender la realidad para construir algo nuevo, no mantener lo que existe. El Mantenimiento aplica a sistemas implementados metodológicamente, no a sistemas que se quieren reemplazar.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución planifica y ejecuta la baja del sistema existente para reemplazarlo por el nuevo. Para llegar a la Sustitución, primero hay que construir e implementar el sistema nuevo. En este momento ni siquiera se comenzó el Relevamiento. La Sustitución está a años de distancia del momento actual.' }
        ]
      }
    ]
  },

/* ── NIVEL 3 ─────────────────────────────────────────────── */
  {
    id: 3,
    client: {
      name:   'Federico Almeida',
      role:   'CIO — Hospital Universitario de Córdoba',
      image:  'assets/images/nivel3.png',
      speech: 'Buenas tardes. Soy Federico Almeida, CIO del Hospital Universitario de Córdoba. Ya terminamos el relevamiento completo del área de guardia y UCI: tenemos entrevistas, cursogramas y documentación de todos los procesos. Ahora necesito que el equipo analice esa información, identifique los verdaderos problemas —no los síntomas— y sus causas raíz. Hay fallas críticas que afectan la seguridad del paciente y no podemos equivocarnos antes de proponer ninguna alternativa. El riesgo para los pacientes es máximo si tomamos una decisión equivocada.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida es el correcto para usar?',
        options: [
          { label: 'Spiral',                           correct: true,  feedback: 'El Hospital Universitario trabaja con sistemas que afectan directamente la seguridad del paciente. Federico lo dice explícitamente: "no podemos equivocarnos" y "el riesgo es máximo". La Espiral es el modelo diseñado precisamente para contextos donde el riesgo técnico, operativo o de negocio es alto: en cada iteración se identifican y mitigan los riesgos antes de comprometerse con la siguiente fase. Un error en el diagnóstico de un sistema de guardia o UCI puede derivar en decisiones de solución incorrectas con consecuencias irreversibles para los pacientes. La Espiral garantiza que en cada etapa se evalúe explícitamente qué puede salir mal antes de avanzar, lo que es exactamente lo que este contexto exige.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall asume que los requisitos son estables y el riesgo es bajo desde el inicio. En un sistema hospitalario crítico esa suposición es inaceptable: los procesos clínicos son complejos, las fallas tienen consecuencias de vida o muerte y la incertidumbre sobre los verdaderos problemas es alta. El Pure Waterfall no tiene mecanismos formales para identificar y mitigar riesgos en cada fase. Un diagnóstico erróneo que pase a las siguientes fases sin revisión de riesgos puede resultar en un sistema que no solo no resuelve los problemas sino que los agrava.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix es la ausencia de metodología: codificar sin análisis previo y corregir reactivamente. En un sistema que afecta la seguridad del paciente, la idea de codificar sin análisis y corregir errores cuando aparecen es directamente peligrosa. Los errores en sistemas hospitalarios no son simples bugs de software: pueden significar diagnósticos incorrectos, medicación errónea o fallos en el monitoreo de pacientes críticos. El Code and Fix es el peor modelo posible para este contexto.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi solapa las fases para ganar tiempo. El problema aquí no es la velocidad sino la precisión y la gestión del riesgo. Federico no menciona presión de tiempo extrema; menciona que no puede equivocarse. Solapar fases en un sistema de UCI donde el diagnóstico aún no está cerrado podría llevar a avanzar hacia el diseño con un entendimiento incompleto de los problemas clínicos, lo que aumenta el riesgo en lugar de reducirlo.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos ataca riesgos específicos al inicio del proyecto y luego avanza linealmente. El problema es que en un sistema hospitalario los riesgos no son solo iniciales: emergen en cada fase del desarrollo. Mitigar riesgos únicamente al comienzo y luego avanzar sin revisión iterativa es insuficiente para un entorno donde cualquier error en cualquier etapa puede tener consecuencias críticas. La Espiral gestiona riesgos en cada iteración, lo que es superior para este caso.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo sirve cuando los requisitos son inciertos y se necesita explorar con el usuario. El problema aquí no es que los requisitos sean desconocidos: el Relevamiento ya está completo con entrevistas y cursogramas. El problema es el riesgo asociado a las decisiones clínicas. Construir prototipos iterativos en un sistema de UCI cuando el diagnóstico aún no está cerrado podría exponer a los pacientes a soluciones intermedias no validadas.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable se usa para explorar requisitos difusos mediante algo que se descartará. El hospital no tiene requisitos difusos: tiene problemas críticos bien documentados en el relevamiento. Lo que necesitan no es exploración sino análisis riguroso y gestión de riesgo. Construir algo para descartar en un sistema de guardia hospitalaria, además de ser un desperdicio de recursos, podría generar falsas expectativas en el personal clínico.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil prioriza la velocidad de entrega y la adaptación continua. En sistemas de seguridad del paciente, la velocidad de sprints cortos no puede sacrificar la rigurosidad del análisis de impacto clínico y regulatorio. Las iteraciones ágiles implican software funcionando al final de cada sprint, lo que en un entorno hospitalario requeriría validación formal de cada incremento con estándares como IEC 62304 o ISO 13485. La Espiral provee el rigor y la gestión de riesgos que Ágil no garantiza estructuralmente.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Diagnóstico',             correct: true,  feedback: 'El Relevamiento está explícitamente completo: "ya terminamos el relevamiento completo... tenemos entrevistas, cursogramas y documentación de todos los procesos". Ahora se busca analizar esa información para identificar los verdaderos problemas y sus causas raíz, no los síntomas superficiales. Eso es exactamente el Diagnóstico: ser lo suficientemente objetivo y riguroso para emitir un juicio de valor correcto sobre los problemas que afectan la organización. Federico incluso usa lenguaje del Diagnóstico cuando pide identificar "los verdaderos problemas, no los síntomas".' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento fue la primera aproximación al hospital: conocer la necesidad, las expectativas y planificar el relevamiento. Está claramente superado: el Relevamiento completo ya fue realizado con entrevistas y cursogramas. Volver al Reconocimiento implicaría retroceder dos etapas sin ninguna razón lógica.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El cliente lo dice explícitamente: "ya terminamos el relevamiento completo". El modelo de realidad ya está construido con entrevistas, cursogramas y documentación de todos los procesos. Insistir en que aún están en Relevamiento sería ignorar la evidencia directa del enunciado. El Diagnóstico es la etapa lógica que sigue.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evalúa las alternativas de solución que emergen del Diagnóstico. Pero el Diagnóstico todavía no ocurrió: aún están analizando la información del Relevamiento para identificar los problemas. No se pueden evaluar alternativas de solución antes de saber exactamente cuáles son los problemas y sus causas. Saltar al Estudio de factibilidad ahora produciría soluciones que atacan síntomas en lugar de causas raíz.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño crea el modelo de diseño-solución con las limitaciones tecnológicas de la solución elegida. Están analizando problemas y causas raíz: ni siquiera se decidió qué solución implementar. El Diseño está a dos etapas de distancia como mínimo.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo construye la solución diseñada. Para llegar al Desarrollo se necesitan tres etapas más: Diagnóstico, Estudio de factibilidad y Diseño. Iniciar el Desarrollo ahora significaría construir algo sin saber qué problemas resuelve, sin haber evaluado alternativas y sin tener un diseño. En un sistema hospitalario eso sería potencialmente peligroso para los pacientes.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba ocurre después del Desarrollo para detectar fallas antes de implementar. No existe ningún artefacto desarrollado que pueda testearse. La Prueba formal está a cuatro etapas de distancia del momento actual del proyecto.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala la solución desarrollada y probada. No hay solución desarrollada ni probada. Están analizando problemas del Relevamiento. La Implementación está en el futuro lejano del proyecto.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento sostiene un sistema que ya fue implementado. No existe ningún sistema implementado todavía: están en la fase de análisis de un proyecto que eventualmente producirá un nuevo sistema. El Mantenimiento no aplica en ningún sentido al momento actual del proyecto.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución planifica la baja del sistema existente. Para llegar a la Sustitución primero hay que construir e implementar el sistema reemplazante. Además, en este punto ni siquiera se sabe si la solución implicará sustituir un sistema o mejorarlo: eso se define en el Estudio de factibilidad, que está a una etapa de distancia.' }
        ]
      }
    ]
  },

  /* ── NIVEL 4 ─────────────────────────────────────────────── */
  {
    id: 4,
    client: {
      name:   'Silvia Bravo',
      role:   'Gerente de Proyectos — Tarjeta Omega S.A.',
      image:  'assets/images/nivel4.png',
      speech: 'Buenas tardes, soy Silvia Bravo, Gerente de Proyectos de Tarjeta Omega S.A. Tenemos fecha de lanzamiento inamovible en siete meses. El diagnóstico está cerrado. Estamos evaluando tres alternativas de solución con criterios económicos, técnicos y legales. Pero dado el tiempo, mientras el equipo de negocio termina de validar qué alternativa elegir, el equipo de arquitectura ya empezó a trabajar en la estructura general del sistema. Las fases no pueden esperar a que la anterior esté 100% cerrada o no llegamos.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida es el correcto para usar?',
        options: [
          { label: 'Sashimi',                          correct: true,  feedback: 'Silvia describe explícitamente que el Estudio de factibilidad y el inicio del Diseño están ocurriendo en paralelo porque los plazos no permiten esperar el cierre de una fase para comenzar la siguiente. Eso es exactamente Sashimi: una variante del cascada donde las fases se solapan deliberadamente para ganar tiempo, manteniendo la secuencia general pero permitiendo que una fase comience antes de que la anterior esté 100% cerrada. La naturaleza secuencial del proceso se preserva —el Diseño no comienza antes del Estudio de factibilidad, sino mientras este se finaliza— lo que lo diferencia de los modelos iterativos puros.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall prohíbe explícitamente el solapamiento de fases: cada una debe estar completamente cerrada y documentada antes de que comience la siguiente. Silvia dice literalmente "las fases no pueden esperar a que la anterior esté 100% cerrada". Esa declaración es la negación directa del principio fundamental del Pure Waterfall. Aplicarlo forzaría a Tarjeta Omega a incumplir la fecha de lanzamiento.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix implica ausencia de fases, análisis y planificación. Tarjeta Omega tiene un diagnóstico cerrado, evaluación de alternativas en curso y un equipo de arquitectura trabajando en la estructura del sistema. Hay metodología, documentación y planificación explícita. Nada en el enunciado sugiere que estén codificando sin análisis previo.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral gestiona riesgos iterativamente en grandes ciclos donde en cada vuelta se evalúan alternativas y riesgos antes de avanzar. El problema de Tarjeta Omega no es el riesgo sino el tiempo: no necesitan iterar para gestionar incertidumbre, necesitan solapar fases para llegar a la fecha. La Espiral añadiría ciclos de análisis de riesgo que consumirían tiempo valioso sin resolver el problema de los plazos.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos agrega una etapa inicial de mitigación de riesgos antes de las fases formales. En Tarjeta Omega no se menciona ningún riesgo técnico crítico que justifique una etapa previa de pruebas de concepto. El problema es de gestión de tiempo y paralelismo de equipos, no de riesgos técnicos desconocidos.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo construye versiones del sistema que evolucionan con feedback del usuario cuando los requisitos son inciertos. En Tarjeta Omega los requisitos surgieron del Diagnóstico y las alternativas están siendo evaluadas con criterios formales. No hay incertidumbre de requisitos que justifique prototipos iterativos. Además, con fecha de lanzamiento en siete meses, el overhead de iteraciones de prototipado es contraproducente.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable construye algo para explorar y descartar. Tarjeta Omega está evaluando alternativas con criterios económicos, técnicos y legales para elegir una y comprometerse con ella. No hay nada exploratorio ni descartable en su proceso: están tomando decisiones formales sobre la solución definitiva.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil trabaja con sprints que producen incrementos funcionales del software. El equipo de arquitectura está trabajando en la estructura general del sistema mientras el equipo de negocio termina de elegir la alternativa: eso es diseño arquitectónico de alto nivel, no sprints de desarrollo funcional. Ágil también implicaría un backlog y ceremonias que no se mencionan. El solapamiento de fases en Sashimi es diferente a la dinámica iterativa corta de Ágil.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Estudio de factibilidad', correct: true,  feedback: 'El diagnóstico está cerrado y ahora se están evaluando tres alternativas de solución con criterios económicos, técnicos y legales para seleccionar la más apropiada. Eso es exactamente el Estudio de factibilidad: evaluar las alternativas originadas en el Diagnóstico y seleccionar el "producto solución", que puede incluir desarrollo de software, adquisición de hardware, tercerización o capacitación según el caso. El hecho de que en paralelo el equipo de arquitectura haya comenzado el Diseño no cambia que la etapa dominante sigue siendo la elección de la alternativa.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento, el Relevamiento y el Diagnóstico ya están todos completados. El cliente lo confirma explícitamente: "el diagnóstico está cerrado". El Reconocimiento fue la primera reunión con el cliente, hace semanas o meses. Volver al Reconocimiento sería retroceder tres etapas.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento construye el modelo de realidad. Para haber llegado al Diagnóstico cerrado que menciona Silvia, el Relevamiento necesariamente ya fue completado. El proceso lógico es Relevamiento → Diagnóstico → Estudio de factibilidad, y están en el tercer paso.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico está explícitamente cerrado. El enunciado lo dice sin ambigüedad: "el diagnóstico está cerrado". Insistir en que todavía están en Diagnóstico sería ignorar la información más directa del enunciado.' },
          { label: 'Diseño',                  correct: false, feedback: 'El equipo de arquitectura comenzó a trabajar en la estructura del sistema, lo que podría sugerir Diseño. Sin embargo, la actividad principal y la decisión crítica que está ocurriendo es la elección de la alternativa de solución, que corresponde al Estudio de factibilidad. El Diseño es el solapamiento que Sashimi permite, pero la etapa dominante es el Estudio de factibilidad porque aún no se tomó la decisión sobre qué solución implementar.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo construye lo que fue diseñado. El Diseño ni siquiera está cerrado todavía: está empezando en paralelo con el Estudio de factibilidad. El Desarrollo está a dos etapas de distancia mínimo del momento actual.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba requiere que el desarrollo esté completado. No hay nada desarrollado que pueda testearse en este punto. La Prueba está a tres etapas de distancia.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala la solución desarrollada y probada. Están evaluando alternativas: la solución ni siquiera fue elegida todavía, mucho menos desarrollada ni probada.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento aplica a sistemas en producción. No hay ningún sistema en producción ni cerca de estarlo. Están en la mitad del proceso de análisis y definición de la solución.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución planifica la baja de un sistema existente. En este momento están eligiendo qué construir: la Sustitución del sistema anterior (si existe alguno) ocurrirá al final del proceso, cuando el nuevo sistema esté implementado y probado.' }
        ]
      }
    ]
  },

  /* ── NIVEL 5 ─────────────────────────────────────────────── */
  {
    id: 5,
    client: {
      name:   'Martín Cáceres',
      role:   'CTO — Aerolíneas del Centro',
      image:  'assets/images/nivel5.png',
      speech: 'Buenas tardes. Soy Martín Cáceres, CTO de Aerolíneas del Centro. Optamos por un modelo cascada pero con una variante. Antes de arrancar las fases formales, identificamos los dos riesgos más críticos del proyecto: la integración con los sistemas legacy de la ANAC y la latencia del check-in en tiempo real. Los atacamos con pruebas de concepto específicas durante seis semanas. Ya los resolvimos satisfactoriamente. Ahora el equipo está creando los cursogramas, la arquitectura de base de datos y los flujos del nuevo sistema de reservas.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida es el correcto para usar?',
        options: [
          { label: 'Cascada con reducción de riesgos', correct: true,  feedback: 'Martín describe con precisión el modelo: "modelo cascada pero con una variante", con una etapa previa donde se identificaron los dos riesgos más críticos —integración ANAC y latencia del check-in— y se atacaron con pruebas de concepto durante seis semanas antes de iniciar las fases formales. Una vez resueltos esos riesgos, el proyecto avanza secuencialmente como un cascada clásico. Eso es exactamente la Cascada con reducción de riesgos: mantiene la secuencialidad del cascada pero mitiga los riesgos más críticos al comienzo para no encontrarse con sorpresas en fases avanzadas donde el costo de corrección es mayor.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall no contempla ninguna etapa previa de gestión de riesgos. Avanza directamente de análisis a diseño sin pruebas de concepto iniciales. Martín describe explícitamente que hubo una etapa diferenciada de seis semanas para atacar riesgos antes de iniciar las fases formales. Esa etapa previa es lo que distingue este modelo del Pure Waterfall.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix carece de toda metodología. Aerolíneas del Centro tiene un proceso formal y documentado: identificación explícita de riesgos, pruebas de concepto planificadas y fases claramente delimitadas. La sofisticación metodológica que describe Martín es exactamente lo opuesto al Code and Fix.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral gestiona riesgos de forma continua en cada iteración durante todo el proyecto. La Cascada con reducción de riesgos los gestiona al inicio y luego avanza linealmente. Martín dice que los riesgos ya fueron resueltos y que ahora están en el Diseño: no hay más iteraciones de gestión de riesgos planificadas. Si fuera Espiral, estarían evaluando riesgos en cada fase, no solo al comienzo.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi trata del solapamiento de fases para ganar tiempo. Martín no menciona ningún solapamiento: habla de una etapa previa de reducción de riesgos seguida de fases que avanzan ordenadamente. El solapamiento de Sashimi y la reducción de riesgos inicial de este modelo son dos variantes completamente diferentes del cascada.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'Las pruebas de concepto realizadas por Aerolíneas del Centro fueron para validar integraciones técnicas específicas, no para explorar requisitos con los usuarios. El Prototipo evolutivo construye versiones del sistema que evolucionan hacia el producto final con feedback del usuario. Las pruebas de concepto técnicas de integración son componentes de la reducción de riesgos, no prototipos que evolucionarán.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable explora requisitos inciertos construyendo algo que se descarta. Las pruebas de concepto de Aerolíneas del Centro no exploraban qué necesitaba el usuario: validaban si era técnicamente posible integrar los sistemas legacy de la ANAC y lograr la latencia requerida. Son pruebas técnicas de viabilidad, no prototipos de exploración de requisitos.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil trabaja con sprints iterativos, backlog y entregas incrementales de software funcional. Aerolíneas del Centro está en la fase de Diseño (cursogramas, arquitectura, flujos) después de una etapa inicial de reducción de riesgos. No hay sprints, no hay backlog y no hay entregas incrementales. El proceso es lineal y secuencial, lo que es incompatible con la dinámica iterativa de Ágil.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Diseño',                  correct: true,  feedback: 'El equipo está creando cursogramas, arquitectura de base de datos y flujos del nuevo sistema de reservas. El Diseño involucra exactamente eso: la creación del modelo de diseño-solución basado en el modelo de realidad construido y la solución elegida, incorporando las limitaciones tecnológicas propias de esa solución. Los cursogramas, la arquitectura de datos y los flujos de proceso son artefactos típicos de la etapa de Diseño, que garantiza que la Implementación posterior será más fácil, confiable y mantenible.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento fue el primer contacto con la organización. Para haber llegado al Diseño se necesitaron Reconocimiento, Relevamiento, Diagnóstico y Estudio de factibilidad completados. Volver al Reconocimiento sería retroceder cinco etapas.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento construyó el modelo de realidad. Ya fue completado: sin él no existiría el diagnóstico ni el estudio de factibilidad que llevaron a definir el nuevo sistema de reservas. No hay nada que relevar en este punto.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico identificó los problemas y las causas raíz que justifican el nuevo sistema de reservas. Ya está completado. Las pruebas de concepto iniciales y el Diseño actual son etapas posteriores al Diagnóstico.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad eligió la solución a implementar. Ya está completado: si no lo estuviera, no habría una solución definida sobre la cual diseñar la arquitectura de base de datos y los cursogramas.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo construye lo que fue diseñado. El equipo aún está creando los artefactos del Diseño: cursogramas, arquitectura, flujos. El código se escribe después de que el diseño esté suficientemente definido y aprobado. Confundir Diseño con Desarrollo es un error frecuente: diseñar la arquitectura de base de datos no es lo mismo que implementarla.' },
          { label: 'Prueba',                  correct: false, feedback: 'Las pruebas de concepto realizadas en la fase de reducción de riesgos no son la Prueba formal de la metodología. La Prueba formal del sistema ocurrirá después del Desarrollo, cuando el sistema completo esté construido. Están dos etapas antes de la Prueba formal.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala la solución desarrollada y probada. Todavía están diseñando: el Diseño → Desarrollo → Prueba deben completarse antes de poder implementar. Están a tres etapas de distancia.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento aplica a sistemas en producción. Este sistema no existe todavía: está siendo diseñado. El Mantenimiento es la etapa final del ciclo de vida, años por delante del momento actual.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución da de baja el sistema existente cuando el nuevo está listo. Para llegar a la Sustitución todavía faltan Desarrollo, Prueba e Implementación del nuevo sistema. Además, la decisión de sustituir el sistema anterior forma parte del Estudio de factibilidad, que ya ocurrió.' }
        ]
      }
    ]
  },

  /* ── NIVEL 6 ─────────────────────────────────────────────── */
  {
    id: 6,
    client: {
      name:   'Camila Rossi',
      role:   'Product Manager — MedApp S.R.L.',
      image:  'assets/images/nivel6.png',
      speech: 'Hola, soy Camila Rossi, Product Manager de MedApp. Desarrollamos una app de gestión de turnos médicos. Empezamos hace tres años con una versión muy básica que mostramos a los primeros médicos y pacientes. Incorporamos su feedback directamente sobre esa versión, y fuimos mejorando la app de manera continua. El producto actual tiene tres años de iteraciones encima de esa primera versión: nunca descartamos nada, todo creció sobre lo mismo. Ahora el equipo está programando el módulo de telemedicina e integrándolo a lo que ya existe.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida describe cómo fue construido el sistema?',
        options: [
          { label: 'Prototipo evolutivo',              correct: true,  feedback: 'MedApp comenzó con una versión básica funcional que fue mostrada a usuarios reales —médicos y pacientes— y mejorada con su feedback de manera continua durante tres años. Nunca se descartó nada: todo el crecimiento ocurrió sobre la misma base original. Eso es exactamente el Prototipo evolutivo: el prototipo inicial no se descarta sino que evoluciona directamente hacia el producto final a través de iteraciones con feedback del usuario. La versión básica original era el primer prototipo; el producto actual con tres años de iteraciones es ese mismo prototipo convertido en sistema maduro.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall define todos los requisitos al inicio y los congela antes de comenzar el diseño. MedApp empezó con una versión básica sin requisitos definidos en su totalidad y fue incorporando funcionalidades a medida que los usuarios daban feedback. Eso es exactamente lo contrario al principio del Pure Waterfall, que no contempla ciclos de feedback ni iteraciones sobre el sistema.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix codifica sin análisis y corrige reactivamente los errores. MedApp tiene una metodología deliberada de mostrar versiones a usuarios y mejorar con feedback: hay intencionalidad exploratoria y ciclos planificados de retroalimentación. El Code and Fix no tiene esa lógica orientada al usuario ni esa estrategia de refinamiento progresivo; es simplemente ausencia de proceso.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral se caracteriza por la gestión formal e iterativa de riesgos técnicos. Si bien tiene iteraciones, cada ciclo de la Espiral incluye un análisis explícito de riesgos y alternativas antes de avanzar. MedApp no describe gestión de riesgos en sus iteraciones: describe incorporación de feedback de usuarios para mejorar la app. El motor de las iteraciones es el aprendizaje del usuario, no la gestión del riesgo técnico.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi solapa fases del cascada para ganar tiempo. MedApp no trabaja con fases solapadas: trabaja con iteraciones sobre el mismo producto durante tres años. El solapamiento temporal de fases de Sashimi es estructuralmente diferente a las iteraciones de feedback continuo del Prototipo evolutivo.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos tiene una etapa inicial de mitigación de riesgos seguida de fases lineales. MedApp no tuvo ninguna etapa de reducción de riesgos al inicio ni avanza de forma lineal: iteró durante tres años sobre el mismo producto con feedback de usuarios. El modelo de MedApp es inherentemente no lineal e iterativo, lo opuesto al cascada en cualquiera de sus variantes.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'En el Prototipo desechable la versión inicial se construye para aprender y se descarta antes de construir el sistema real desde cero. Camila dice explícitamente "nunca descartamos nada, todo creció sobre lo mismo". La diferencia entre Prototipo evolutivo y desechable es precisamente esa: si el prototipo se descarta o evoluciona. MedApp evolucionó, no descartó.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'La Metodología ágil tiene prácticas específicas y estructuradas: sprints con duración fija, backlog priorizado, Definition of Done, ceremonias (stand-up, retrospectiva, revisión). El Prototipo evolutivo y Ágil pueden parecer similares porque ambos son iterativos, pero son distintos: Ágil produce incrementos de software funcional en sprints cortos y formales; el Prototipo evolutivo construye versiones del sistema que evolucionan con feedback sin necesariamente tener la estructura formal de Ágil. Camila no menciona ninguna de las prácticas definitorias de Ágil.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Desarrollo',              correct: true,  feedback: 'El equipo está programando el módulo de telemedicina e integrándolo al sistema existente. Programar e integrar un nuevo módulo es construcción de software: eso es el Desarrollo. En esta etapa se genera el código, se redactan manuales de procedimiento y se obtienen todos los elementos necesarios para llevar adelante el nuevo componente del sistema. El hecho de que sea un módulo nuevo dentro de un sistema existente no cambia la naturaleza de la etapa: se está construyendo.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El sistema tiene tres años de historia y está en producción con usuarios reales. El Reconocimiento es la primera aproximación a la organización. MedApp ya pasó por todas las etapas iniciales hace años. Decir que están en Reconocimiento cuando hay un equipo programando un módulo de telemedicina es cronológicamente imposible.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento mapea procesos existentes para construir el modelo de realidad. El equipo está programando activamente, no entrevistando operadores ni documentando procesos. El Relevamiento es una actividad analítica previa al diseño, no concurrente con el desarrollo de código.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico analiza el modelo de realidad para identificar problemas. Están construyendo una funcionalidad nueva —telemedicina— que fue previamente definida como necesidad. No están diagnosticando problemas: están ejecutando el desarrollo de algo ya diseñado. El Diagnóstico es una etapa analítica, no constructiva.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evalúa alternativas de solución. La decisión de agregar telemedicina y cómo implementarla ya fue tomada: el equipo está programándola. El Estudio de factibilidad ya ocurrió en algún momento anterior cuando se decidió que la telemedicina era la siguiente funcionalidad a desarrollar.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño define la arquitectura y los flujos del módulo. Si el equipo ya está programando, el diseño ya fue completado o al menos suficientemente definido para comenzar el desarrollo. El verbo dominante en el enunciado es "está programando", lo que indica que la etapa principal es el Desarrollo.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba ocurre después del Desarrollo para detectar fallas antes de implementar. El módulo de telemedicina todavía se está programando: no hay un componente terminado que pueda someterse a pruebas formales de caja negra, caja blanca o integración.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala en la organización lo que fue desarrollado y probado. El módulo de telemedicina está en pleno desarrollo: no está terminado, no fue probado y no está listo para ser implementado en producción.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento aplica a partes del sistema ya en producción. El módulo de telemedicina es nuevo y está siendo construido: no existe en producción todavía. El resto de la app sí puede estar en Mantenimiento, pero la etapa actual del proyecto en cuestión es el Desarrollo del módulo nuevo.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución da de baja un sistema existente para reemplazarlo. Se está agregando un módulo nuevo a un sistema exitoso: no hay ninguna sustitución planificada. El sistema de MedApp continúa operando; se le está sumando funcionalidad.' }
        ]
      }
    ]
  },

  /* ── NIVEL 7 ─────────────────────────────────────────────── */
  {
    id: 7,
    client: {
      name:   'Santiago Orellana',
      role:   'Líder de QA — FinCore S.A.',
      image:  'assets/images/nivel7.png',
      speech: 'Hola, soy Santiago Orellana, líder de QA de FinCore S.A. Trabajamos con sprints de tres semanas con daily stand-ups, retrospectivas al final de cada iteración y un backlog priorizado por el Product Owner. Esta semana el equipo de QA está ejecutando pruebas de caja negra y de caja blanca sobre el módulo de conciliación bancaria que el equipo de desarrollo entregó hace dos días. Tenemos casos de prueba documentados. Si algo falla, el módulo vuelve a desarrollo antes de avanzar al siguiente sprint.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida es el correcto para usar?',
        options: [
          { label: 'Metodología ágil',                 correct: true,  feedback: 'El enunciado enumera con precisión las características definitorias de la Metodología ágil: sprints de duración fija (tres semanas), daily stand-ups, retrospectivas al final de cada iteración, backlog priorizado por el Product Owner, y entrega incremental de módulos al equipo de QA al cierre de cada sprint. No hay ambigüedad posible: FinCore implementa Ágil con todas sus ceremonias y artefactos. La dinámica de entrega–prueba–retroalimentación dentro de un sprint es el corazón del proceso ágil de desarrollo de software.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall tiene una única fase de Prueba al final del proyecto, después de que todo el sistema está desarrollado. En FinCore, las pruebas ocurren dentro de cada sprint de tres semanas, sobre módulos individuales, con retroalimentación inmediata al equipo de desarrollo. Esa dinámica iterativa y continua es estructuralmente incompatible con el Pure Waterfall, que no contempla ciclos cortos de desarrollo–prueba dentro del proyecto.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix carece de planificación, documentación de casos de prueba y roles definidos. FinCore tiene un Product Owner, un backlog priorizado, un equipo de QA con casos de prueba documentados y ceremonias formales. La estructura y el rigor de su proceso son lo opuesto al Code and Fix, que reactivamente corrige errores sin planificación.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral trabaja en grandes ciclos iterativos con análisis formal de riesgos en cada vuelta. FinCore trabaja en sprints de tres semanas con foco en desarrollo y prueba funcional, no en análisis de riesgos iterativo. Los sprints de Ágil y los ciclos de la Espiral son iterativos pero con dinámicas, duraciones y objetivos muy diferentes.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi solapa fases del cascada a nivel de proyecto. FinCore no tiene fases solapadas: tiene sprints cortos donde desarrollo y prueba ocurren en ciclos repetitivos como parte de la misma dinámica iterativa. Sashimi sigue siendo un modelo de una sola pasada con fases largas; Ágil tiene múltiples pasadas cortas intencionales.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos tiene una etapa inicial de mitigación de riesgos y luego avanza linealmente. FinCore está en un sprint activo con daily stand-ups y retrospectivas: no hay ningún punto del proceso que se asemeje a una etapa previa de reducción de riesgos seguida de fases lineales. Todo su proceso es iterativo y continuo.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo construye versiones del sistema que evolucionan con feedback del usuario. Si bien puede parecer similar a Ágil porque ambos son iterativos, el Prototipo evolutivo no tiene sprints, backlog, Product Owner ni ceremonias formales. FinCore tiene todas esas prácticas: su proceso es Ágil, no prototipado evolutivo.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable construye algo para explorar y descartar. El módulo de conciliación bancaria es código de producción con casos de prueba documentados y un proceso formal de revisión. No hay nada exploratorio ni descartable en este proceso: es desarrollo formal de software con control de calidad integrado.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Prueba',                  correct: true,  feedback: 'El equipo de QA está ejecutando pruebas de caja negra y caja blanca sobre el módulo de conciliación bancaria ya desarrollado, con casos de prueba documentados, buscando detectar la mayor cantidad de fallas posibles antes de que el módulo avance al siguiente sprint. La caja negra valida entradas y salidas sin intervenir la transformación interna; la caja blanca analiza los pasos que transforman las entradas en salidas. Ambas son técnicas definitorias de la etapa de Prueba. El objetivo explícito es encontrar fallas y corregirlas antes de avanzar.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento es el primer contacto con la organización. FinCore tiene un sistema en desarrollo activo con sprints, backlog y módulos siendo entregados. Están en pleno ciclo de desarrollo, a años de distancia del primer contacto con el cliente.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento mapea procesos existentes para construir el modelo de realidad. El equipo de QA está ejecutando pruebas técnicas sobre código ya desarrollado. No hay entrevistas, cursogramas ni documentación de procesos ocurriendo en este momento.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico identifica problemas organizacionales y sus causas raíz basándose en el modelo de realidad. En este contexto el equipo está testeando código, no analizando problemas de negocio. Son actividades completamente distintas: el Diagnóstico es previo al Estudio de factibilidad; las pruebas son posteriores al Desarrollo.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evalúa alternativas de solución. Eso ocurrió al comienzo del proyecto cuando se decidió qué construir y cómo. En este momento el módulo ya fue desarrollado y está siendo probado: la decisión sobre qué construir fue tomada hace tiempo.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño define la arquitectura y los flujos del sistema. El módulo de conciliación ya fue desarrollado y entregado al equipo de QA hace dos días: el Diseño fue completado antes del Desarrollo. No se puede probar algo que todavía no fue diseñado ni construido.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo del módulo de conciliación ya finalizó: fue entregado al equipo de QA hace dos días. Si el equipo de QA está actuando sobre él, significa que el equipo de desarrollo ya terminó su trabajo en ese módulo. Si algo falla en las pruebas, el módulo vuelve a Desarrollo, pero en este momento la etapa activa es la Prueba.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala el módulo en producción. Para llegar ahí, primero debe pasar las pruebas. El módulo todavía puede volver a Desarrollo si las pruebas detectan fallas. No está listo para implementar.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento aplica a módulos en producción. Este módulo ni siquiera pasó las pruebas todavía. Está lejos de estar en producción y mucho más lejos del Mantenimiento.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución da de baja un sistema existente. El módulo de conciliación es nuevo dentro del sistema de FinCore. No hay nada que sustituir en este sprint; se está construyendo funcionalidad nueva.' }
        ]
      }
    ]
  },

  /* ── NIVEL 8 ─────────────────────────────────────────────── */
  {
    id: 8,
    client: {
      name:   'Valeria Morán',
      role:   'CTO — QuickFood S.A.',
      image:  'assets/images/nivel8.png',
      speech: 'Buenas tardes. Soy Valeria Morán, CTO de QuickFood S.A. Hace un año construimos una demo no funcional de nuestra app para mostrar en una feria de emprendedores. Esa demo fue únicamente para entender qué buscaban los usuarios: nunca iba a ser el sistema real. Con ese aprendizaje diseñamos y construimos el sistema real desde cero durante ocho meses. Fue probado exhaustivamente con todo nuestro equipo de QA. Ahora estamos instalando el nuevo sistema en los 50 locales del país con capacitación completa a todos los empleados, y corriendo el sistema viejo en paralelo durante 30 días para generar confianza en la transición.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida describe cómo fue construido el sistema?',
        options: [
          { label: 'Prototipo desechable',             correct: true,  feedback: 'La demo construida para la feria fue explícitamente no funcional, construida con el único propósito de recolectar feedback de usuarios, y fue descartada después de ese aprendizaje. El sistema real fue construido desde cero con base en lo aprendido. Eso es exactamente el Prototipo desechable: se construye algo para aprender qué necesita el usuario, se descarta, y el sistema definitivo se desarrolla por separado con esa información. La distinción clave es que la demo y el sistema real son dos artefactos completamente independientes.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall no contempla la construcción de una demo exploratoria previa. Define los requisitos al inicio mediante análisis formal y avanza secuencialmente. QuickFood construyó una demo para descubrir qué necesitaban los usuarios antes de definir los requisitos del sistema real: eso es incompatible con la premisa del Pure Waterfall de que los requisitos se conocen desde el inicio.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix carece de metodología. QuickFood tuvo un proceso deliberado de dos fases: primero una demo de exploración, luego ocho meses de construcción formal con pruebas exhaustivas de QA. Hay documentación, planificación y fases definidas. Nada en el enunciado sugiere desarrollo sin análisis ni corrección reactiva de errores.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral gestiona riesgos iterativamente en grandes ciclos formales. QuickFood no describe gestión de riesgos: describe exploración de requisitos mediante una demo y luego construcción del sistema real. El motor de su proceso fue la incertidumbre sobre los requisitos, no el riesgo técnico. La Espiral y el Prototipo desechable responden a problemas diferentes.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi solapa fases del cascada. QuickFood no tiene fases solapadas: tiene dos etapas claramente diferenciadas y secuenciales: demo exploratoria primero, sistema real después. No hay ningún solapamiento entre la demo y el desarrollo del sistema real.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos ataca riesgos técnicos al inicio con pruebas de concepto. La demo de QuickFood no fue una prueba de concepto técnica: fue una exploración de qué necesitaban los usuarios. Son propósitos diferentes: los riesgos técnicos son de implementación; la incertidumbre de requisitos es sobre qué construir. El Prototipo desechable resuelve incertidumbre de requisitos, no riesgo técnico.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'En el Prototipo evolutivo, el prototipo original evoluciona hacia el sistema final sin ser descartado. Valeria dice explícitamente que la demo era no funcional, nunca iba a ser el sistema real, y el sistema fue construido desde cero con base en lo aprendido. Hay dos artefactos distintos: la demo descartada y el sistema real. Eso es Prototipo desechable, no evolutivo.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil produce incrementos de software funcional en sprints. La demo de QuickFood fue no funcional: no fue un sprint de Ágil. Ágil no contempla construir algo que se descarta antes de empezar el sistema real. El proceso de QuickFood fue secuencial: exploración → construcción → prueba → implementación, con una demo descartable como paso previo.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Implementación',          correct: true,  feedback: 'El sistema fue desarrollado durante ocho meses y probado exhaustivamente por el equipo de QA. Ahora se está instalando en los 50 locales del país con capacitación completa y corriendo el sistema viejo en paralelo durante 30 días. Eso es exactamente la Implementación: la fase dedicada a la instalación de la propuesta desarrollada y probada en la organización. El funcionamiento en paralelo de ambos sistemas es una estrategia clásica de la Implementación para lograr la adaptación paulatina y generar la confianza necesaria para incorporar la nueva solución.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento fue el primer contacto con la organización, hace más de un año. Para estar instalando el sistema en 50 locales se necesitaron Relevamiento, Diagnóstico, Estudio de factibilidad, Diseño, Desarrollo y Prueba completados. El Reconocimiento está a años de distancia del momento actual.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento mapea procesos existentes. Eso ocurrió antes de construir el sistema real. Ahora el sistema está terminado, probado e instalándose en locales. No hay procesos que relevar en este punto.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico identifica problemas y causas raíz. Ya fue realizado al inicio del proyecto, antes de construir el sistema real. Están instalando una solución terminada: no hay nada que diagnosticar.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad eligió la solución. Ya ocurrió cuando se decidió construir el sistema real después de la demo. La solución ya fue construida y probada; no hay alternativas que evaluar.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño definió la arquitectura del sistema real. Ya fue completado durante los ocho meses de construcción, antes del Desarrollo. Un sistema no puede estar instalándose en 50 locales si todavía está siendo diseñado.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo ya finalizó. Valeria lo dice explícitamente: construyeron el sistema real durante ocho meses. Ahora lo están instalando. El Desarrollo es una etapa pasada, no presente.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba ya fue completada exhaustivamente por el equipo de QA. Precisamente porque las pruebas están cerradas es que ahora pueden instalarlo en producción. Si todavía hubiera pruebas en curso, no estarían instalando el sistema en los locales.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento sostiene el sistema una vez que está en producción y operando. El sistema está en proceso de instalación en los locales: todavía no está en producción estable. El Mantenimiento comenzará después de que la Implementación termine y el sistema esté funcionando en todos los locales.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución da de baja definitivamente el sistema anterior. Correr ambos sistemas en paralelo durante 30 días es una estrategia de la Implementación para facilitar la transición, no la Sustitución en sí. La Sustitución ocurrirá cuando al finalizar los 30 días den de baja definitivamente el sistema viejo.' }
        ]
      }
    ]
  },

  /* ── NIVEL 9 ─────────────────────────────────────────────── */
  {
    id: 9,
    client: {
      name:   'Andrea Figueroa',
      role:   'Directora de TI — Banco Federal S.A.',
      image:  'assets/images/nivel9.png',
      speech: 'Hola, soy Andrea Figueroa, Directora de TI de Banco Federal S.A. Tenemos un sistema core bancario en producción hace ocho años, construido con un proceso iterativo de gestión de riesgos muy riguroso que implicó tres años de desarrollo. Está funcionando bien en general, pero usuarios del área de préstamos detectaron que el módulo de liquidación calcula incorrectamente los intereses en ciertos casos de cuotas variables. El error no fue detectado en las pruebas originales. El equipo está corrigiendo ese error específico con un análisis de impacto formal previo para no introducir nuevos problemas.'
    },
    questions: [
      {
        text: '¿Qué ciclo de vida describe cómo fue construido el sistema original?',
        options: [
          { label: 'Spiral',                           correct: true,  feedback: 'Andrea describe que el sistema core fue construido con un proceso iterativo de gestión de riesgos muy riguroso que tomó tres años. Esa descripción es definitoria de la Espiral: iteraciones formales donde en cada ciclo se evalúan riesgos, se analizan alternativas y se avanza solo cuando los riesgos están mitigados. El hecho de que ahora el equipo realice un análisis de impacto formal previo a la corrección también es coherente con la Espiral: la lógica de evaluar riesgos antes de actuar se mantiene en las correcciones post-implementación.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall desarrolla el sistema en una sola pasada lineal. Un proceso que implicó "tres años de desarrollo iterativo con gestión de riesgos rigurosa" no es un Pure Waterfall, que no tiene iteraciones ni ciclos explícitos de gestión de riesgos. El Pure Waterfall tampoco contempla la revisión de riesgos antes de aplicar correcciones en mantenimiento.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix carece de planificación y proceso. Tres años de desarrollo iterativo riguroso con gestión de riesgos es todo lo contrario al Code and Fix. Además, el equipo actualmente realiza un análisis de impacto formal antes de corregir el error: eso implica proceso, metodología y consciencia del riesgo. El Code and Fix corrige reactivamente sin análisis previo.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi es una variante del cascada con fases solapadas para ganar tiempo. Un proceso de tres años con iteraciones y gestión de riesgos formales no es Sashimi. Sashimi es esencialmente un cascada acelerado; no tiene iteraciones formales de evaluación de riesgos como las que describe Andrea.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos tiene una etapa inicial de mitigación de riesgos y luego avanza linealmente. El proceso descrito por Andrea tiene gestión de riesgos iterativa durante los tres años de desarrollo, no solo al inicio. En Cascada con reducción de riesgos los riesgos se atacan una vez al comienzo; en la Espiral se gestionan en cada iteración durante todo el proyecto.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo construye versiones del sistema que evolucionan con feedback del usuario. Un sistema core bancario no se construye explorando qué necesitan los usuarios con versiones iterativas: se construye con requisitos formales, controles regulatorios y gestión rigurosa de riesgos. El motor de las iteraciones en la Espiral es el riesgo; en el Prototipo evolutivo es el feedback del usuario.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable construye algo para explorar y descartar. Un sistema core bancario de ocho años en producción no fue construido como un prototipo exploratorio. Fue desarrollado formalmente con la intención explícita de ser el sistema definitivo.' },
          { label: 'Metodología ágil',                 correct: false, feedback: 'Ágil trabaja con sprints cortos y entregas incrementales de software funcional. Un proceso bancario de tres años con gestión de riesgos rigurosa no encaja en la dinámica de sprints de dos o tres semanas de Ágil. Además, los sistemas core bancarios requieren validación regulatoria formal que Ágil no garantiza estructuralmente. Andrea describe iteraciones de gestión de riesgos, no sprints de entrega de software.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Mantenimiento',           correct: true,  feedback: 'El sistema lleva ocho años en producción y se está corrigiendo un error que no fue detectado en las pruebas originales. Eso corresponde exactamente a las acciones correctivas del Mantenimiento: corregir errores que no fueron detectados en la etapa de Prueba formal. El objetivo del Mantenimiento es sostener la solución como viable en el tiempo, asegurar la validez del producto desarrollado y evolucionar el producto de la mano de las necesidades de sus usuarios. El análisis de impacto formal previo a la corrección es una práctica madura de Mantenimiento en sistemas críticos.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento fue el primer contacto con la organización hace más de ocho años. El sistema está en producción hace ocho años. Están en la etapa más tardía del ciclo de vida del sistema; el Reconocimiento está temporalmente a una distancia enorme.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento mapea procesos para construir el modelo de realidad antes de diseñar una solución. Están corrigiendo un bug en un sistema en producción con análisis de impacto técnico. Son actividades completamente distintas: el Relevamiento es organizacional y previo al desarrollo; la corrección de bugs es técnica y posterior a la implementación.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico identifica problemas organizacionales y sus causas raíz basándose en el modelo de realidad. El error en el módulo de liquidación es un defecto de software, no un problema organizacional. La corrección de defectos en sistemas en producción es Mantenimiento correctivo, no Diagnóstico metodológico.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evalúa alternativas de solución antes de construir el sistema. El sistema ya existe y está en producción hace ocho años. No hay alternativas que evaluar: hay un bug específico que corregir con análisis de impacto. Aplicar Estudio de factibilidad a una corrección de mantenimiento sería sobredimensionar completamente la respuesta al problema.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño crea el modelo de diseño-solución del sistema. El diseño del sistema core ya fue realizado hace más de ocho años. Una corrección puntual del módulo de liquidación puede requerir un micro-diseño local, pero la etapa del proyecto en su conjunto es Mantenimiento, no Diseño.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El Desarrollo construye el sistema por primera vez. El sistema ya existe y está en producción. Corregir un módulo específico sobre un sistema operativo es Mantenimiento correctivo, no Desarrollo. La diferencia conceptual es importante: el Desarrollo crea; el Mantenimiento sostiene y corrige.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba formal ocurrió antes de la Implementación del sistema hace ocho años. El error detectado ahora es precisamente uno que no fue capturado en esas pruebas originales. Que el equipo realice pruebas de regresión después de aplicar la corrección es parte del proceso de Mantenimiento, no la etapa de Prueba formal del sistema.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instaló el sistema en producción hace ocho años. No se está instalando nada nuevo: se está corrigiendo un defecto en un sistema ya operativo y estable. La Implementación es una etapa que ya ocurrió y no puede repetirse en este contexto.' },
          { label: 'Sustitución',             correct: false, feedback: 'La Sustitución da de baja el sistema para reemplazarlo. El sistema está funcionando bien en general: solo tiene un error específico en el módulo de liquidación. No hay ninguna decisión de sustituir el sistema; hay una decisión de corregir un defecto puntual, lo que es Mantenimiento correctivo.' }
        ]
      }
    ]
  },

  /* ── NIVEL 10 ────────────────────────────────────────────── */
  {
    id: 10,
    client: {
      name:   'Roberto Paz',
      role:   'Gerente de TI — Telecom Regional S.A.',
      image:  'assets/images/nivel10.png',
      speech: 'Buenos días. Soy Roberto Paz, Gerente de TI de Telecom Regional S.A. Nuestro sistema de gestión de abonados lleva 15 años en producción. El proveedor original quebró hace dos años, la tecnología es obsoleta y ya no podemos integrarlo con las nuevas plataformas de CRM y facturación. La decisión está tomada: vamos a reemplazarlo completamente. El plan es hacerlo por etapas para no cortar el servicio a los clientes: primero los abonados del interior, luego los del área metropolitana. Hay que migrar 2 millones de registros de clientes, convertir los procedimientos y garantizar la interconexión con los sistemas nuevos.'
    },
    questions: [
      {
        text: '¿Cuál ciclo de vida es el correcto para usar en la migración?',
        options: [
          { label: 'Metodología ágil',                 correct: true,  feedback: 'Una migración de 2 millones de registros por etapas geográficas —primero interior, luego área metropolitana— se gestiona idealmente con Ágil: cada sprint puede entregar un grupo de abonados migrados, verificados y funcionando en el nuevo sistema, permitiendo detectar problemas y corregirlos antes de avanzar a la siguiente etapa. Si algo falla en el primer grupo (interior), el impacto está acotado y el equipo puede adaptarse antes de migrar el área metropolitana. La naturaleza incremental y adaptativa de Ágil es perfecta para una sustitución por etapas donde los problemas imprevistos son inevitables y la capacidad de respuesta rápida es crítica.' },
          { label: 'Pure Waterfall',                   correct: false, feedback: 'El Pure Waterfall planificaría la migración completa de los 2 millones de registros desde el inicio y la ejecutaría como un único bloque secuencial. En una migración de esta escala, cualquier error detectado en una etapa avanzada implicaría revisar y rehacer trabajo ya completado a un costo altísimo. Además, el Pure Waterfall no permite adaptarse a problemas imprevistos que emerjan durante la migración del primer grupo de abonados antes de avanzar al segundo.' },
          { label: 'Code and Fix',                     correct: false, feedback: 'El Code and Fix es la ausencia de metodología: migrar 2 millones de registros de clientes, convertir procedimientos e interconectar sistemas sin planificación sería un desastre operativo y regulatorio. Una empresa de telecomunicaciones con regulaciones estrictas no puede migrar su base de abonados sin proceso formal, sin control de calidad y sin plan de contingencia.' },
          { label: 'Spiral',                           correct: false, feedback: 'La Espiral gestiona riesgos en iteraciones formales con análisis de alternativas en cada ciclo. Los riesgos de esta migración son conocidos y manejables con planificación adecuada: no hay incertidumbre técnica de alto nivel que justifique los grandes ciclos formales de la Espiral. Ágil maneja los riesgos de manera más pragmática a través de iteraciones cortas con validación continua, lo que es más apropiado para una migración por etapas con grupos de usuarios bien definidos.' },
          { label: 'Sashimi',                          correct: false, feedback: 'Sashimi solapa fases del cascada para ganar tiempo. Una migración de sistemas en producción no es un proyecto de desarrollo de software con fases de análisis, diseño y desarrollo que puedan solaparse: es una operación de sustitución con etapas de migración de datos, conversión de procedimientos y validación. La dinámica de Sashimi no aplica a este tipo de operación.' },
          { label: 'Cascada con reducción de riesgos', correct: false, feedback: 'La Cascada con reducción de riesgos ataca riesgos técnicos específicos al inicio con pruebas de concepto y luego avanza linealmente. En una migración por etapas de 2 millones de registros, los problemas emergen durante la ejecución de cada etapa y requieren adaptación continua, no solo al inicio. La linealidad post-reducción de riesgos es insuficiente para una migración de esta complejidad.' },
          { label: 'Prototipo evolutivo',              correct: false, feedback: 'El Prototipo evolutivo construye versiones del sistema que evolucionan con feedback del usuario. El sistema nuevo ya existe o fue elegido en el Estudio de factibilidad: no se está construyendo explorando requisitos. Se está ejecutando la migración y sustitución de un sistema existente con datos reales de producción. No hay prototipo que evolucione: hay un plan de migración por etapas.' },
          { label: 'Prototipo desechable',             correct: false, feedback: 'El Prototipo desechable construye algo para explorar y descartar. Una migración de datos reales de 2 millones de clientes no es un experimento exploratorio: es una operación crítica con consecuencias directas para el servicio al cliente. No existe ningún concepto de prototipo descartable cuando se trabaja con datos de producción de abonados reales.' }
        ]
      },
      {
        text: '¿En qué etapa de la metodología de sistemas se encuentra?',
        options: [
          { label: 'Sustitución',             correct: true,  feedback: 'Roberto describe exactamente la Sustitución: la salida o cancelación de una solución implementada (el sistema de 15 años cuyo proveedor quebró) para reemplazarla por una nueva. La Sustitución incluye migraciones de datos, conversión de procedimientos e interconexión de sistemas informáticos, que son precisamente las tres actividades que Roberto menciona: migrar 2 millones de registros, convertir procedimientos y garantizar la interconexión con CRM y facturación. La ejecución por etapas es además una práctica recomendada de la Sustitución: planificarla con antelación y ejecutarla paulatinamente para minimizar el impacto en los usuarios.' },
          { label: 'Reconocimiento',          correct: false, feedback: 'El Reconocimiento fue el primer contacto con la organización, hace muchos años. El sistema que se va a sustituir lleva 15 años en producción. La decisión de reemplazarlo ya está tomada, el plan ya está definido y la ejecución está comenzando. El Reconocimiento está a décadas de distancia del momento actual del ciclo de vida del sistema.' },
          { label: 'Relevamiento',            correct: false, feedback: 'El Relevamiento mapea los procesos existentes para construir el modelo de realidad. Ya fue realizado hace mucho tiempo, cuando se construyó el sistema original y cuando se evaluó reemplazarlo. Ahora están ejecutando el reemplazo: no hay procesos que relevar. El Relevamiento es una etapa analítica previa al diseño, no una actividad durante la sustitución.' },
          { label: 'Diagnóstico',             correct: false, feedback: 'El Diagnóstico identifica los problemas y sus causas raíz. En este caso el diagnóstico ya fue realizado: el proveedor quebró, la tecnología es obsoleta y el sistema no puede integrarse con las nuevas plataformas. La decisión de sustituirlo ya está tomada con base en ese diagnóstico. No hay nada que diagnosticar ahora; hay una sustitución que ejecutar.' },
          { label: 'Estudio de factibilidad', correct: false, feedback: 'El Estudio de factibilidad evaluó las alternativas y eligió la Sustitución como solución. "La decisión está tomada: vamos a reemplazarlo completamente." Eso indica que el Estudio de factibilidad ya fue completado. Ahora están ejecutando la solución elegida.' },
          { label: 'Diseño',                  correct: false, feedback: 'El Diseño del nuevo sistema ya fue completado antes de iniciar la migración. Para poder planificar la migración por etapas de 2 millones de registros con conversión de procedimientos e interconexión de sistemas, el nuevo sistema ya debe estar diseñado. El foco ahora no es diseñar sino ejecutar la sustitución del viejo sistema.' },
          { label: 'Desarrollo',              correct: false, feedback: 'El sistema nuevo ya fue desarrollado o fue adquirido como producto de mercado. Para estar ejecutando la migración de producción, el sistema de destino debe existir y estar listo para recibir los datos. El Desarrollo es una etapa previa a la Sustitución.' },
          { label: 'Prueba',                  correct: false, feedback: 'La Prueba del nuevo sistema ya fue realizada antes de iniciar la migración en producción. Para migrar registros reales de 2 millones de abonados a un sistema nuevo, ese sistema tuvo que haber sido probado exhaustivamente primero. Migrar datos reales a un sistema no testeado sería imprudente e inaceptable en telecomunicaciones.' },
          { label: 'Implementación',          correct: false, feedback: 'La Implementación instala una solución nueva en la organización. La Sustitución va más allá: implica también la baja definitiva del sistema existente. En la Implementación el sistema viejo puede seguir existiendo; en la Sustitución se planifica y ejecuta su salida definitiva. Roberto no está implementando algo nuevo en paralelo al viejo: está sustituyendo el viejo por el nuevo, con migración de datos y conversión de procedimientos incluidas.' },
          { label: 'Mantenimiento',           correct: false, feedback: 'El Mantenimiento sostiene un sistema en producción para que siga siendo viable. El sistema viejo ya no puede mantenerse viable: el proveedor quebró, la tecnología es obsoleta y no admite nuevas integraciones. La decisión explícita es reemplazarlo, no mantenerlo. El Mantenimiento fue la etapa que precedió a la decisión de sustituir; ahora esa decisión ya está tomada y se está ejecutando.' }
        ]
      }
    ]
  },

  // ── Para agregar el nivel 3, copiá el bloque de arriba y completalo ──

];


/* ═══════════════════════════════════════════════════════════════
   MOTOR DEL JUEGO — no necesitás modificar nada de aquí abajo
   ═══════════════════════════════════════════════════════════════ */

/* ─── State ──────────────────────────────────────────────────── */
let selectedCharacter    = null;
let currentLevelIndex    = 0;
let currentQuestionIndex = 0;
let score                = 0;
let correctCount         = 0;
let totalQuestions       = 0;

/* ─── Helpers ────────────────────────────────────────────────── */
function $(id) { return document.getElementById(id); }

function showScreen(fromId, toId, label) {
  const from = $(fromId);
  const to   = $(toId);
  from.classList.add('fade-out');
  setTimeout(() => {
    from.style.display = 'none';
    to.style.display   = 'flex';
    to.style.flexDirection = 'column';
    to.classList.add('fade-in');
    if (label) $('titlebar-label').textContent = label;
  }, 300);
}

/* ─── Intro → Select ─────────────────────────────────────────── */
$('btn-continue').addEventListener('click', () => {
  showScreen('screen-intro', 'screen-select', 'analyst_desk.exe — selección de analista');
});

/* ─── Character selection ────────────────────────────────────── */
function selectCharacter(name) {
  document.querySelectorAll('.character-card').forEach(c => c.classList.remove('selected'));
  $('card-' + name).classList.add('selected');
  selectedCharacter = name;
  const btn = $('btn-start');
  btn.disabled  = false;
  btn.className = 'btn btn-enabled';
  const display = name.charAt(0).toUpperCase() + name.slice(1);
  $('hint-text').textContent = `// analista seleccionado: ${display}`;
}

/* ─── Select → Level ─────────────────────────────────────────── */
function startGame() {
  if (!selectedCharacter) return;
  currentLevelIndex    = 0;
  score                = 0;
  correctCount         = 0;
  currentQuestionIndex = 0;
  loadLevel(currentLevelIndex);
  showScreen('screen-select', 'screen-level',
    `analyst_desk.exe — nivel_0${currentLevelIndex + 1}.case`);
}

/* ─── Render a level ─────────────────────────────────────────── */
function loadLevel(index) {
  const level      = LEVELS[index];
  currentQuestionIndex = 0;
  totalQuestions   = level.questions.length;

  // Client card
  $('client-image').src          = level.client.image;
  $('client-image').alt          = level.client.name;
  $('client-tag').textContent    = `Cliente · Nivel ${level.id}`;
  $('client-name').textContent   = level.client.name;
  $('client-role').textContent   = level.client.role;
  $('client-speech').textContent = `"${level.client.speech}"`;

  // Progress
  $('progress-fill').style.width = '0%';
  updateProgressLabel();

  // Render first question
  renderQuestion(0);
}

/* ─── Render a question ──────────────────────────────────────── */
function renderQuestion(qIndex) {
  const level    = LEVELS[currentLevelIndex];
  const question = level.questions[qIndex];

  const container = $('question-container');
  container.innerHTML = '';
  // Reflow trick to restart CSS animation
  container.classList.remove('fade-in');
  void container.offsetWidth;
  container.classList.add('fade-in');

  // Question text
  const qText = document.createElement('div');
  qText.className = 'question-text';
  qText.innerHTML = `<span class="question-num">Q${qIndex + 1}</span>${question.text}`;
  container.appendChild(qText);

  // Options list
  const optList = document.createElement('div');
  optList.className = 'options-list';
  optList.id = 'options-list';
  question.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-icon">◇</span>${opt.label}`;
    btn.addEventListener('click', () => handleAnswer(opt, btn, optList));
    optList.appendChild(btn);
  });
  container.appendChild(optList);

  // Feedback box
  const fb = document.createElement('div');
  fb.className    = 'feedback-box';
  fb.id           = 'feedback-box';
  fb.style.display = 'none';
  fb.innerHTML    = '<div class="feedback-header" id="fb-header"></div><div id="fb-text"></div>';
  container.appendChild(fb);

  // Next row
  const nextRow = document.createElement('div');
  nextRow.className = 'next-row';
  nextRow.id        = 'next-row';

  const chip = document.createElement('span');
  chip.className = 'score-chip';
  chip.id        = 'score-chip';

  const isLastQuestion = (qIndex === totalQuestions - 1);
  const isLastLevel    = (currentLevelIndex === LEVELS.length - 1);

  const nextBtn = document.createElement('button');
  nextBtn.className = 'btn btn-primary';
  if (!isLastQuestion) {
    nextBtn.innerHTML = 'Siguiente pregunta <span class="btn-arrow">→</span>';
    nextBtn.addEventListener('click', () => {
      currentQuestionIndex++;
      renderQuestion(currentQuestionIndex);
      updateProgressLabel();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  } else if (!isLastLevel) {
    nextBtn.innerHTML = 'Siguiente nivel <span class="btn-arrow">▶</span>';
    nextBtn.addEventListener('click', () => {
      currentLevelIndex++;
      loadLevel(currentLevelIndex);
      $('titlebar-label').textContent =
        `analyst_desk.exe — nivel_0${currentLevelIndex + 1}.case`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  } else {
    nextBtn.innerHTML = 'Ver resultados <span class="btn-arrow">▶</span>';
    nextBtn.addEventListener('click', showComplete);
  }

  nextRow.appendChild(chip);
  nextRow.appendChild(nextBtn);
  container.appendChild(nextRow);
}

/* ─── Handle answer ──────────────────────────────────────────── */
function handleAnswer(opt, clickedBtn, optList) {
  // Disable all buttons
  optList.querySelectorAll('.option-btn').forEach(btn => {
    btn.disabled = true;
    if (btn === clickedBtn) {
      btn.classList.add(opt.correct ? 'correct' : 'incorrect');
      btn.querySelector('.option-icon').textContent = opt.correct ? '✓' : '✗';
    } else {
      btn.classList.add('dimmed');
    }
  });

  // Highlight correct if wrong answer was chosen
  if (!opt.correct) {
    const correctOpt = LEVELS[currentLevelIndex]
      .questions[currentQuestionIndex].options.find(o => o.correct);
    optList.querySelectorAll('.option-btn').forEach(btn => {
      if (btn.textContent.trim() === correctOpt.label) {
        btn.classList.remove('dimmed');
        btn.classList.add('correct');
        btn.querySelector('.option-icon').textContent = '✓';
      }
    });
  }

  // Score
  if (opt.correct) { score += 50; correctCount++; $('score-chip').textContent = '+50 puntos ✓'; }
  else             { $('score-chip').textContent = '+0 puntos'; }
  $('score-text').textContent = `Puntaje: ${score}`;

  // Progress bar
  const answered = currentQuestionIndex + 1;
  $('progress-fill').style.width = `${(answered / totalQuestions) * 100}%`;
  $('progress-text').textContent =
    `// pregunta ${answered} de ${totalQuestions} — respondida`;

  // Feedback
  const fb       = $('feedback-box');
  const fbHeader = $('fb-header');
  const fbText   = $('fb-text');
  fb.className   = 'feedback-box ' + (opt.correct ? 'correct' : 'incorrect');
  if (opt.correct) {
    fbHeader.textContent = '✓  CORRECTO';
  } else {
    const correctOpt = LEVELS[currentLevelIndex]
      .questions[currentQuestionIndex].options.find(o => o.correct);
    fbHeader.textContent = `✗  INCORRECTO — Respuesta correcta: ${correctOpt.label}`;
  }
  fbText.textContent  = opt.feedback;
  fb.style.display    = 'block';

  $('next-row').classList.add('visible');
  window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

/* ─── Progress label ─────────────────────────────────────────── */
function updateProgressLabel() {
  $('progress-text').textContent =
    `// pregunta ${currentQuestionIndex + 1} de ${totalQuestions}`;
  $('score-text').textContent = `Puntaje: ${score}`;
}

/* ─── Results screen ─────────────────────────────────────────── */
function showComplete() {
  const totalPossible = LEVELS.reduce((acc, l) => acc + l.questions.length, 0);
  const pct = correctCount / totalPossible;
  $('final-score').textContent   = score;
  $('final-correct').textContent = `${correctCount}/${totalPossible}`;
  $('final-rating').textContent  = pct === 1 ? 'A+' : pct >= 0.5 ? 'C' : 'F';
  $('complete-icon').textContent = pct === 1 ? '🎯' : pct >= 0.5 ? '📋' : '📉';
  $('complete-sub').textContent  =
    `// ${LEVELS.length} caso${LEVELS.length > 1 ? 's' : ''} cerrado${LEVELS.length > 1 ? 's' : ''}`;
  showScreen('screen-level', 'screen-complete', 'analyst_desk.exe — resultados');
}

/* ─── Restart ────────────────────────────────────────────────── */
function restartGame() {
  score                = 0;
  correctCount         = 0;
  currentLevelIndex    = 0;
  currentQuestionIndex = 0;
  loadLevel(0);
  showScreen('screen-complete', 'screen-level', 'analyst_desk.exe — nivel_01.case');
}
