//comic_archive.js was created by geno7
//adaptado: genera el archivo de MAIDSTONE (agrupado por arcos), del ANEXO y de los DIBUJOS a partir de comic_settings.js.
//no hace falta tocar este archivo para añadir páginas o arcos: se hace todo en comic_settings.js.

//AJUSTES DEL ARCHIVO
const archiveThumbs = true;   //mostrar miniaturas junto a cada página
const archiveNums = true;     //mostrar el número de página
const archiveNewestFirst = false; //true = las más recientes arriba

//MAIDSTONE: una sección por arco
(function writeMaidstone() {
    const s = series.maidstone;
    const container = document.querySelector(".archiveMaidstone");
    if (!s.pages.length) {
        container.appendChild(emptyNote());
        return;
    }
    s.arcs.forEach((arcTitle, index) => {
        const arcNum = index + 1;
        const pagesInArc = [];
        s.pages.forEach((p, i) => { if ((p.arc || 1) === arcNum) pagesInArc.push(i + 1); });

        const h3 = document.createElement("h3");
        h3.className = "archiveArc";
        h3.textContent = arcTitle;
        container.appendChild(h3);

        if (pagesInArc.length) {
            container.appendChild(buildTable(s, pagesInArc));
        } else {
            container.appendChild(emptyNote());
        }
    });
})();

//ANEXO: lista de minicómics
(function writeAnexo() {
    const s = series.anexo;
    const container = document.querySelector(".archiveAnexo");
    if (!s.pages.length) {
        container.appendChild(emptyNote());
        return;
    }
    container.appendChild(buildGrid(s));
})();

//DIBUJOS: galería de miniaturas grandes; cada una abre su página en dibujos.html
(function writeDibujos() {
    const s = series.dibujos;
    const container = document.querySelector(".archiveDrawings");
    if (!container) return;
    if (!s.pages.length) {
        container.appendChild(emptyNote());
        return;
    }
    container.appendChild(buildGrid(s, "drawingGrid", "drawingItem", "Dibujo "));
})();

//cuadrícula de miniaturas cuadradas (ANEXO y DIBUJOS)
function buildGrid(s, gridClass = "archiveGrid", itemClass = "archiveGridItem", fallbackTitle = "Minicómic ") {
    const grid = document.createElement("div");
    grid.className = gridClass;
    const nums = s.pages.map((p, i) => i + 1);
    const list = archiveNewestFirst ? nums.reverse() : nums;
    list.forEach((i) => {
        const data = s.pages[i - 1];
        const pgTitle = data.title || (fallbackTitle + i);
        const link = document.createElement("a");
        link.className = itemClass;
        link.href = `${s.viewer}?pg=${i}${navScrollTo}`;
        link.title = pgTitle + (data.date ? " (" + data.date + ")" : "");
        const img = document.createElement("img");
        img.alt = pgTitle;
        img.src = s.thumbFolder + "/" + image + i + "." + (s.thumbExt || thumbExt);
        img.loading = "lazy";
        img.onerror = function () { this.onerror = null; this.src = thumbDefaultPath; };
        link.appendChild(img);
        grid.appendChild(link);
    });
    return grid;
}

//below this point is stuff you don't really need to pay attention to if you're not super familiar with JS

function emptyNote() {
    const p = document.createElement("p");
    p.className = "archiveEmpty";
    p.textContent = emptyMessage;
    return p;
}

function buildTable(s, pageNums) {
    let archiveTable = document.createElement("TABLE");
    archiveTable.setAttribute("class", "archiveTable");

    const list = archiveNewestFirst ? [...pageNums].reverse() : pageNums;
    list.forEach((i) => {
        const data = s.pages[i - 1];
        let row = archiveTable.insertRow();

        let cellThumb = archiveThumbs ? row.insertCell() : 0;
        let cellNum = archiveNums ? row.insertCell() : 0;
        let cellTitle = row.insertCell();
        let cellDate = row.insertCell();

        let pgTitle = data.title || ("Página " + i);
        let pgDate = data.date || "";
        let pgThumb = s.thumbFolder + "/" + image + i + "." + thumbExt;

        //make the whole row a clickable link to the corresponding comic
        row.setAttribute("class", "archiveRow");
        let linkToComic = `${s.viewer}?pg=${i}${navScrollTo}`;
        row.addEventListener("click", () => {
            window.location.href = linkToComic;
        });

        if (archiveThumbs) {
            cellThumb.innerHTML = `<img alt="${pgTitle}" title="${pgTitle}" src="${pgThumb}" onerror="this.onerror=null;this.src='${thumbDefaultPath}'"/>`;
            cellThumb.setAttribute("class", "archiveCellThumb");
        }
        if (archiveNums) {
            cellNum.innerHTML = `<span><strong>${i}</strong></span>`;
            cellNum.setAttribute("class", "archiveCellNum");
        }

        cellTitle.innerHTML = `<span><strong>${pgTitle}</strong></span>`;
        cellTitle.setAttribute("class", "archiveCellTitle leftAlignTableText");
        cellDate.innerHTML = "<span> " + pgDate + " </span>";
        cellDate.setAttribute("class", "archiveCellDate");
    });
    return archiveTable;
}
