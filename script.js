/* =========================================
   1. DADOS DOS EVENTOS
   ========================================= */
const eventData = [
  {
    title: "Show de Música Ao Vivo",
    dateFull: "02 de Dezembro - 19:30",
    location: "Palco Central da Praça",
    description:
      "Apresentação de artistas locais em um show aberto ao público com diversos gêneros musicais.",
  },
  {
    title: "Feira de Artesanato",
    dateFull: "06 de Dezembro - 08:30",
    location: "Corredor Norte",
    description:
      "Exposição de artesanato regional com mais de 20 expositores. Venha prestigiar a arte local.",
  },
  {
    title: "Workshop de Fotografia",
    dateFull: "15 de Janeiro - 15:00",
    location: "Sala de Reuniões 02",
    description:
      "Um workshop prático para iniciantes aprenderem a capturar a beleza da nossa cidade.",
  },
];

/* =========================================
   2. INICIALIZAÇÃO (AGUARDA O DOM CARREGAR)
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  // --- SELETORES GERAIS ---
  const eventItems = document.querySelectorAll(".event-item");

  // Elementos do Painel Desktop
  const desktopTitle = document.getElementById("event-title");
  const desktopDate = document.getElementById("event-date-full");
  const desktopLoc = document.getElementById("event-location");
  const desktopDesc = document.getElementById("event-desc");
  const desktopContentWrapper = document.querySelector(".details-content");

  // --- FUNÇÃO A: ATUALIZA O PAINEL (DESKTOP) ---
  function updateDesktopDetails(index) {
    if (!desktopContentWrapper) return; // Segurança

    // 1. Efeito Fade Out
    desktopContentWrapper.classList.add("changing");

    // 2. Troca conteúdo
    setTimeout(() => {
      const event = eventData[index];
      if (desktopTitle) desktopTitle.textContent = event.title;
      if (desktopDate) desktopDate.textContent = event.dateFull;
      if (desktopLoc) desktopLoc.textContent = event.location;
      if (desktopDesc) desktopDesc.textContent = event.description;

      // 3. Fade In
      desktopContentWrapper.classList.remove("changing");
    }, 300);
  }

  // --- FUNÇÃO B: ACCORDION (MOBILE) ---
  function toggleMobileAccordion(index, clickedItem) {
    // 1. Acha o container oculto dentro do item clicado
    const mobileDetailContainer = document.getElementById(
      `mobile-details-${index}`
    );

    if (!mobileDetailContainer) return;

    // 2. Verifica se já está aberto
    const isAlreadyOpen = mobileDetailContainer.style.display === "block";

    // 3. Fecha TODOS os outros primeiro
    document.querySelectorAll(".mobile-details").forEach((el) => {
      el.style.display = "none";
      el.parentElement.classList.remove("active");
    });

    // 4. Se não estava aberto, abre o atual
    if (!isAlreadyOpen) {
      const event = eventData[index];
      // Injeta HTML
      mobileDetailContainer.innerHTML = `
        <h3>${event.title}</h3>
        <p><strong>Dia/Hora:</strong> ${event.dateFull}</p>
        <p><strong>Local:</strong> ${event.location}</p>
        <p><strong>Detalhe:</strong>${event.description}</p>
      `;
      mobileDetailContainer.style.display = "block";
      clickedItem.classList.add("active");
    }
  }

  // --- EVENT LISTENERS DOS EVENTOS ---
  eventItems.forEach((item) => {
    item.addEventListener("click", function () {
      const index = this.getAttribute("data-index");
      const isMobile = window.innerWidth <= 1024;

      if (isMobile) {
        toggleMobileAccordion(index, this);
      } else {
        // Desktop
        eventItems.forEach((i) => i.classList.remove("active"));
        this.classList.add("active");
        updateDesktopDetails(index);
      }
    });
  });

  // Inicializa Desktop (se necessário)
  if (window.innerWidth > 1024 && eventItems.length > 0) {
    updateDesktopDetails(0);
  }

  /* =========================================
     3. MENU MOBILE (LÓGICA UNIFICADA)
     ========================================= */
  const menuBtn = document.querySelector(".mobile-menu-btn");
  const menuOverlay = document.querySelector(".mobile-menu-overlay");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const body = document.body;

  function toggleMenu() {
    if (!menuBtn) return;

    const isActive = menuBtn.classList.toggle("active");
    menuOverlay.classList.toggle("active");

    // Trava rolagem
    body.style.overflow = isActive ? "hidden" : "auto";
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", toggleMenu);
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggleMenu(); // Fecha ao clicar no link
    });
  });
});
