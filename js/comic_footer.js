//pie de página de toda la web: se escribe aquí una sola vez y aparece en cada página que tenga un <div class="writeFooter"></div>
//el año del copyright se actualiza solo
const footerYear = new Date().getFullYear();

document.querySelector(".writeFooter").innerHTML = `
    <footer align="center">
        <p>© ${footerYear} MisterOz y <a href="https://ko-fi.com/crimsonkalo">CrimsonKalo</a>. Todos los derechos reservados.</p>
        <p>Nexo, sus personajes, historias e ilustraciones son obra original de sus autores. Queda prohibida su reproducción, distribución o uso comercial sin permiso expreso.</p>
        <p><strong>Hecho con</strong></p>
        <a href="https://rarebit.neocities.org"><img src="img/rarebitlogo_small.png" height="30" alt="Rarebit" /></a>
    </footer>
`;
