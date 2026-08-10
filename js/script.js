/* ==========================================================================
   LÓGICA JAVASCRIPT OTIMIZADA - LEANDRO XISTO ADVOCACIA
   ==========================================================================
   Este arquivo controla toda a interatividade da página de forma ultrafast:
   - Header sticky otimizado com requestAnimationFrame
   - Paralaxe leve com aceleração de hardware (GPU)
   - Menu hambúrguer mobile com prevenção de travamentos
   - FAQ Accordion com expansão suave
   - Animação de revelação no scroll (Scroll Reveal com IntersectionObserver)
   - Balão do WhatsApp interativo por clique.
   ========================================================================== */

// Aguarda o carregamento completo do DOM antes de inicializar os scripts de interatividade
document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
     1. MONITORAMENTO DO HEADER STICKY COM ALTA PERFORMANCE
     ------------------------------------------------------------------------
     Adiciona efeito de fundo acrílico na barra superior usando requestAnimationFrame
     para não bloquear o thread principal do navegador durante a rolagem.
  */
  const headerSite = document.querySelector('.header-site');
  let scrolleando = false;
  
  // Função que verifica a posição do scroll e adiciona a classe 'scrolled' sincronizada com os quadros da GPU
  const monitorarScrollHeader = () => {
    if (!scrolleando) {
      window.requestAnimationFrame(() => {
        if (window.scrollY > 40) {
          headerSite.classList.add('scrolled');
        } else {
          headerSite.classList.remove('scrolled');
        }
        scrolleando = false;
      });
      scrolleando = true;
    }
  };

  // Registra o ouvinte do evento scroll usando passive: true para rolagem contínua sem engasgos
  window.addEventListener('scroll', monitorarScrollHeader, { passive: true });
  monitorarScrollHeader();


  /* ------------------------------------------------------------------------
     2. PARALAXE SUTIL NAS ESFERAS DE FUNDO COM ACELERAÇÃO DE HARDWARE
     ------------------------------------------------------------------------
     Atualiza a posição das esferas luminosas apenas em desktops com mouse preciso,
     usando transform 3D e throttling por requestAnimationFrame.
  */
  const orbs = document.querySelectorAll('.bg-orb');
  
  // Executa o efeito de paralaxe somente se o dispositivo tiver ponteiro fino (mouse desktop)
  if (window.matchMedia('(pointer: fine)').matches && orbs.length > 0) {
    let mouseFrameSolicitado = false;
    let ultimoMouseX = 0;
    let ultimoMouseY = 0;

    // Captura a movimentação do ponteiro sem realizar cálculos de estilo síncronos no DOM
    window.addEventListener('mousemove', (e) => {
      ultimoMouseX = (e.clientX / window.innerWidth - 0.5) * 20;
      ultimoMouseY = (e.clientY / window.innerHeight - 0.5) * 20;

      // Executa a transformação 3D acelerada pela GPU sincronizada com a taxa de atualização do monitor
      if (!mouseFrameSolicitado) {
        window.requestAnimationFrame(() => {
          orbs.forEach((orb, index) => {
            const fatorSensibilidade = (index + 1) * 0.2;
            orb.style.transform = `translate3d(${ultimoMouseX * fatorSensibilidade}px, ${ultimoMouseY * fatorSensibilidade}px, 0)`;
          });
          mouseFrameSolicitado = false;
        });
        mouseFrameSolicitado = true;
      }
    }, { passive: true });
  }


  /* ------------------------------------------------------------------------
     3. MENU HAMBÚRGUER MOBILE RESPONSIVO
     ------------------------------------------------------------------------
     Alterna o menu mobile e bloqueia/libera a rolagem do corpo da página com segurança.
  */
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    // Alterna o estado do menu ao clicar no botão hambúrguer
    menuToggle.addEventListener('click', () => {
      const estaAberto = menuToggle.classList.toggle('open');
      navMenu.classList.toggle('active');
      document.body.style.overflow = estaAberto ? 'hidden' : 'auto';
    });

    // Fecha o menu automaticamente quando qualquer link de navegação for clicado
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
     Abre e fecha a resposta selecionada calculando dinamicamente a altura máxima.
  */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionButton = item.querySelector('.faq-question');
    const answerContainer = item.querySelector('.faq-answer');

    if (questionButton && answerContainer) {
      // Manipula a expansão do item selecionado e recolhe os demais
      questionButton.addEventListener('click', () => {
        const jaEstaAtivo = item.classList.contains('active');

        // Fecha todos os outros itens que estiverem abertos
        faqItems.forEach(outroItem => {
          outroItem.classList.remove('active');
          const outraResposta = outroItem.querySelector('.faq-answer');
          if (outraResposta) {
            outraResposta.style.maxHeight = null;
          }
        });

        // Abre o item atual calculando sua altura real em pixels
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
     Anima suavemente o surgimento dos elementos conforme entram na tela
     utilizando a API nativa IntersectionObserver (sem dependências externas).
  */
  const elementosParaAnimar = document.querySelectorAll(
    '.service-card, .differential-card, .faq-item, .about-card-frame, .hero-visual-card, .location-info-box, .map-iframe-container'
  );

  // Prepara o estilo inicial invisível com transformação acelerada na GPU
  elementosParaAnimar.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translate3d(0, 20px, 0)';
    el.style.transition = `opacity 0.5s ease, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${index % 3 * 0.1}s`;
    el.style.willChange = 'opacity, transform';
  });

  // Configuração do observador de interseção da tela
  const observerOpcoes = {
    root: null,
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  };

  // Instancia o observador nativo que dispara a animação apenas ao visualizar o elemento
  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translate3d(0, 0, 0)';
        // Remove a observação do elemento após ser exibido para liberar memória
        observerInstance.unobserve(entry.target);
      }
    });
  }, observerOpcoes);

  // Inicia o monitoramento de cada elemento selecionado
  elementosParaAnimar.forEach(el => observer.observe(el));


  /* ------------------------------------------------------------------------
     6. CONTROLE DO BOTÃO E BALÃO FLUTUANTE DO WHATSAPP (ACIONAMENTO POR CLIQUE)
     ------------------------------------------------------------------------
     Exibe o balão de conversa do WhatsApp exclusivamente quando clicado pelo usuário.
  */
  const whatsappWidget = document.querySelector('.whatsapp-widget');
  const whatsappBalloon = document.querySelector('.whatsapp-balloon');
  const whatsappFloatBtn = document.querySelector('.whatsapp-float-btn');
  const balloonCloseBtn = document.querySelector('.balloon-close-btn');

  if (whatsappFloatBtn && whatsappBalloon) {
    // Alterna a classe de exibição ativa ao clicar no botão do WhatsApp
    whatsappFloatBtn.addEventListener('click', (e) => {
      e.stopPropagation(); // Previne a propagação do clique para o document
      whatsappBalloon.classList.toggle('active');
    });

    // Fecha o balão se o botão de fechar (X) for acionado
    if (balloonCloseBtn) {
      balloonCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        whatsappBalloon.classList.remove('active');
      });
    }

    // Oculta o balão se o usuário clicar em qualquer área externa do site
    document.addEventListener('click', (e) => {
      if (whatsappWidget && !whatsappWidget.contains(e.target)) {
        whatsappBalloon.classList.remove('active');
      }
    });
  }

});

