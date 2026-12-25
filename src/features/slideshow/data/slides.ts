import type { Slide } from "../types";

import { characters } from "../../characters/data/characters";
function makeSlides(en: boolean): Slide[] {
  return [
    {
      type: "hero",
      kicker: "Heaven or Hell",
      title: "Guilty Gear Strive",
      copy: en
        ? "A web presentation about what makes Guilty Gear Strive one of the most stylish, technical and memorable modern fighting games."
        : "Por qué Guilty Gear Strive es una de las experiencias más estilizadas, técnicas y memorables dentro de los fighting games modernos.",
      mediaTag: "Round 01",
      notes: en
        ? "Tell the audience why you built a website to share your favorite game."
        : "Cuenta por qué decidiste crear una web para presentar tu juego favorito.",
    },
    {
      type: "topics",
      kicker: en ? "Context" : "Contexto",
      title: en ? "What is Strive?" : "¿Qué es Strive?",
      copy: en
        ? "An Arc System Works fighting game that mixes anime, rock, metal and larger-than-life stories. Its combat gives players room to express themselves."
        : "Un fighting game de Arc System Works que mezcla anime, rock, metal, narrativa exagerada y sistemas de combate con mucha expresión personal.",
      topics: [
        {
          title: en ? "2.5D visuals" : "2.5D visual",
          description: en
            ? "3D models move like hand-drawn animation, with dramatic camera angles and readable poses."
            : "Modelos 3D tratados como animación 2D, cámaras dramáticas y poses con mucha lectura visual.",
          video: { kind: "local", src: "/videos/visual-2-5.mp4" },
        },
        {
          title: en ? "Music with personality" : "Música con identidad",
          description: en
            ? "Each character feels like a song, right down to the rhythm of their attacks."
            : "Cada personaje se siente como una canción, no solo como un set de movimientos.",
          video: { kind: "youtube", src: "uOO9L1rkVQs", start: 669 },
        },
        {
          title: en ? "Easy to pick up" : "Fácil de empezar",
          description: en
            ? "The first steps are easier than in previous entries, and competitive play still runs deep."
            : "Tiene una entrada más amable que juegos anteriores, pero conserva profundidad competitiva.",
          video: { kind: "youtube", src: "gfbche-D_Kk" },
        },
      ],
      notes: en
        ? "Explain the appeal in everyday language."
        : "Resume el juego sin tecnicismos. Tu objetivo es que cualquiera entienda el atractivo general.",
    },
    {
      type: "mechanics",
      kicker: "Gameplay",
      title: en ? "Why it feels so good to play" : "Por qué se disfruta tanto",
      copy: en
        ? "Every decisión is visible on screen. You can follow the action at a glance, and studying pressure, defense and risk pays off."
        : "Strive convierte cada decisión en espectáculo con presión, defensa, recursos, riesgo y recompensa. El juego se entiende visualmente, pero premia estudiar.",
      mechanics: [
        {
          name: "Roman Cancel",
          description: en
            ? "Pause, extend or correct a move. A small decisión can change the round."
            : "Pausa, extiende o corrige acciones. Convierte decisiones pequeñas en momentos grandes.",
          video: { kind: "local", src: "/videos/roman cancel.mp4" },
        },
        {
          name: "Wall Break",
          description: en
            ? "Breaking the wall shifts the fight to another area and rewards the attacker."
            : "Romper la pared cambia posición, ritmo y recompensa. Hace que el combate avance como una escena de anime.",
          video: { kind: "local", src: "/videos/wall break.mp4" },
        },
        {
          name: "Tension",
          description: en
            ? "Spend this resource to take risks, defend yourself or turn a hit into a damaging combo."
            : "El recurso que decide cuánto puedes arriesgar, defenderte o convertir un golpe en daño real.",
          video: { kind: "local", src: "/videos/tension.mp4" },
        },
      ],
      notes: en
        ? "Show how the player gets to direct the fight. Skip the input details."
        : "No expliques todos los inputs. Explica la fantasía: el jugador siente que dirige una pelea con estilo.",
    },
    {
      type: "characters",
      kicker: "Roster",
      title: `${characters.length} ${en ? "playable characters" : "personajes jugables"}`,
      copy: en
        ? "Each fighter moves differently and changes the way you approach a match. Pick a character to explore their story, music and fighting style."
        : "Cada personaje tiene una identidad propia: se ve distinto, se mueve distinto y te obliga a pensar la pelea de otra manera. El roster es una vitrina de personalidades extremas, estilos de combate y fantasía visual.",
      notes: en
        ? "Invite someone to choose a fighter, then open their profile."
        : "Esta diapositiva es ideal para interactuar en vivo. Muestra hover y entra al detalle de tu personaje favorito.",
    },
    {
      type: "videos",
      kicker: "Media",
      title: en ? "Highlights" : "Momentos para mostrar",
      copy: en
        ? "Watch the music, animation and plays that make Strive so memorable."
        : "Algunas cosas de Strive se entienden mejor viéndolas en movimiento: música, tráilers, jugadas, animaciones y escenas que explican por qué el juego se queda grabado en la cabeza.",
      videos: [
        [`${en ? "Moment" : "Momento"} 01`, "youtube", "JIC4j-DNgaA"],
        [`${en ? "Moment" : "Momento"} 02`, "youtube", "D_2PbKG5zMI"],
        [`${en ? "Moment" : "Momento"} 03`, "youtube", "FJwQRmNxm_s"],
        [`${en ? "Moment" : "Momento"} 04`, "youtube", "ByetrDRHPh4"],
        [`${en ? "Moment" : "Momento"} 05`, "youtube", "C2QtEFP27xo"],
        [`${en ? "Moment" : "Momento"} 06`, "youtube", "6CVx9tX__Dw"],
        [`${en ? "Moment" : "Momento"} 07`, "youtube", "l91uAMquZfg"],
        [`${en ? "Moment" : "Momento"} 08`, "youtube", "NBfRh9xNJT8"],
        [`${en ? "Moment" : "Momento"} 09`, "youtube", "1gNfHJsXXo4"],
        [`${en ? "Moment" : "Momento"} 10`, "youtube", "0Ji1j5ndXNM"],
        [`${en ? "Moment" : "Momento"} 11`, "youtube", "jzXkl10Gxsg"],
        [`${en ? "Moment" : "Momento"} 12`, "youtube", "F4kDkGvmb8M"],
        [`${en ? "Moment" : "Momento"} 13`, "youtube", "CAaHsj_DgH0"],
        [`${en ? "Moment" : "Momento"} 14`, "youtube", "ZXVbS-HV858", 149],
        [`${en ? "Moment" : "Momento"} 15`, "youtube", "gszFxXFnyBU"],
        [`${en ? "Moment" : "Momento"} 16`, "youtube", "tf4weV4Q-3w"],
        [`${en ? "Moment" : "Momento"} 17`, "youtube", "oA4G0dEDxmc"],
        [`${en ? "Moment" : "Momento"} 18`, "youtube", "tWcaQ3gCbUU"],
      ],
      notes: en
        ? "Pick one or two clips. Keep each example under thirty seconds."
        : "Elige uno o dos clips de hasta treinta segundos.",
    },
    {
      type: "topics",
      kicker: en ? "Closing" : "Cierre",
      title: en ? "Why it’s my favorite" : "Por qué es mi favorito",
      copy: en
        ? "I love games, anime and presentations with attitude. Strive brings those interests together through its music, characters and technical combat."
        : "Porque combina técnica, estilo, música y personajes de una forma que se siente hecha para gente que ama videojuegos, anime y presentaciones con actitud.",
      topics: [
        [
          en ? "Style" : "Estilo",
          en
            ? "Every frame commits to a distinctive visual identity."
            : "No intenta parecer realista. Se compromete por completo con su identidad visual.",
        ],
        [
          en ? "Learning" : "Aprendizaje",
          en
            ? "Each match teaches you something about timing, patience or reading your opponent."
            : "Cada partida te enseña algo: timing, matchup, lectura, paciencia o agresión.",
        ],
        [
          en ? "Memories" : "Recuerdo",
          en
            ? "Even if you never play fighting games, the sights and sounds stay with you."
            : "Incluso si no juegas fighting games, es difícil olvidar cómo se ve y suena.",
        ],
      ],
      notes: en
        ? "Share what inspired you to turn this talk into a website."
        : "Cierra conectándolo contigo: tus gustos, tu lado programador y por qué quisiste hacer la presentación como web.",
    },
    {
      type: "credits",
      kicker: "Final Round",
      title: en ? "Thanks for watching" : "Gracias por ver",
      notes: en
        ? "Thank the audience and invite questions as TIME UP appears."
        : "Cierre visual con TIME UP en pantalla completa para agradecer y abrir espacio a preguntas.",
    },
  ];
}
export const slides = makeSlides(false);
export const englishSlides = makeSlides(true);
