const SITE_ROOT = document.body.dataset.root || ".";

const headerHTML = `
<header class="site-header">
    <nav class="navbar" aria-label="Navegação principal">
        <a class="logo" href="${SITE_ROOT}/index.html">DANIEL<span>.INFRA</span></a>

        <button
            class="menu-toggle"
            type="button"
            aria-label="Abrir menu"
            aria-expanded="false"
            aria-controls="nav-menu"
        >
            <span class="bar" aria-hidden="true"></span>
            <span class="bar" aria-hidden="true"></span>
            <span class="bar" aria-hidden="true"></span>
        </button>

        <ul class="nav-menu" id="nav-menu">
            <li><a class="nav-link" data-page="index" href="${SITE_ROOT}/index.html">Início</a></li>
            <li><a class="nav-link" data-page="projetos" href="${SITE_ROOT}/projetos.html">Projetos</a></li>
            <li><a class="nav-link" href="${SITE_ROOT}/index.html#competencias">Competências</a></li>
            <li><a class="nav-link" href="#contato">Contato</a></li>
        </ul>
    </nav>
</header>
`;

const footerHTML = `
<footer class="site-footer" id="contato">
    <p>© <span class="footer-year">2026</span> Daniel de Oliveira Ribeiro. Todos os direitos reservados.</p>

    <div class="footer-links">
        <a href="https://www.linkedin.com/in/daniel-ribeiro-02500b1a6/" aria-label="LinkedIn">LinkedIn</a>
        <a href="https://github.com/Dan-ribeiro" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="mailto:danieloliveirar14@gmail.com">E-mail</a>
    </div>
</footer>
`;

document.querySelector("[data-component='header']")?.insertAdjacentHTML("afterbegin", headerHTML);
document.querySelector("[data-component='footer']")?.insertAdjacentHTML("afterbegin", footerHTML);

const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const siteHeader = document.querySelector(".site-header");

function setMenu(open) {
    if (!menuButton || !navMenu) return;
    navMenu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

// Abre/fecha pelo botão (o ícone ☰ vira ✕ com animação, via CSS)
menuButton?.addEventListener("click", () => {
    setMenu(!navMenu.classList.contains("open"));
});

// Fecha ao clicar em um link
document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

// Fecha com a tecla Esc
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu?.classList.contains("open")) {
        setMenu(false);
        menuButton.focus();
    }
});

// Fecha ao clicar fora do menu
document.addEventListener("click", (event) => {
    if (navMenu?.classList.contains("open") && !siteHeader.contains(event.target)) {
        setMenu(false);
    }
});

// Fecha se a tela voltar para o tamanho de desktop
window.matchMedia("(min-width: 781px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
});

// Sombra suave no cabeçalho ao rolar a página
function updateHeaderShadow() {
    siteHeader?.classList.toggle("scrolled", window.scrollY > 10);
}
window.addEventListener("scroll", updateHeaderShadow, { passive: true });
updateHeaderShadow();

// Marca o link da página atual (busca só entre os links, não no <body>)
const currentPage = document.body.dataset.page;
document.querySelector(`.nav-link[data-page="${currentPage}"]`)?.classList.add("active");

// Ano do rodapé sempre atualizado
document.querySelectorAll(".footer-year").forEach((el) => {
    el.textContent = new Date().getFullYear();
});
