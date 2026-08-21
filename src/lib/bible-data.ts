// Reina-Valera Antigua (1909) — public domain
export type Verse = { n: number; text: string; refs?: string[] };
export type Paragraph = { heading?: string; verses: Verse[] };
export type Chapter = { book: string; chapter: number; title: string; paragraphs: Paragraph[]; crossRefs: { verse: number; letter: string; text: string }[] };

export const chapters: Record<number, Chapter> = {
  1: {
    book: "Génesis",
    chapter: 1,
    title: "La creación",
    paragraphs: [
      { verses: [
        { n: 1, text: "EN el principio crió Dios los cielos y la tierra." },
        { n: 2, text: "Y la tierra estaba desordenada y vacía, y las tinieblas estaban sobre la haz del abismo, y el Espíritu de Dios se movía sobre la haz de las aguas." },
      ] },
      { verses: [
        { n: 3, text: "Y dijo Dios: Sea la luz: y fué la luz." },
        { n: 4, text: "Y vió Dios que la luz era buena: y apartó Dios la luz de las tinieblas." },
        { n: 5, text: "Y llamó Dios á la luz Día, y á las tinieblas llamó Noche: y fué la tarde y la mañana un día." },
      ] },
      { verses: [
        { n: 6, text: "Y dijo Dios: Haya expansión en medio de las aguas, y separe las aguas de las aguas." },
        { n: 7, text: "E hizo Dios la expansión, y apartó las aguas que estaban debajo de la expansión, de las aguas que estaban sobre la expansión: y fué así." },
        { n: 8, text: "Y llamó Dios á la expansión Cielos: y fué la tarde y la mañana el día segundo." },
      ] },
      { verses: [
        { n: 9, text: "Y dijo Dios: Júntense las aguas que están debajo de los cielos en un lugar, y descúbrase la seca: y fué así." },
        { n: 10, text: "Y llamó Dios á la seca Tierra, y á la reunión de las aguas llamó Mares: y vió Dios que era bueno." },
        { n: 11, text: "Y dijo Dios: Produzca la tierra hierba verde, hierba que dé simiente; árbol de fruto que dé fruto según su género, que su simiente esté en él, sobre la tierra: y fué así." },
        { n: 12, text: "Y produjo la tierra hierba verde, hierba que da simiente según su naturaleza, y árbol que da fruto, cuya simiente está en él, según su género: y vió Dios que era bueno." },
        { n: 13, text: "Y fué la tarde y la mañana el día tercero." },
      ] },
      { verses: [
        { n: 14, text: "Y dijo Dios: Sean lumbreras en la expansión de los cielos para apartar el día y la noche: y sean por señales, y para las estaciones, y para días y años;" },
        { n: 15, text: "Y sean por lumbreras en la expansión de los cielos para alumbrar sobre la tierra: y fué así." },
        { n: 16, text: "E hizo Dios las dos grandes lumbreras; la lumbrera mayor para que señorease en el día, y la lumbrera menor para que señorease en la noche: hizo también las estrellas." },
        { n: 17, text: "Y púsolas Dios en la expansión de los cielos, para alumbrar sobre la tierra," },
        { n: 18, text: "Y para señorear en el día y en la noche, y para apartar la luz y las tinieblas: y vió Dios que era bueno." },
        { n: 19, text: "Y fué la tarde y la mañana el día cuarto." },
        { n: 20, text: "Y dijo Dios: Produzcan las aguas reptil de ánima viviente, y aves que vuelen sobre la tierra, en la abierta expansión de los cielos." },
        { n: 21, text: "Y crió Dios las grandes ballenas, y toda cosa viva que anda arrastrando, que las aguas produjeron según su género, y toda ave alada según su especie: y vió Dios que era bueno." },
        { n: 22, text: "Y Dios los bendijo diciendo: Fructificad y multiplicad, y henchid las aguas en los mares, y las aves se multipliquen en la tierra." },
        { n: 23, text: "Y fué la tarde y la mañana el día quinto." },
      ] },
      { verses: [
        { n: 24, text: "Y dijo Dios: Produzca la tierra seres vivientes según su género, bestias y serpientes y animales de la tierra según su especie: y fué así." },
        { n: 25, text: "E hizo Dios animales de la tierra según su género, y ganado según su género, y todo animal que anda arrastrando sobre la tierra según su especie: y vió Dios que era bueno." },
      ] },
      { verses: [
        { n: 26, text: "Y dijo Dios: Hagamos al hombre á nuestra imagen, conforme á nuestra semejanza; y señoree en los peces de la mar, y en las aves de los cielos, y en las bestias, y en toda la tierra, y en todo animal que anda arrastrando sobre la tierra." },
        { n: 27, text: "Y crió Dios al hombre á su imagen, á imagen de Dios lo crió; varón y hembra los crió." },
        { n: 28, text: "Y los bendijo Dios; y díjoles Dios: Fructificad y multiplicad, y henchid la tierra, y sojuzgadla, y señoread en los peces de la mar, y en las aves de los cielos, y en todas las bestias que se mueven sobre la tierra." },
      ] },
      { verses: [
        { n: 29, text: "Y dijo Dios: He aquí que os he dado toda hierba que da simiente, que está sobre la haz de toda la tierra; y todo árbol en que hay fruto de árbol que da simiente, seros ha para comer." },
        { n: 30, text: "Y á toda bestia de la tierra, y á todas las aves de los cielos, y á todo lo que se mueve sobre la tierra, en que hay vida, toda hierba verde les será para comer: y fué así." },
        { n: 31, text: "Y vió Dios todo lo que había hecho, y he aquí que era bueno en gran manera. Y fué la tarde y la mañana el día sexto." },
      ] },
    ],
    crossRefs: [],
  },
  2: {
    book: "Génesis",
    chapter: 2,
    title: "El huerto de Edén",
    paragraphs: [
      { verses: [
        { n: 1, text: "Y FUERON acabados los cielos y la tierra, y todo su ornamento." },
        { n: 2, text: "Y acabó Dios en el día séptimo su obra que hizo, y reposó el día séptimo de toda su obra que había hecho." },
        { n: 3, text: "Y bendijo Dios al día séptimo, y santificólo, porque en él reposó de toda su obra que había Dios criado y hecho." },
      ] },
      { heading: "El hombre en el huerto de Edén", verses: [
        { n: 4, text: "Estos son los orígenes de los cielos y de la tierra cuando fueron criados, el día que Jehová Dios hizo la tierra y los cielos," },
        { n: 5, text: "Y toda planta del campo antes que fuese en la tierra, y toda hierba del campo antes que naciese: porque aun no había Jehová Dios hecho llover sobre la tierra, ni había hombre para que labrase la tierra;" },
        { n: 6, text: "Mas subía de la tierra un vapor, que regaba toda la faz de la tierra." },
        { n: 7, text: "Formó, pues, Jehová Dios al hombre del polvo de la tierra, y alentó en su nariz soplo de vida; y fué el hombre en alma viviente." },
      ] },
      { verses: [
        { n: 8, text: "Y había Jehová Dios plantado un huerto en Edén al oriente, y puso allí al hombre que había formado." },
        { n: 9, text: "Y había Jehová Dios hecho nacer de la tierra todo árbol delicioso á la vista, y bueno para comer: también el árbol de vida en medio del huerto, y el árbol de ciencia del bien y del mal." },
        { n: 10, text: "Y salía de Edén un río para regar el huerto, y de allí se repartía en cuatro ramales." },
        { n: 11, text: "El nombre del uno era Pisón: éste es el que cerca toda la tierra de Havilah, donde hay oro:" },
        { n: 12, text: "Y el oro de aquella tierra es bueno: hay allí también bdelio y piedra cornerina." },
        { n: 13, text: "El nombre del segundo río es Gihón: éste es el que rodea toda la tierra de Etiopía." },
        { n: 14, text: "Y el nombre del tercer río es Hiddekel: éste es el que va delante de Asiria. Y el cuarto río es el Eufrates." },
      ] },
      { verses: [
        { n: 15, text: "Tomó, pues, Jehová Dios al hombre, y le puso en el huerto de Edén, para que lo labrara y lo guardase." },
        { n: 16, text: "Y mandó Jehová Dios al hombre, diciendo: De todo árbol del huerto comerás;" },
        { n: 17, text: "Mas del árbol de ciencia del bien y del mal no comerás de él; porque el día que de él comieres, morirás." },
      ] },
      { heading: "La mujer", verses: [
        { n: 18, text: "Y dijo Jehová Dios: No es bueno que el hombre esté solo; haréle ayuda idónea para él." },
        { n: 19, text: "Formó, pues, Jehová Dios de la tierra toda bestia del campo, y toda ave de los cielos, y trájolas á Adam, para que viese cómo les había de llamar; y todo lo que Adam llamó á los animales vivientes, ese es su nombre." },
        { n: 20, text: "Y puso Adam nombres á toda bestia y ave de los cielos y á todo animal del campo: mas para Adam no halló ayuda que estuviese idónea para él." },
      ] },
      { verses: [
        { n: 21, text: "Y Jehová Dios hizo caer sueño sobre Adam, y se quedó dormido: entonces tomó una de sus costillas, y cerró la carne en su lugar;" },
        { n: 22, text: "Y de la costilla que Jehová Dios tomó del hombre, hizo una mujer, y trájola al hombre." },
        { n: 23, text: "Y dijo Adam: Esto es ahora hueso de mis huesos, y carne de mi carne: ésta será llamada Varona, porque del varón fué tomada." },
        { n: 24, text: "Por tanto, dejará el hombre á su padre y á su madre, y allegarse ha á su mujer, y serán una sola carne." },
        { n: 25, text: "Y estaban ambos desnudos, Adam y su mujer, y no se avergonzaban." },
      ] },
    ],
    crossRefs: [],
  },
  3: {
    book: "Génesis",
    chapter: 3,
    title: "La caída del hombre",
    paragraphs: [
      { verses: [
        { n: 1, text: "EMPERO la serpiente era astuta, más que todos los animales del campo que Jehová Dios había hecho; la cual dijo á la mujer: ¿Conque Dios os ha dicho: No comáis de todo árbol del huerto?" },
        { n: 2, text: "Y la mujer respondió á la serpiente: Del fruto de los árboles del huerto comemos;" },
        { n: 3, text: "Mas del fruto del árbol que está en medio del huerto dijo Dios: No comeréis de él, ni le tocaréis, porque no muráis." },
        { n: 4, text: "Entonces la serpiente dijo á la mujer: No moriréis;" },
        { n: 5, text: "Mas sabe Dios que el día que comiereis de él, serán abiertos vuestros ojos, y seréis como dioses sabiendo el bien y el mal." },
        { n: 6, text: "Y vió la mujer que el árbol era bueno para comer, y que era agradable á los ojos, y árbol codiciable para alcanzar la sabiduría; y tomó de su fruto, y comió; y dió también á su marido, el cual comió así como ella." },
        { n: 7, text: "Y fueron abiertos los ojos de entrambos, y conocieron que estaban desnudos: entonces cosieron hojas de higuera, y se hicieron delantales." },
      ] },
      { verses: [
        { n: 8, text: "Y oyeron la voz de Jehová Dios que se paseaba en el huerto al aire del día: y escondióse el hombre y su mujer de la presencia de Jehová Dios entre los árboles del huerto." },
        { n: 9, text: "Y llamó Jehová Dios al hombre, y le dijo: ¿Dónde estás tú?" },
        { n: 10, text: "Y él respondió: Oí tu voz en el huerto, y tuve miedo, porque estaba desnudo; y escondíme." },
        { n: 11, text: "Y díjole: ¿Quién te enseñó que estabas desnudo? ¿Has comido del árbol de que yo te mandé no comieses?" },
        { n: 12, text: "Y el hombre respondió: La mujer que me diste por compañera me dió del árbol, y yo comí." },
        { n: 13, text: "Entonces Jehová Dios dijo á la mujer: ¿Qué es lo que has hecho? Y dijo la mujer: La serpiente me engañó, y comí." },
      ] },
      { heading: "Sentencia de Dios", verses: [
        { n: 14, text: "Y Jehová Dios dijo á la serpiente: Por cuanto esto hiciste, maldita serás entre todas las bestias y entre todos los animales del campo; sobre tu pecho andarás, y polvo comerás todos los días de tu vida:" },
        { n: 15, text: "Y enemistad pondré entre ti y la mujer, y entre tu simiente y la simiente suya; ésta te herirá en la cabeza, y tú le herirás en el calcañar." },
      ] },
      { verses: [
        { n: 16, text: "A la mujer dijo: Multiplicaré en gran manera tus dolores y tus preñeces; con dolor parirás los hijos; y á tu marido será tu deseo, y él se enseñoreará de ti." },
      ] },
      { verses: [
        { n: 17, text: "Y al hombre dijo: Por cuanto obedeciste á la voz de tu mujer, y comiste del árbol de que te mandé diciendo, No comerás de él; maldita será la tierra por amor de ti; con dolor comerás de ella todos los días de tu vida;" },
        { n: 18, text: "Espinos y cardos te producirá, y comerás hierba del campo;" },
        { n: 19, text: "En el sudor de tu rostro comerás el pan hasta que vuelvas á la tierra; porque de ella fuiste tomado: pues polvo eres, y al polvo serás tornado." },
      ] },
      { verses: [
        { n: 20, text: "Y llamó el hombre el nombre de su mujer, Eva; por cuanto ella era madre de todos los vivientes." },
        { n: 21, text: "Y Jehová Dios hizo al hombre y á su mujer túnicas de pieles, y vistiólos." },
        { n: 22, text: "Y dijo Jehová Dios: He aquí el hombre es como uno de Nos sabiendo el bien y el mal: ahora, pues, porque no alargue su mano, y tome también del árbol de la vida, y coma, y viva para siempre:" },
        { n: 23, text: "Y sacólo Jehová del huerto de Edén, para que labrase la tierra de que fué tomado." },
        { n: 24, text: "Echó, pues, fuera al hombre, y puso al oriente del huerto de Edén querubines, y una espada encendida que se revolvía á todos lados, para guardar el camino del árbol de la vida." },
      ] },
    ],
    crossRefs: [],
  },
};

/** Cross references keyed by chapter -> verse. Letters are assigned in order. */
export const CROSS_REFS: Record<number, Record<number, string>> = {
  1: {
    3: "2 Co. 4.6.",
    8: "2 P. 3.5.",
    26: "1 Co. 11.7.",
    27: "Mt. 19.4; Mr. 10.6.",
    28: "Gn. 5.1-2.",
  },
  2: {
    2: "He. 4.4, 10.",
    7: "1 Co. 15.45.",
    24: "Mt. 19.5; Mr. 10.7-8; 1 Co. 6.16; Ef. 5.31.",
  },
  3: {
    4: "2 Co. 11.3.",
    15: "Ro. 16.20; Ap. 12.9.",
    19: "Ec. 12.7.",
  },
};

export const CHAPTER_COUNT = 50;
