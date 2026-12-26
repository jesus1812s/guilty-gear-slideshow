import type { Character, CharacterArchetype } from "../types";

type CharacterSeed = {
  slug: string;
  name: string;
  code: string;
  archetype: CharacterArchetype;
};

type CharacterCopy = Pick<
  Character,
  | "bio"
  | "hotTake"
  | "referenceVideo"
  | "subtext"
  | "themeVideo"
  | "trailerVideo"
>;

const archetypeStats: Record<CharacterArchetype, Record<string, number>> = {
  Balance: { Damage: 72, Pressure: 68, Range: 70, Difficulty: 52 },
  Power: { Damage: 92, Pressure: 64, Range: 62, Difficulty: 58 },
  Zoning: { Damage: 66, Pressure: 54, Range: 94, Difficulty: 70 },
  Rushdown: { Damage: 76, Pressure: 92, Range: 48, Difficulty: 64 },
  Unique: { Damage: 70, Pressure: 74, Range: 72, Difficulty: 86 },
  "One Shot": { Damage: 98, Pressure: 72, Range: 88, Difficulty: 82 },
  Shooting: { Damage: 74, Pressure: 84, Range: 90, Difficulty: 88 },
};

const seeds: CharacterSeed[] = [
  { archetype: "Balance", code: "SOL", name: "Sol Badguy", slug: "sol-badguy" },
  { archetype: "Balance", code: "KY", name: "Ky Kiske", slug: "ky-kiske" },
  { archetype: "Power", code: "MAY", name: "May", slug: "may" },
  { archetype: "Zoning", code: "AXL", name: "Axl Low", slug: "axl-low" },
  {
    archetype: "Rushdown",
    code: "CHIPP",
    name: "Chipp Zanuff",
    slug: "chipp-zanuff",
  },
  { archetype: "Power", code: "POTEMKIN", name: "Potemkin", slug: "potemkin" },
  { archetype: "Unique", code: "FAUST", name: "Faust", slug: "faust" },
  {
    archetype: "Rushdown",
    code: "MILLIA",
    name: "Millia Rage",
    slug: "millia-rage",
  },
  { archetype: "Unique", code: "ZATO", name: "Zato-1", slug: "zato-1" },
  {
    archetype: "Balance",
    code: "RAMLETHAL",
    name: "Ramlethal Valentine",
    slug: "ramlethal-valentine",
  },
  {
    archetype: "Rushdown",
    code: "LEO",
    name: "Leo Whitefang",
    slug: "leo-whitefang",
  },
  {
    archetype: "One Shot",
    code: "NAGORIYUKI",
    name: "Nagoriyuki",
    slug: "nagoriyuki",
  },
  {
    archetype: "Rushdown",
    code: "GIOVANNA",
    name: "Giovanna",
    slug: "giovanna",
  },
  { archetype: "Balance", code: "ANJI", name: "Anji Mito", slug: "anji-mito" },
  { archetype: "Rushdown", code: "I-NO", name: "I-No", slug: "i-no" },
  {
    archetype: "Power",
    code: "GOLDLEWIS",
    name: "Goldlewis Dickinson",
    slug: "goldlewis-dickinson",
  },
  { archetype: "Unique", code: "JACK-O'", name: "Jack-O'", slug: "jack-o" },
  {
    archetype: "Shooting",
    code: "HAPPY CHAOS",
    name: "Happy Chaos",
    slug: "happy-chaos",
  },
  { archetype: "Balance", code: "BAIKEN", name: "Baiken", slug: "baiken" },
  {
    archetype: "Zoning",
    code: "TESTAMENT",
    name: "Testament",
    slug: "testament",
  },
  { archetype: "Balance", code: "BRIDGET", name: "Bridget", slug: "bridget" },
  { archetype: "Balance", code: "SIN", name: "Sin Kiske", slug: "sin-kiske" },
  { archetype: "Unique", code: "BEDMAN?", name: "Bedman?", slug: "bedman" },
  {
    archetype: "Unique",
    code: "ASUKA R#",
    name: "Asuka R#",
    slug: "asuka-r-sharp",
  },
  { archetype: "Zoning", code: "JOHNNY", name: "Johnny", slug: "johnny" },
  {
    archetype: "Rushdown",
    code: "ELPHELT",
    name: "Elphelt Valentine",
    slug: "elphelt-valentine",
  },
  { archetype: "Unique", code: "A.B.A", name: "A.B.A", slug: "aba" },
  { archetype: "Power", code: "SLAYER", name: "Slayer", slug: "slayer" },
  { archetype: "Unique", code: "DIZZY", name: "Dizzy", slug: "dizzy" },
  { archetype: "Zoning", code: "VENOM", name: "Venom", slug: "venom" },
  { archetype: "Balance", code: "UNIKA", name: "Unika", slug: "unika" },
  { archetype: "Balance", code: "LUCY", name: "Lucy", slug: "lucy" },
  { archetype: "Rushdown", code: "JAM", name: "Jam", slug: "jam" },
  { archetype: "Unique", code: "ROBO-KY", name: "Robo-Ky", slug: "robo-ky" },
  {
    archetype: "Balance",
    code: "RAGNA",
    name: "Ragna the Bloodedge",
    slug: "ragna-the-bloodedge",
  },
];

const yt = (src: string) => ({ kind: "youtube" as const, src });
const local = (src: string) => ({ kind: "local" as const, src });

const characterCopy: Record<string, CharacterCopy> = {
  aba: {
    bio: "Homúnculo nacido en un laboratorio llamado Flask. Llama Paracelsus a un hacha con forma de llave y lo trata como su esposo. Por crecer sola, es extremadamente tímida con personas nuevas. Aún es inmadura emocionalmente y muestra celos y posesividad intensos hacia Paracelsus. Puede parecer agresiva, pero eso cubre su timidez; en el fondo conserva consideración y simpatía por otros. Viaja para encontrar un cuerpo humano para Paracelsus y ahora investiga los cambios recientes en su forma.",
    hotTake: "Homúnculo aferrado con amor",
    referenceVideo: yt("DMpZGepAo-k"),
    subtext: "Llama de celos que lo consume todo.",
    themeVideo: yt("mQM6Oq5OkBk"),
    trailerVideo: yt("Zw27ebxQi14"),
  },
  "anji-mito": {
    bio: "Uno de los pocos japoneses sobrevivientes. Es apasionado y suele actuar por intuición más que por razón. Sus acciones pueden parecer directas y poco previsoras, pero no es optimista ingenuo: solo no es muy cuidadoso. No predica su sentido de justicia, aunque muestra abiertamente disgusto por lo que considera torcido o injusto. A veces parece burlarse de otros, pero lo hace con buena intención.",
    hotTake: "Bailarín marcial elegante",
    referenceVideo: yt("V-AuWP9gQao"),
    subtext: "Sus pasos elegantes evaden ataques mientras contraataca.",
    themeVideo: yt("Mkiua6E3s7o"),
    trailerVideo: yt("vA-HozXUON4"),
  },
  "asuka-r-sharp": {
    bio: "Está en la cima incluso entre usuarios de magia altamente capaces. Es científico y maestro sin igual de la magia: un genio. Aunque suele ser cortés y humilde, incluso sus frases cuidadosamente pensadas pueden causar conflicto. En contraste con su intelecto, su resistencia física es muy baja, así que tareas exigentes las realizan bits hechos a medida. Desde él espacio transmite clear numbers con la esperanza de traer paz a la Tierra.",
    hotTake: "Maestro de hechicería",
    referenceVideo: yt("tx9q-zGbLfw"),
    subtext: "Reza por la acumulación de buena voluntad.",
    themeVideo: yt("Gk9a5tQ_NGc"),
    trailerVideo: yt("3017rq1gTmo"),
  },
  "axl-low": {
    bio: "Un joven del siglo XX con la habilidad de manipular el tiempo. Es optimista, no se toma las cosas demasiado en serio y prefiere fluir con la situación. Es compasivo hasta el extremo y no puede ignorar a alguien en problemas. Detesta la idea misma de la muerte y nunca recurriría a quitar una vida, sin importar la situación.",
    hotTake: "Especialista de largo alcance",
    referenceVideo: yt("yA_wMM8AbBg"),
    subtext: "Ataca desde lejos; no puedes tocarlo.",
    themeVideo: yt("MpiVAQcptKg"),
    trailerVideo: yt("e_C7DZLN7sU"),
  },
  baiken: {
    bio: "Espadachina de ascendencia japonesa. Se enciende con facilidad y no duda en comenzar una pelea. Es de actuar antes de pensar, se apega a sus principios y no retrocede ante un desacuerdo hasta resolverlo. Aun así, puede reconocer cuando la otra parte tiene razón. Su brazo derecho tiene armas ocultas y una prótesis modificada para atacar. Juró vengarse de That Man tras perder a su familia y amigos en las Crusades.",
    hotTake: "Samurái despierta e inquebrantable",
    referenceVideo: yt("lxrsPZeBUnw"),
    subtext: "Usa la fuerza del rival como propia.",
    themeVideo: yt("EsyJzQIqo84"),
    trailerVideo: yt("AT8Bb-YvLf4"),
  },
  bedman: {
    bio: "La cama sigue actuando por su cuenta después de la muerte de Bedman gracias al programa que dejó en sus últimos momentos. Delilah la recupera después de que ayuda a detenerla cuando pierde él control. Actúa principalmente para protegerla. Puede comunicarse de forma simple, pero conversaciones complejas o recuerdos cotidianos están fuera de sus capacidades. Delilah, hermana de Bedman, llega al mundo real con poder enorme pero poca experiencia emocional, y la cama permanece a su lado protegiéndola.",
    hotTake: "Máquina guardiana propensa a errores",
    referenceVideo: yt("O6_Q8X7lVoE"),
    subtext: "Pelea sin importar su propia destrucción.",
    themeVideo: yt("qU6CKLe3q24"),
    trailerVideo: yt("JRrchws1iD0"),
  },
  bridget: {
    bio: "Nació como uno de dos hijos gemelos varones de una familia multimillonaria, pero fue criada como hija por una superstición local que condenaba a los gemelos varones. Para demostrar que esa superstición era falsa, Bridget intentó actuar como hombre y traer riqueza a casa. Como cazarrecompensas tuvo éxito y la superstición se debilitó, pero eso la dejó sin objetivo. Ahora sigue trabajando como cazarrecompensas mientras busca un propósito.",
    hotTake: "Spinner libre y tramposa",
    referenceVideo: yt("wV_pdaiz7uU"),
    subtext: "Vuela sin restricciones dominando el yo-yo.",
    themeVideo: yt("69VV0pH57XE"),
    trailerVideo: yt("3GYL5FVpjG4"),
  },
  "chipp-zanuff": {
    bio: "Presidente del Eastern Chipp Kingdom. Es impulsivo, apasionado y pensar demasiado no es lo suyo. Pierde la paciencia con facilidad y sus palabras suelen sonar rudas. Ahora que intenta entrar en política, aprendió modales y habilidades sociales básicas. Reconoce que tiene bordes ásperos, pero acepta esas partes de sí mismo.",
    hotTake: "Ninja de velocidad divina",
    referenceVideo: yt("T5ZbZaG26ZQ"),
    subtext: "Asalto supersónico abrumador.",
    themeVideo: yt("Ztj84zdkBnc"),
    trailerVideo: yt("mZJSCtsnhm0"),
  },
  dizzy: {
    bio: "Half-Gear nacida entre un Gear y una humana. Aunque al principio desconfiaba de los humanos, conocer personas amables la ayudó a superar esos sentimientos. Sincera y pura, ama la naturaleza y la humanidad, y detesta el conflicto. Tras vivir escondida, unirse a los Jellyfish Pirates, enamorarse de Ky y tener a Sin, ahora gobierna Vialattea junto a Ky. Todavía se acostumbra a sus deberes, pero encuentra plenitud cada día.",
    hotTake: "Reina de compasión floreciente",
    referenceVideo: yt("Qo5tFby3HLc"),
    subtext: "Alas luminosas que guían el camino.",
    themeVideo: yt("MrrvV0nQWkQ"),
    trailerVideo: yt("nXDsAgYXXv4"),
  },
  "elphelt-valentine": {
    bio: "Una Valentine creada por la Universal Will. Ama los animales y la naturaleza, y no soporta ver a alguien solo. Se lanza de frente a cualquier problema protegida por un optimismo impenetrable. Tras la batalla con la Universal Will, trabaja en el castillo de Illyria, pero no logra adaptarse. Buscando hacer sonreír a la gente, encuentra su respuesta en un micrófono y mantiene activa su banda Speothos Venaticus.",
    hotTake: "Tren bala de ensueño dulce",
    referenceVideo: yt("0YpdNXr6yHk"),
    subtext: "Enciende él impulso dentro de tu alma.",
    themeVideo: yt("rhlZY4D8jlQ"),
    trailerVideo: yt("-W2xedNY4Xg"),
  },
  faust: {
    bio: "Doctor oscuro con pasado e identidad envueltos en misterio. A veces dice cosas fuera de contexto, desarrolla teorías filosóficas o aconseja a otros sobre el camino a seguir. Sufrió un colapso mental por experiencias trágicas y se desestabiliza cuando recuerdos de esos eventos vuelven. En el fondo, sin embargo, es cuidadoso, amable y bastante sabio.",
    hotTake: "Doctor subterráneo",
    referenceVideo: yt("y9TZP9gJMcQ"),
    subtext: "Engañoso, enigmático e incomprensible.",
    themeVideo: yt("sfRCnQH4c-I"),
    trailerVideo: yt("0-NeCgZrl-g"),
  },
  giovanna: {
    bio: "Oficial de la unidad especial que protege al presidente de Estados Unidos. Cuida sus palabras, pero su actitud la hace sonar ruda e irreverente. En el fondo tiene buenas intenciones y es especialmente amable con niños y animales. En combate permite que su espíritu lobo Rei la posea, sorprendiendo con velocidad inhumana.",
    hotTake: "Agente secreta superpoderosa",
    subtext: "Rushdown ofensivo al máximo.",
    themeVideo: yt("2rcEsHXCW1Q"),
    trailerVideo: yt("9iHinojDtJI"),
  },
  "goldlewis-dickinson": {
    bio: "Primer Secretary of Defense de la historia de Estados Unidos que también es militar activo. Su juicio y liderazgo, construidos con gran experiencia de combate, le dieron enorme popularidad y confianza. Su capacidad personal de pelea se dice equivalente a toda la seguridad de la Casa Blanca; su presencia sostiene la autoridad y seguridad del país.",
    hotTake: "Secretario de defensa absoluta",
    referenceVideo: local("/videos/goldlewis algo mas.mp4"),
    subtext: "Fuerza bruta incomparable.",
    themeVideo: yt("2PHDCksHVQo"),
    trailerVideo: yt("XQuwHHDs4T8"),
  },
  "happy-chaos": {
    bio: "El Original, quien descubrió el Backyard y enseñó magia a la humanidad. Tras absorber la mitad de I-No, cambió drásticamente y ahora carga con la esperanza humana de seguir viviendo. Cree que su existencia será perdonada por una voluntad mayor cuando la humanidad pierda su humanidad. Para él, bien y mal tienen igual valor. Puede causar grandes incidentes o terminar del lado de la justicia.",
    hotTake: "Mesías roto pistolero",
    referenceVideo: yt("NUQ-Du0R8Ig"),
    subtext: "Restaurador de la humanidad.",
    themeVideo: yt("fMrpVDYZCbU"),
    trailerVideo: yt("uq67Oi5CRLI"),
  },
  "i-no": {
    bio: "Su forma de acercarse como si hablara con un viejo amigo puede hacerla parecer agradable. No duda en usar sus encantos para engañar, aunque no tiene verdadera disposición para colaborar con nadie. Ve a los demás como seres inferiores dignos de burla, incluso That Man. Cuando algo o alguien la irrita o alarma, revela su temperamento violento.",
    hotTake: "Bruja hard rock",
    referenceVideo: yt("hXOlNum_sZA"),
    subtext: "Su ofensiva con hover dash es opresiva.",
    themeVideo: yt("Hd2Q1g_U9o0"),
    trailerVideo: yt("f9taTeo2WD0"),
  },
  "jack-o": {
    bio: "Forma de vida artificial creada por Asuka R. Kreutz para impedir el regreso de Justice. Al fusionarse con el alma de Aria dentro de Justice, evitó su despertar y restauró el alma de Aria en sí misma. Pero la conciencia de Aria aún no se manifiesta por completo, dejando a Jack-O' en un estado inestable. Intenta verse fría y compuesta, pero actúa de forma infantil cuando sus emociones la superan, por eso usa una máscara especial en batalla.",
    hotTake: "Luchadora hiperenergética",
    referenceVideo: yt("_Audxh4hmac"),
    subtext: "Domina la batalla con un grupo de sirvientes.",
    themeVideo: yt("vHyGBWFOU-0"),
    trailerVideo: yt("AtOEI22wMCc"),
  },
  jam: {
    bio: "Chef que pelea con sus propios puños. Es extremadamente terca y odia perder. Se irrita con facilidad, especialmente ante la indecisión, aunque perdona rápido sus propias fallas. Puede sonar hipócrita, pero en realidad es realista y observa muy bien su entorno. Su habilidad casi inhumana nace de esa mirada práctica, fe total en sí misma y perseverancia. Tras perder otro restaurante, viaja con su puesto de comida buscando pistas junto a Usagi.",
    hotTake: "Chef de puño de hierro indomable",
    referenceVideo: local("/videos/jam algo mas.mp4"),
    subtext: "Fuego bajo, patadas altas.",
    themeVideo: yt("Kfb8WIBDasI"),
    trailerVideo: yt("OzgPYd3nweg"),
  },
  johnny: {
    bio: "Líder de los Jellyfish Pirates y maestro del estilo Hirofumi. Es un forajido de talla mundial, pero vive bajo el lema de ayudar al débil y castigar al fuerte, lo que lo hizo popular. Es relajado y siempre listo para descansar, pero cuando la situación se pone seria es el indicado. Nunca pierde la calma y suele romper tensión con una broma. Rescata huérfanas de guerra y las lleva a su nave, queriendo a su tripulación como familia.",
    hotTake: "Apostador nato",
    referenceVideo: yt("83lfNIJwDrs"),
    subtext: "Corta todo con un golpe invisible.",
    themeVideo: yt("xKgzFJnYonU"),
    trailerVideo: yt("7J4dDxh_p7s"),
  },
  "ky-kiske": {
    bio: "Es directo y completamente devoto a todo lo relacionado con el trabajó, las personas y sus propios valores. Su amor exagerado por la justicia y por ayudar a los débiles es ejemplar, casi excesivo. Sin embargo, también puede rechazar con demasiada fuerza lo que va contra reglas y orden. Desde que se convirtió en rey, su entusiasmo se transformó en una mentalidad más amplia, capaz de considerar distintos puntos de vista. Aun así, a veces actúa con impulsividad, mostrando que una parte de él sigue siendo inmadura.",
    hotTake: "All-rounder absoluto",
    referenceVideo: yt("fYxxHLL3v_U"),
    subtext: "Maestro de una multitud de técnicas.",
    themeVideo: yt("wNGTV92Y4O4"),
    trailerVideo: yt("DJki_1XHbX0"),
  },
  "leo-whitefang": {
    bio: "Segundo rey del reino de Illyria. Aunque parece salvaje y desordenado, por dentro es muy cauteloso. Odia perder y tiene mucho orgullo, pero no escatima esfuerzo para resolver problemas. Creó su propio diccionario y disfruta redefinir palabras existentes usando personas y eventos reales.",
    hotTake: "All-rounder de espadas gemelas",
    referenceVideo: yt("JceoL1SKDwA"),
    subtext: "Presión aplastante desde su postura de espalda.",
    themeVideo: yt("4q7P-aqLzpM"),
    trailerVideo: yt("e84Z8-nPwAk"),
  },
  lucy: {
    bio: "Lucy llama la atención por su aura misteriosa y cabello pastel degradado, pero su actitud fría mantiene a la mayoría a distancia. Hay poca información sobre ella, así que su identidad y pasado son inciertos. En combate usa monowire, un arma cibernética tipo látigo capaz de inmovilizar o desmembrar. Su agilidad y habilidades de hacking también son parte clave de su arsenal. Es una netrunner de Night City y, tras una inmersión profunda en la Net, algo extraño ocurrió.",
    hotTake: "Netrunner misteriosa",
    referenceVideo: yt("UNecAcrpaLI"),
    subtext: "Hacker élite, surfista del ciberespacio.",
    themeVideo: yt("bU4sButXYqQ"),
    trailerVideo: yt("7sacvUzDV_Q"),
  },
  may: {
    bio: "Es vivaz y no se preocupa por cosas pequeñas. Es de las que actúan antes de pensar, y sus amigos suelen verse arrastrados por sus acciones. Aun así, su actitud positiva es contagiosa y mantiene a su grupo avanzando incluso cuando el cansancio se les nota.",
    hotTake: "La chica imparable",
    referenceVideo: yt("I1NAF_n55DQ"),
    subtext: "Carga hacia adelante con energía vibrante.",
    themeVideo: yt("-8iJ2lzX6lE"),
    trailerVideo: yt("f3WPYei07jM"),
  },
  "millia-rage": {
    bio: "Es silenciosa y fría. Sin embargo, desde que dejó el Guild ya no trabaja solo por beneficio como antes. Al vivir entre personas comunes, comenzó a sentir una gama más amplia de emociones. Puede no demostrarlo con palabras o acciones, pero ahora logra simpatizar con otros. Ante situaciones inciertas, incluso puede parecer una chica normal de su edad.",
    hotTake: "Asesina de cabello prohibido",
    referenceVideo: yt("qniTns4Os8Q"),
    subtext: "Parpadea una vez y se acabó.",
    themeVideo: yt("7qsc2ydmLSM"),
    trailerVideo: yt("OaAXqlQKojo"),
  },
  nagoriyuki: {
    bio: "Vampiro samurái de gran complexión. Además de su enorme cuerpo y habilidades de combate sobresalientes, posee las capacidades inquietantes de un vampiro.",
    hotTake: "Noble samurái vampiro",
    referenceVideo: yt("PaF-zT_V_MI"),
    subtext: "Su espada chupasangre entrega un golpe devastador.",
    themeVideo: yt("vK-3vF0HgGw"),
    trailerVideo: yt("qNgbfTWjEsM"),
  },
  potemkin: {
    bio: "Soldado del Independent Airborne State of Zepp. Es orgulloso y de corazón leal. Su tamaño lo hace parecer intimidante, pero es un hombre gentil que ama la naturaleza. Valora el deber sobre todo; puede soportar su propio dolor, pero no tolera ver sufrir a otros. Enfrenta la adversidad de frente y se niega a ser usado como herramienta para hacer daño.",
    hotTake: "Fortaleza móvil",
    referenceVideo: local("/videos/potemkim algo mas.mp4"),
    subtext: "Si caes en sus manos, se acaba el juego.",
    themeVideo: yt("LcYNqLwkM8I"),
    trailerVideo: yt("mZJSCtsnhm0"),
  },
  "ragna-the-bloodedge": {
    bio: "Clasificado como rebelde de clase SS por la Novus Orbis Librarium, es conocido como el Grim Reaper y carga con la recompensa más alta de toda la historia. El poder incomparable del Azure Grimoire reside en su brazo derecho. Aunque es impulsivo, descuidado y suele confiar en la fuerza bruta antes que en planes elaborados, en el fondo no es un mal tipo. Tras descubrir que era la causa de los ciclos infinitos de su mundo, eligió borrar su propia existencia para abrir un nuevo camino de posibilidades; debería haber desaparecido, pero al volver en sí se encontró en un lugar desconocido.",
    hotTake: "Grim Reaper devoraalmas de la rebelión",
    subtext: "¡Te mostraré el poder del Azure...!",
    themeVideo: yt("hHy6rPXAurM"),
    trailerVideo: yt("kOeA394rbU0"),
  },
  "ramlethal-valentine": {
    bio: "Una Valentine, forma de vida creada a imagen de la humanidad. Siguiendo órdenes implantadas por su madre, declaró la guerra contra los humanos. Sin embargo, al interactuar con Sol y los demás, conoció las emociones y terminó convirtiéndose en aliada de la humanidad.",
    hotTake: "Brigadier de media distancia",
    referenceVideo: yt("Q-KvurPEgDM"),
    subtext: "Portadora de dos espadas gigantes.",
    themeVideo: yt("a_BwHtr-87U"),
    trailerVideo: yt("pupxo_nEiuI"),
  },
  "robo-ky": {
    bio: "Arma humanoide desarrollada en un laboratorio de la Post-War Administration Bureau y modelada a imagen de Ky Kiske. Aunque sea un robot, es todo un galán; la fuente de su poder proviene de un poderoso escarabajo en su interior conocido como el Hercules Engine. Tras perder su preciado chasis en la batalla contra Bedman, trabajó ayudando en la panadería de Venom para pagar sus reparaciones. Al fin logró ahorrar lo suficiente para conseguir un nuevo cuerpo (aunque alquilado); con su traje genial y actitud entusiasta, apenas recuerda al Ky original y ahora persigue el sueño que siempre guardó.",
    hotTake: "Arsenal corporal de doble arma",
    subtext: 'Power: ON, print("Hello, Ladies! ♥")',
    themeVideo: yt("xFuGoskBYyU"),
    trailerVideo: yt("NdGQ7YGBHOw"),
  },
  "sin-kiske": {
    bio: "Hijo de Ky Kiske y Dizzy, lo que lo hace un cuarto Gear. Ky lo confió a Sol para evitar atención indeseada por su crecimiento acelerado causado por sangre Gear. La educación de Sol se inclinó demasiado hacia la supervivencia, dejando a Sin fuerte, travieso y algo flojo en lo académico. Aunque no lo parezca, tiene menos de diez años y aún es mentalmente inmaduro. Es optimista y piensa de forma simple, lo que a veces le permite encontrar soluciones inesperadas.",
    hotTake: "Chico salvaje en crecimiento",
    referenceVideo: yt("hLXRUgFqLJ0"),
    subtext: "Persigue a su presa con su bandera de gran alcance.",
    themeVideo: yt("oplsTzYt71k"),
    trailerVideo: yt("G9bUcqJVasY"),
  },
  slayer: {
    bio: "Caballero descendiente de vampiros, amante del combate auténtico y del haiku. Vive según su código de dandyism y puede tomar casi todo con calma. En batalla, sin embargo, usa una fuerza abrumadora en contraste con su actitud serena. Por su vida longeva, los eventos humanos pueden parecerle triviales, pero también encuentra en las emociones humanas algo envidiable y adorable. Fundó el Assassin's Guild y se retiró tras conocer a Sharon.",
    hotTake: "Vampiro relajado y digno",
    referenceVideo: yt("oWdxOrNph54"),
    subtext: "Sus puños definen el dandismo.",
    themeVideo: yt("uh4Ic2hGoGA"),
    trailerVideo: yt("rQkOfw5XWeo"),
  },
  "sol-badguy": {
    bio: "Un hombre brusco y de mal carácter. Solo habla cuando hace falta y usa la menor cantidad de palabras posible. No es bueno explicando las cosas, así que prefiere expresarse con su conducta agresiva y su actitud. Aunque muchos lo ven como egoísta y violento, quienes están cerca de él lo aceptan tal como es.",
    hotTake: "El golpeador despiadado",
    referenceVideo: yt("mXYhQmbQXpY"),
    subtext: "Abruma a todos sus rivales con fuerza salvaje.",
    themeVideo: yt("gp4-n_u-qM0"),
    trailerVideo: yt("DJki_1XHbX0"),
  },
  testament: {
    bio: "Testament fue humano antes de ser modificado quirúrgicamente en Gear. Bajo control del Cónclave trabajó para revivir a Justice, pero tras el Second Holy Order Selection Tournament recupero su voluntad. Culpable, se escondió en el Forest of Demons y decidió proteger a Dizzy. Aunque empezó como forma de expiar sus pecados, terminó devolviéndole sensibilidad humana. Ahora vive con la pareja anciana que cuidó de Dizzy y disfruta una vida tranquila.",
    hotTake: "Grim Reaper elegante",
    referenceVideo: yt("9qzct2NrJm0"),
    subtext: "Guadaña carmesí que baila con encanto.",
    themeVideo: yt("d1NTpgzhXAY"),
    trailerVideo: yt("-s5wdI6n0rg"),
  },
  unika: {
    bio: "Chica del futuro posterior a la destrucción de las Second Crusades. Hija de Ky y Dizzy, hereda sangre Gear como Sin. En un futuro arruinado, Nerville la encuentra aún en su huevo y la cría para obedecerlo. Viaja al pasado convencida de que así salvará el mundo, pero al conocer a Sin y Bridget sus sentimientos vacilan. Tras separarse de Nerville, viaja bajo supervisión de Estados Unidos, aprendiendo sobre la paz, los demás y ella misma.",
    hotTake: "Super novata con arma truco",
    referenceVideo: yt("jScxTXM11uo"),
    subtext: "Trueno resonante sin mancha.",
    themeVideo: yt("cVAqSQ6xBQo"),
    trailerVideo: yt("eIVRfn0bjtk"),
  },
  venom: {
    bio: "Hombre gentil y honesto que apenas puede mentir. Su forma de hablar parece rígida y racional, pero valora la emoción, la empatía y la humildad. Tras la batalla con Bedman, el líder Venom muere para el mundo exterior. Robo-Ky salva su vida, y Zato le da la tienda donde abre su panadería. En esa vida aprende de una batalla distinta: una donde la gente pelea por orgullo, no por quitar vidas. Así nace su nueva batalla: panadero de día, castigador misterioso de noche.",
    hotTake: "Fantasma billar púrpura",
    referenceVideo: yt("zqasSYEuQ1k"),
    subtext: "Perseguidor implacable en la oscuridad.",
    themeVideo: yt("RrfRMIa5VaI"),
    trailerVideo: yt("0Ds4zgV8ZW4"),
  },
  "zato-1": {
    bio: "Líder de una antigua organización de asesinos, revivido después de conocer la muerte. Antes de resucitar era calmado y reflexivo, pero tras ese evento se volvió impasible. No encuentra significado en su vida, ni puede sentir bien, mal, alegría o ira. Lo único que siente es el torrente de emociones hacia Millia.",
    hotTake: "Guerrero técnico de sombras",
    referenceVideo: yt("Ppct7o8Eq_A"),
    subtext: "Ofensiva sofocante junto a su sombra.",
    themeVideo: yt("5OfIZ3gJmAM"),
    trailerVideo: yt("OaAXqlQKojo"),
  },
};

function buildCharacter(seed: CharacterSeed): Character {
  const copy = characterCopy[seed.slug] ?? {
    bio: `${seed.name} aún necesita una ficha completa, pero ya funciona como ejemplo de cómo Strive convierte personalidad, silueta y plan de juego en una identidad clara.`,
    hotTake: seed.archetype,
    subtext: `${seed.archetype} fighter con identidad visual y mecánica propia.`,
  };

  return {
    ...seed,
    ...copy,
    chibiSrc: `/characters/${seed.slug}/chibi.png`,
    portraitSrc: `/characters/${seed.slug}/portrait.png`,
    short: `${copy.hotTake}. ${copy.subtext}`,
    why: `${seed.name} sirve para explicar cómo Guilty Gear Strive convierte identidad visual en gameplay: silueta clara, plan de juego reconocible y una fantasía de combate propia.`,
    stats: archetypeStats[seed.archetype],
  };
}

export const characters = seeds.map(buildCharacter);
