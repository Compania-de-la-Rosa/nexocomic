//comic_show.js was created by geno7, with much needed assistance from Dannarchy

//this is the script that actually displays the comics, nav and comic title on the page. 

//below are what's called some "function calls", each one is responsible for making an element of the page. to get something to actually show up on the page, all you'd need to do is make a div with a class that has the same name as the function call. i.e. writeNav shows comic navigation, to show it on a page youd use <div class="writeNav"></div> wherever you want it to be. You can even put multiple divs with that same class name and it'll display multiple instances of the navigation.

//a couple of the function calls have toggles too.



if (maxpg == 0) {
  //la serie todavía no tiene páginas: mostrar un aviso en lugar del cómic
  document.querySelector(".writePageClickable").innerHTML = `<h2 class="emptySeries">${emptyMessage}</h2>`;
  const notes = document.querySelector("#authorNotes");
  if (notes) notes.style.display = "none";
} else {

writeNav(true); //show navigation for comic pages. to toggle either images or text for nav, set this to true or false.

writePageTitle(".writePageTitle", true, " - "); //write title of page. true/false

writePageClickable(".writePageClickable",true); //show the current page. to toggle whether pages can be clicked to move to the next one, set this to true or false.

writeAuthorNotes(".writeAuthorNotes");

keyNav(); //enables navigation through the comic with the arrow keys and WSAD. It doesn't need a div with a class name, it automatically works. delete or comment out (add // at the beginning) here to disable.

// below this point is more under-the-hood type stuff that we only encourage messing with if you're more familiar with js, 
// but it's still commented as extensively as possible anyway just in case

}

//SHOW COMIC PAGE, with clickable link
//créditos opcionales debajo del cómic, p. ej. "Dibujado y escrito por: Nombre" (con enlace si hay url)
function creditsHtml() {
    const cr = pgData[pg - 1] && pgData[pg - 1].credits;
    if (!cr || !cr.name) return "";
    const who = cr.url
      ? `<a href="${cr.url}" target="_blank" rel="noopener">${cr.name}</a>`
      : cr.name;
    return `<p class="pageCredits">${cr.label ? cr.label + " " : ""}${who}</p>`;
}

function writePageClickable(div,clickable) {
    if (!clickable) {
        document.querySelector(div).innerHTML = `<div class="comicPage">${writePage()}</div>${creditsHtml()}`; //display comic page without link
    } else if (pg < maxpg) {
        //check whether comic is on the last page
        document.querySelector(div).innerHTML = `<div class="comicPage"><a href="?pg=${pg + 1}${navScrollTo}"/>${writePage()}</a></div>${creditsHtml()}`; //display comic page and make it so that clicking it will lead you to the next page
    } else {
        document.querySelector(div).innerHTML = `<div class="comicPage">${writePage()}</div>${creditsHtml()}`; //display comic page without link
    }
}

function writePageTitle(div,toggleNum, char) {
  if (pgData.length >= pg) {
    //display title of current page
    const title = pgData[pg - 1].title || ("Página " + pg); //sin título: "Página X"
    document.querySelector(div).innerHTML = `<h1>${title}</h1>`;
    if (toggleNum && pgData[pg - 1].title) {
        //toggle whether you want to display the page number
        document.querySelector(div).innerHTML = `<h1>${pgData[pg - 1].pgNum + char + title}</h1>`; //char denotes a separating character between the number and the title
    }
  }
}

function writeAuthorNotes(div) { //display author notes
  if (pgData.length >= pg) {
    const notes = (pgData[pg-1].authorNotes || "").trim();
    const box = document.querySelector("#authorNotes");
    if (!notes && box) box.style.display = "none"; //sin notas: ocultar la caja "Notas de autor"
    return document.querySelector(div).innerHTML = notes
  }
}

//texto narrativo (centrado y en cursiva) que va debajo de una viñeta: se define en "captions" de cada página
function panelText(part) {
  const caps = pgData[pg - 1] && pgData[pg - 1].captions;
  const txt = caps && caps[part];
  return txt ? `<div class="panelText">${txt}</div>` : "";
}

//function used to split pages into multiple images if needed, and add alt text
function writePage() {
  let partExtension = ""; //part extension to add to the url if the image is split into multiple parts
  let altText = ""; //variable for alt text
  const pageExt = (pgData[pg - 1] && pgData[pg - 1].ext) || ext; //cada página puede indicar su formato (p. ej. ext: "webp"); si no, se usa el general
  let path = (folder != "" ? folder + "/" : "") + image + pg + partExtension + "." + pageExt; //path for your comics made out of variables strung together
  let page = ``;

  if (pgData.length < pg) { //if the array is blank or not long enough to have an entry for this page
    //debug
    console.log("page code to insert - " + page);
    console.log("alt text to print - " + altText);
    //
    page = `<img alt="` + altText + `" title="` + altText + `" src="` + path + `" />`;
    return page;
  } else if (pgData.length >= pg) { //if the array is not blank, and if its at least long enough to have an entry for the current page

    altText = pgData[pg - 1].altText || ""; //set alt text to the text defined in the array

    if (pgData[pg-1].imageFiles > 1) { //if theres more than one page segment
    for (let i = 1; i < pgData[pg-1].imageFiles+1; i++) { //for loop to put all the parts of the image on the webpage
      partExtension = imgPart + i.toString();
      path = (folder != "" ? folder + "/" : "") + image + pg + partExtension + "." + pageExt; //reinit path (there has to be a less dumb way to do this)
      if (i > 1) {page += `<br/>`} //add line break
      page += `<img alt="` + altText + `" title="` + altText + `" src="` + path + `" />`; //add page segment
      page += panelText(i); //texto narrativo debajo de esta viñeta, si lo hay
      }
    } else {
      page = `<img alt="` + altText + `" title="` + altText + `" src="` + path + `" />` + panelText(1);
    }
    //debug
    console.log("page code to insert - " + page);
    console.log("alt text to print - " + altText);
    //
    return page;
  }
}

function imgOrText(setImg,navTextSet) { //function that writes the indicated nav button as either an image or text

  if (setImg) { //if its an image
    return `<img src="` + navFolder + `/nav_` + navFiles[navTextSet] + `.` + navExt + `" alt="` + navText[navTextSet] + `" />`;
  } else {
    return navText[navTextSet];
  }
}

function writeNav(imageToggle) {
    let writeNavDiv = document.querySelectorAll(".writeNav");
    writeNavDiv.forEach(function(element) {
      element.innerHTML = `<div class="comicNav">
        ${firstButton()}
        ${divider()}
        ${prevButton()}
        ${divider()}
        ${nextButton()}
        ${divider()}
        ${lastButton()}
        </div>
        `;})

    function firstButton() {
        //FIRST BUTTON
        if (pg > 1) {
            //wait until page 2 to make button active
            return `<a href="?pg=` + 1 + navScrollTo + `"/>` + imgOrText(imageToggle, 0) + `</a>`;
        } else {
            if (!imageToggle) {
                return imgOrText(imageToggle, 0);
            } else {
                return ``;
            }
        }
    }

    function divider() {
        //divider
        if (!imageToggle) {
            return ` | `;
        }
        return ``;
    }

    function prevButton() {
        //PREV BUTTON
        if (pg > 1) {
            //wait until page 2 to make button active
            return `<a href="?pg=` + (pg - 1) + navScrollTo + `"/>` + imgOrText(imageToggle, 1) + `</a>`;
        } else {
            if (!imageToggle) {
                return imgOrText(imageToggle, 1);
            } else {
                return ``;
            }
        }
    }

    function nextButton() {
        //NEXT BUTTON
        if (pg < maxpg) {
            //only make active if not on the last page
            return `<a href="?pg=` + (pg + 1) + navScrollTo + `"/>` + imgOrText(imageToggle, 2) + `</a>`;
        } else {
            if (!imageToggle) {
                return imgOrText(imageToggle, 2);
            } else {
                return ``;
            }
        }
    }

    function lastButton() {
        //LAST BUTTON
        if (pg < maxpg) {
            //only make active if not on last page
            return `<a href="?pg=` + maxpg + navScrollTo + `"/>` + imgOrText(imageToggle, 3) + `</a>`;
        } else {
            if (!imageToggle) {
                return imgOrText(imageToggle, 3);
            } else {
                return ``;
            }
        }
    }
}

//KEYBOARD NAVIGATION
function keyNav() {
  document.addEventListener("keydown", (e) => {
  if ((e.key == 'ArrowRight' || e.key.toLowerCase() == 'd') && pg < maxpg) { //right arrow or D goes to next page
    window.location.href = "?pg=" + (pg + 1) + navScrollTo;
  } else if ((e.key == "ArrowLeft" || e.key.toLowerCase() == "a") && pg > 1) { //left arrow or A goes to previous page
    window.location.href = "?pg=" + (pg - 1) + navScrollTo;
  } else if (e.key.toLowerCase() == "w") { //W scrolls up
    window.scrollBy({ top: -30 });
  } else if (e.key.toLowerCase() == "s") { //S scrolls down
    window.scrollBy({ top: 30 });
  }
});};
