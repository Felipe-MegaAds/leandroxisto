/* ==========================================================================
   LÓGICA JAVASCRIPT - LEANDRO XISTO ADVOCACIA (VERSÃO FINAL COM MAPA E SERVIÇOS BRANCOS)
   ==========================================================================
   Este arquivo controla toda a interatividade da página:
   - Header sticky
   - Paralaxe de fundo
   - Menu hambúrguer mobile
   - FAQ Accordion
   - Animação no scroll (Scroll Reveal)
   - Balão do WhatsApp que SÓ abre quando o botão flutuante for clicado.
   ========================================================================== */

// Aguarda o carregamento completo do DOM antes de inicializar os scripts
document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. MONITORAMENTO DO HEADER STICKY
     ------------------------------------------------------------------------
     Adiciona efeito de vidro fosco quando a rolagem vertical for maior que 40px.
  */
  const headerSite = document.querySelector('.header-site');
  
  const monitorarScrollHeader = () => {
    if (window.scrollY > 40) {
      headerSite.classList.add('scrolled');
    } else {
      headerSite.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', monitorarScrollHeader);
  monitorarScrollHeader();


  /* ------------------------------------------------------------------------
     2. PARALAXE SUTIL NAS ESFERAS LUMINOSAS DE FUNDO
     ------------------------------------------------------------------------
     Move levemente as esferas de fundo com o deslocamento do cursor do mouse.
  */
  const orbs = document.querySelectorAll('.bg-orb');
  
  window.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 30;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 30;

    orbs.forEach((orb, index) => {
      const fatorSensibilidade = (index + 1) * 0.3;
      orb.style.transform = `translate(${mouseX * fatorSensibilidade}px, ${mouseY * fatorSensibilidade}px)`;
    });
  });


  /* ------------------------------------------------------------------------
     3. MENU HAMBÚRGUER MOBILE RESPONSIVO
     ------------------------------------------------------------------------
     Alterna o menu mobile e trava o scroll do corpo da página quando ativo.
  */
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const estaAberto = menuToggle.classList.toggle('open');
      navMenu.classList.toggle('active');
      document.body.style.overflow = estaAberto ? 'hidden' : 'auto';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
      });
    });
  }


  /* ------------------------------------------------------------------------
     4. ACCORDION DAS PERGUNTAS FREQUENTES (FAQ)
     ------------------------------------------------------------------------
     Abre e fecha as respostas de forma sanfonada mantendo apenas uma aberta.
  */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionButton = item.querySelector('.faq-question');
    const answerContainer = item.querySelector('.faq-answer');

    if (questionButton && answerContainer) {
      questionButton.addEventListener('click', () => {
        const jaEstaAtivo = item.classList.contains('active');

        // Fecha os demais itens ativos
        faqItems.forEach(outroItem => {
          outroItem.classList.remove('active');
          const outraResposta = outroItem.querySelector('.faq-answer');
          if (outraResposta) {
            outraResposta.style.maxHeight = null;
          }
        });

        // Caso o item clicado estivesse fechado, calcula sua altura e abre
        if (!jaEstaAtivo) {
          item.classList.add('active');
          answerContainer.style.maxHeight = answerContainer.scrollHeight + 'px';
        }
      });
    }
  });


  /* ------------------------------------------------------------------------
     5. REVELAÇÃO ESCALONADA AO ROLAR A PÁGINA (SCROLL REVEAL SUAVE)
     ------------------------------------------------------------------------
     Anima os elementos à medida que aparecem no campo de visão do usuário,
     incluindo cartões de serviços, mapa e diferenciais.
  */
  const elementosParaAnimar = document.querySelectorAll(
    '.service-card, .differential-card, .faq-item, .about-card-frame, .hero-visual-card, .location-info-box, .map-iframe-container'
  );

  elementosParaAnimar.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${index % 3 * 0.12}s`;
  });

  const observerOpcoes = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observerInstance.unobserve(entry.target);
      }
    });
  }, observerOpcoes);

  elementosParaAnimar.forEach(el => observer.observe(el));


  /* ------------------------------------------------------------------------
     6. CONTROLE DO BOTÃO E BALÃO FLUTUANTE DO WHATSAPP (EXCLUSIVO POR CLIQUE)
     ------------------------------------------------------------------------
     O balão só é exibido se o usuário clicar no botão do WhatsApp.
     Não há temporizador automático nem acionamento por hover.
  */
  const whatsappWidget = document.querySelector('.whatsapp-widget');
  const whatsappBalloon = document.querySelector('.whatsapp-balloon');
  const whatsappFloatBtn = document.querySelector('.whatsapp-float-btn');
  const balloonCloseBtn = document.querySelector('.balloon-close-btn');

  if (whatsappFloatBtn && whatsappBalloon) {
    // Clique no botão flutuante: alterna a exibição do balão de conversa
    whatsappFloatBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // Evita o fechamento imediato no clique global
      whatsappBalloon.classList.toggle('active');
    });

    // Clique no botão (X) de fechar o balão
    if (balloonCloseBtn) {
      balloonCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappBalloon.classList.remove('active');
      });
    }

    // Clique em qualquer outro lugar fora do widget fecha o balão
    document.addEventListener('click', (e) => {
      if (whatsappWidget && !whatsappWidget.contains(e.target)) {
        whatsappBalloon.classList.remove('active');
      }
    });
  }

});
