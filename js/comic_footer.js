//the footer of the site would be handled in this javascript file, so you don't have to copypaste the whole thing onto every page.
//at the bottom of your page, but before the js script calls and the closing body tag, put an empty div with a class of "writeFooter"
document.querySelector(".writeFooter").innerHTML = `
    <footer align="center">
        <p>Aquí va el pie de página, donde puedes poner la información de copyright y demás.</p>
        <p>También hay un enlace a Rarebit. Tú decides si quitarlo o no, pero estaría genial dejarlo para correr la voz...</p>
        <p><strong>Hecho con</strong></p>
        <a href="https://rarebit.neocities.org"><img src="img/rarebitlogo_small.png" height = "30" /></a>
    </footer>
`;
