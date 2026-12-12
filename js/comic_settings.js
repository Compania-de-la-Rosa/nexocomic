//comic_settings.js was created by geno7, with much needed assistance from Dannarchy
//adaptado para dos series: MAIDSTONE (cómic principal, por arcos) y ANEXO (minicómics)

//////////////////////////////////////////////////////////////////
// CÓMO AÑADIR UNA PÁGINA
//
// 1. Sube la imagen a la carpeta de su serie:
//      Maidstone -> img/comics/maidstone/pg1.jpg, pg2.jpg, pg3.jpg...
//      Anexo     -> img/comics/anexo/pg1.jpg, pg2.jpg...
//      Dibujos   -> img/dibujos/pg1.jpg, pg2.jpg... (miniatura: img/thumbs/dibujos/pg1.jpg)
//    Si una página tiene varias imágenes: pg5_1.jpg, pg5_2.jpg (y pon imageFiles: 2)
// 2. (Opcional) Miniatura para el archivo: img/thumbs/maidstone/pg1.png, etc.
// 3. Añade su entrada en la lista "pages" de la serie, más abajo, copiando esta plantilla:
//
//      {
//          title: "Título de la página",      // si lo dejas vacío sale "Página X"
//          date: writeDate(2026, 12, 3),      // año, mes, día
//          altText: "",                       // descripción de la imagen (no se ve; la leen buscadores y lectores de pantalla)
//          imageFiles: 1,                     // cuántas imágenes forman la página
//          ext: "webp",                       // (opcional) formato si no es jpg: "png", "webp"...
//          arc: 1,                            // SOLO Maidstone: número del arco (ver "arcs")
//          credits: { label: "Dibujado y escrito por:", name: "Nombre", url: "https://..." }, // (opcional) créditos con enlace
//          captions: { 1: `<p>Texto narrativo.</p>` },  // (opcional) texto centrado en cursiva debajo de la imagen 1, 2...
//                                                        // para texto justificado con sangría: `<div class="prosa"><p>...</p></div>`
//          authorNotes: `<p>Notas de autor (admite HTML).</p>`,   // si se deja vacío, no sale la caja de notas
//      },
//
// El número de página es su posición en la lista (la primera es la 1).
// No hace falta actualizar ningún contador: el total se calcula solo.
//////////////////////////////////////////////////////////////////

const series = {
    maidstone: {
        name: "Maidstone",
        viewer: "index.html",                  // página donde se lee esta serie
        folder: "img/comics/maidstone",
        thumbFolder: "img/thumbs/maidstone",
        // Arcos de Maidstone, en orden. El arco 1 es el primero de la lista.
        // Para añadir uno nuevo, añade su nombre al final: "Arco 2: El regreso"
        arcs: [
            "Arco 1",
        ],
        pages: [
            // aquí van las páginas de Maidstone
            {
                title: "",
                date: writeDate(2026, 12, 8),
                altText: "Un puente de piedra con farolas lleva a un portón en arco, entre la niebla de un campo",
                imageFiles: 1,                 // si una página tiene varias viñetas: pgN_1.jpg, pgN_2.jpg... y subir este número
                arc: 1,
                captions: {
                    1: `<p>Parece un sueño. Estático e irresoluble. Casi como si el lugar hubiese sido extraído de un cuadro precioso: un campo cubierto por una niebla que flotaba a pocos metros del suelo, tan densa que apenas se podía ver un poco más allá de la palma de la mano.</p>
                        <p>El frío se hacía cada vez más intenso, señal del fin del verano y el comienzo del otoño.</p>`,
                },
                authorNotes: ``,
            },
            {
                title: "",
                date: writeDate(2026, 12, 8),
                altText: "El portero de Maidstone, de espaldas con su uniforme, frente a un calendario de septiembre de 2023",
                imageFiles: 1,                 // si una página tiene varias viñetas: pgN_1.jpg, pgN_2.jpg... y subir este número
                arc: 1,
                captions: {
                    1: `<div class="prosa"><p>Lejos de todo —de la escuela, del puente y de la ciudad—, una pequeña cabaña dejaba escapar el humo de su chimenea, en medio del camino hacia aquel puente de piedra de gran marco adornado, rejas y portón de acero negro.</p>
                        <p>Dentro, tras las ventanas empañadas, un hombre despertaba al son de un reloj. Su mano ya conocía el recorrido; sabía bien dónde tocar para apagar esa maldita alarma.</p>
                        <p>Poco a poco, entre gruñidos, se levantó y tomó los lentes que había dejado a un costado de la cama. La estufa estaba prácticamente sofocada. Miró a su alrededor y comenzó la rutina de la mañana que llevaba repitiendo por décadas.</p>
                        <p>El portero de Maidstone tenía hoy un trabajo particular. Uno que se repetía todos los años, como un rito; uno que ya había hecho días antes, pero que ahora, por fin, debía hacer oficialmente y con mucho más rigor.</p>
                        <p>Se puso el uniforme y se arregló el cabello y la barba, canosa, con pequeños destellos negruzcos de lo que alguna vez fue una cabellera preciosa.</p></div>`,
                },
                authorNotes: ``,
            },
            {
                title: "",
                date: writeDate(2026, 12, 8),
                altText: "El portero, con abrigo y bufanda, junto al portón abierto; al fondo, un camino sube hacia los edificios de Maidstone",
                imageFiles: 1,
                arc: 1,
                captions: {
                    1: `<div class="prosa"><p>Tras acomodarse sus pequeños lentes de lectura, salió envuelto en su grueso abrigo. Intentó ajustarse la bufanda alrededor del cuello y luego escondió las manos en los bolsillos antes de acercarse al pesado portón de acero negro.</p>
                        <p>Con ceremonia, abrió sus puertas, ayudándose de los mecanismos que la escuela había incorporado con los años, y dio paso a un nuevo año escolar en Maidstone.</p></div>`,
                },
                authorNotes: ``,
            },
            {
                title: "",
                date: writeDate(2026, 12, 12),
                altText: "El símbolo de Maidstone: una mujer con un bebé en un brazo y una espada en la otra mano, ante un castillo en una isla del lago",
                imageFiles: 1,
                arc: 1,
                captions: {
                    1: `<div class="prosa"><p>Maidstone fue fundada allá cuando los castillos y los caballeros aún eran cosa frecuente, en una pequeña isla del lago al sur de Norwich. El símbolo de la escuela es una mujer que sostiene a un bebé en un brazo y una espada en la otra mano: símbolo de la enseñanza y la protección de los jóvenes en este pequeño santuario en mitad del lago.</p></div>`,
                },
                authorNotes: ``,
            },
            {
                title: "",
                date: writeDate(2026, 12, 12),
                altText: "Una calle de la isla con casas antiguas: estudiantes con maletas, un coche con un padre y su hijo y alumnas en la entrada de una casa",
                imageFiles: 1,
                arc: 1,
                captions: {
                    1: `<div class="prosa"><p>Allí volvían los jóvenes a su escuela, a su internado, a sus casas. Los antiguos alumnos regresaban tras el verano junto a sus padres, gente influyente que caminaba y conducía por las calles con aires de suficiencia, preparándose para la inauguración del año escolar. Otros jóvenes se integraban por primera vez, no solo al primer año, sino también a otros cursos, maravillados con los lujos y la exclusividad que podía ofrecerles este pequeño paraíso.</p>
                        <p>Por toda la isla se alzaban hermosas construcciones antiguas, remodeladas ya infinidad de veces en el intento de conservar la elegancia de un pasado lejano. Casas de ladrillo con tejas negras y ventanas blancas, distintas entre sí sobre todo por sus jardines frontales, llenos de árboles y arbustos con flores de múltiples colores, que le daban vida a un lugar que, de no ser por sus flores, se vería lúgubre.</p></div>`,
                },
                authorNotes: ``,
            },
            {
                title: "",
                date: writeDate(2026, 12, 12),
                altText: "Mapa de Saint Maidstone: el camino principal se bifurca entre la Casa Timbrales, la Biblioteca y la Escuela",
                imageFiles: 1,
                arc: 1,
                captions: {
                    1: `<div class="prosa"><p>El camino principal se bifurcaba en dos avenidas alrededor de una plaza. Frente a ella se veía la gran biblioteca de la escuela, y en el centro de la plaza, un farol antiguo: el primero de sus faroles de aceite que marcó ya un viejo hito en su larga historia, que aún hoy se enciende religiosamente cada noche con débil brillo amarillento, opacado por los otros que hace tiempo habían sido reacondicionados con tecnología más moderna.</p>
                        <p>A un costado de la plaza se veía el lateral de la escuela, con su portería, su iglesia, sus aulas, su hall y todo lo demás. Pero aquello era irrelevante, pues lo principal era la fachada de la escuela, digna e imponente.</p></div>`,
                },
                authorNotes: `<p>Mapa provisional, sujeto a cambios.</p>`,
            },
            {
                title: "",
                date: writeDate(2026, 12, 12),
                altText: "Busto de Lorenzo Rosetti, primer rector y fundador de Maidstone, frente a la fachada de la escuela",
                imageFiles: 1,
                arc: 1,
                captions: {
                    1: `<div class="prosa"><p>Frente a ella se extendía una explanada gigantesca, despejada de bancas y de sitios para sentarse. Era un espacio amplio, con una única estatua: la de su primer rector, la persona que, después de Maidstone y su fundación formal, tomó oficialmente las riendas de la institución.</p></div>`,
                },
                authorNotes: ``,
            },
        ],
    },

    anexo: {
        name: "Anexo",
        viewer: "anexo.html",
        folder: "img/comics/anexo",
        thumbFolder: "img/thumbs/anexo",
        pages: [
            // aquí van los minicómics del Anexo (en este orden: el primero es el 1)
            {
                title: "Cap 1: Erik el agente",
                date: writeDate(2026, 12, 3),
                credits: {
                    label: "Dibujado y escrito por:",
                    name: "CrimsonKalo",
                    url: "https://ko-fi.com/crimsonkalo",
                },
                altText: "",
                imageFiles: 1,
                authorNotes: ``,
            },
            {
                title: "Cap 2: Theo sí nos traiciona",
                date: writeDate(2026, 12, 3),
                credits: {
                    label: "Dibujado y escrito por:",
                    name: "CrimsonKalo",
                    url: "https://ko-fi.com/crimsonkalo",
                },
                altText: "",
                imageFiles: 1,
                authorNotes: ``,
            },
            {
                title: "¡Alas de Ícaro!",
                date: writeDate(2026, 12, 3),
                credits: {
                    label: "Dibujado y escrito por:",
                    name: "CrimsonKalo",
                    url: "https://ko-fi.com/crimsonkalo",
                },
                altText: "",
                imageFiles: 1,
                authorNotes: ``,
            },
            {
                title: "AU - Donald el Malvado #1",
                date: writeDate(2026, 12, 3),
                altText: "",
                imageFiles: 1,
                authorNotes: ``,
            },
            {
                title: "AU - Donald el Malvado #2",
                date: writeDate(2026, 12, 3),
                altText: "",
                imageFiles: 1,
                authorNotes: ``,
            },
            {
                title: "AU - Donald el Malvado #2.2",
                date: writeDate(2026, 12, 3),
                altText: "",
                imageFiles: 1,                 // tira ampliada a 750px de ancho para que se lea el texto
                authorNotes: ``,
            },
            {
                title: "AU - Donald el Malvado #3",
                date: writeDate(2026, 12, 3),
                altText: "",
                imageFiles: 1,
                authorNotes: ``,
            },
        ],
    },

    dibujos: {
        name: "Dibujos",
        viewer: "dibujos.html",
        folder: "img/dibujos",
        thumbFolder: "img/thumbs/dibujos",
        thumbExt: "jpg",                       // miniaturas en jpg (pesan menos)
        // cada dibujo se ve en su propia página, con notas de autor opcionales (authorNotes)
        pages: [
            {
                title: "Tension",
                date: writeDate(2026, 12, 3),
                ext: "webp",
                altText: "Ilustración con varios personajes de Nexo y el cartel TENSION",
                authorNotes: ``,
            },
            {
                title: "Mothman",
                date: writeDate(2026, 12, 3),
                ext: "webp",
                altText: "Ilustración MOTHMAN: personaje rubio tapándose la cara con la mano",
                authorNotes: ``,
            },
            {
                title: "Nexo y otras historias del plano onírico",
                date: writeDate(2026, 12, 3),
                ext: "webp",
                altText: "Ilustración en grises con varios personajes de Nexo",
                credits: {
                    label: "Dibujado por:",
                    name: "CrimsonKalo",
                    url: "https://ko-fi.com/crimsonkalo",
                },
                authorNotes: ``,
            },
            {
                title: "NEXO",
                date: writeDate(2026, 12, 3),
                ext: "webp",
                altText: "Cuatro retratos de personajes formando la palabra NEXO",
                authorNotes: ``,
            },
            {
                title: "Lámina de insectos",
                date: writeDate(2026, 12, 3),
                ext: "webp",
                altText: "Una polilla con una rosa roja, una avispa, una abeja y una araña",
                authorNotes: ``,
            },
            {
                title: "I am an appetite, nothing more",
                date: writeDate(2026, 12, 3),
                ext: "jpg",
                altText: "Ilustración en morado y turquesa con el texto I AM AN APPETITE NOTHING MORE",
                authorNotes: ``,
            },
            {
                title: "Your rhinestone eyes",
                date: writeDate(2026, 12, 3),
                ext: "jpg",
                altText: "Personaje sonriente de pelo rizado en rojo con el texto YOUR RHINESTONE EYES ARE LIKE FACTORIES FAR AWAY",
                authorNotes: ``,
            },
            {
                title: "La polilla y la rosa",
                date: writeDate(2026, 12, 3),
                ext: "webp",
                altText: "Figura con alas de polilla luminosas junto a una rosa roja, rodeada de siluetas, con un poema en vertical",
                authorNotes: ``,
            },
            {
                title: "Fix your hearts or die",
                date: writeDate(2026, 12, 3),
                ext: "jpg",
                altText: "Póster de NEXO con el texto FIX YOUR HEARTS OR DIE y seis retratos de personajes",
                authorNotes: ``,
            },
        ],
    },
};

////////////////////////
//AJUSTES GENERALES
////////////////////////

const image = "pg"; //nombre base de los archivos de página (pg1.jpg, pg2.jpg...)
const imgPart = "_" //separador para páginas divididas en varias imágenes (pg2_1, pg2_2...)
const ext = "jpg"; //extensión de las páginas

const thumbExt = "png" //extensión de las miniaturas
const thumbDefaultPath = "img/thumbs/default.png" //miniatura por defecto si una página no tiene la suya

const navText = ["Primera","Anterior","Siguiente","Última"]; //texto alternativo de los botones de navegación
const navFiles = ["first","previous","next","last"]; //nombres de archivo de los botones (img/comicnav/nav_first.png...). déjalos en inglés
const navFolder = "img/comicnav"; //carpeta de los botones de navegación
const navExt = "png" //extensión de los botones
const navScrollTo = "#showComic"; //al cambiar de página, la web baja hasta este elemento. déjalo vacío ("") para desactivarlo

const emptyMessage = "¡Próximamente!"; //lo que se muestra cuando una serie aún no tiene páginas

////////////////////////
//NO HACE FALTA TOCAR NADA DE AQUÍ PARA ABAJO
////////////////////////

//serie de la página actual (el <body> de cada página lo indica con data-series="...")
const currentSeriesKey = (document.body && document.body.dataset.series) || "maidstone";
const currentSeries = series[currentSeriesKey];

const folder = currentSeries.folder;
const pgData = currentSeries.pages;
const maxpg = pgData.length;

let pg = Number(findGetParameter("pg")); //página actual, según la URL (?pg=3)
if (pg == 0 || pg > maxpg) {pg = maxpg;} //sin página indicada: muestra la más reciente. para empezar por la primera, cambia maxpg por 1
if (pg < 0) {pg = 1;}
pgData.forEach((p, i) => { p.pgNum = i + 1; }); //numera las páginas según su posición

function findGetParameter(parameterName) { //lee un parámetro de la URL
    let result = null,
    tmp = [];
    let items = location.search.substr(1).split("&");
    for (let index = 0; index < items.length; index++) {
        tmp = items[index].split("=");
        if (tmp[0] === parameterName) result = decodeURIComponent(tmp[1]);
    }
    return result;
}

function writeDate(year,month,day) { //fecha de publicación de la página
    const date = new Date(year,month-1,day)
    .toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" }) //formato español, p. ej. "16 mar 2021"
    return date
}
