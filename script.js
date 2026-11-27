/* ============================================================
   O.N.V. Cacunda — versão editorial
   ============================================================ */

document.documentElement.classList.add('js');

(function () {
  'use strict';

  const WHATSAPP = '244925558981';
  const TOTAL_FOTOS = 81;
  const INICIO_ARQUIVO = 30;

  /* Ano no rodapé */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* Menu mobile */
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('menu-mobile');

  const fecharMenu = () => {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
    menu.hidden = true;
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      if (menu.hidden) {
        menu.hidden = false;
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Fechar menu');
      } else {
        fecharMenu();
      }
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', fecharMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenu(); });
    document.addEventListener('click', e => {
      if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) fecharMenu();
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) fecharMenu(); });
  }

  /* Link ativo na navegação */
  const links = Array.from(document.querySelectorAll('.nav-desktop a, .menu-mobile nav a'));
  const secoes = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && secoes.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id));
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
    secoes.forEach(secao => observer.observe(secao));
  }

  /* Acordeão de processos */
  document.querySelectorAll('.acordeao__item button').forEach(botao => {
    botao.addEventListener('click', () => {
      const aberto = botao.getAttribute('aria-expanded') === 'true';
      const painel = document.getElementById(botao.getAttribute('aria-controls'));

      document.querySelectorAll('.acordeao__item button').forEach(outro => {
        outro.setAttribute('aria-expanded', 'false');
        const p = document.getElementById(outro.getAttribute('aria-controls'));
        if (p) p.hidden = true;
      });

      if (!aberto && painel) {
        botao.setAttribute('aria-expanded', 'true');
        painel.hidden = false;
      }
    });
  });

  /* Filtro do catálogo */
  const filtros = Array.from(document.querySelectorAll('.filtro'));
  const produtos = Array.from(document.querySelectorAll('.produto'));

  filtros.forEach(filtro => {
    filtro.addEventListener('click', () => {
      filtros.forEach(f => f.classList.toggle('is-active', f === filtro));
      produtos.forEach(p => {
        p.hidden = filtro.dataset.filtro !== 'todos' && p.dataset.categoria !== filtro.dataset.filtro;
      });
      const rail = document.getElementById('catalogo-rail');
      if (rail) rail.scrollLeft = 0;
    });
  });

  /* Pedidos de orçamento */
  const abrirWhatsApp = texto => {
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
  };

  document.querySelectorAll('[data-produto]').forEach(botao => {
    botao.addEventListener('click', () => {
      abrirWhatsApp('Olá! Gostaria de pedir um orçamento para: ' + botao.dataset.produto + '.');
    });
  });

  /* Arquivo fotográfico + lightbox */
  const grid = document.getElementById('arquivo-grid');
  const lightbox = document.getElementById('lightbox');
  const lbImg = lightbox && lightbox.querySelector('img');
  const lbCaption = lightbox && lightbox.querySelector('figcaption');
  const botaoFechar = lightbox && lightbox.querySelector('.lightbox__fechar');
  const botaoAnterior = lightbox && lightbox.querySelector('.lightbox__nav--prev');
  const botaoSeguinte = lightbox && lightbox.querySelector('.lightbox__nav--next');
  const contador = document.getElementById('arquivo-contador');
  const botaoMais = document.getElementById('arquivo-mais');

  let fotoAtual = 0;
  let ultimoFoco = null;
  const fotos = [];

  for (let n = 1; n <= TOTAL_FOTOS; n++) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'arquivo__item';
    botao.setAttribute('aria-label', 'Ampliar fotografia ' + n + ' de ' + TOTAL_FOTOS);
    const imagem = document.createElement('img');
    imagem.src = 'assets/galeria/foto-' + String(n).padStart(2, '0') + '.jpeg';
    imagem.alt = 'Fotografia ' + n + ' da O.N.V. Cacunda';
    imagem.loading = 'lazy';
    botao.appendChild(imagem);
    grid && grid.appendChild(botao);
    fotos.push({ botao, src: imagem.src, alt: imagem.alt });
    if (n > INICIO_ARQUIVO) botao.hidden = true;
  }

  const atualizarContador = visiveis => {
    if (contador) contador.textContent = visiveis + ' de ' + TOTAL_FOTOS + ' fotografias';
  };
  atualizarContador(INICIO_ARQUIVO);

  if (botaoMais) {
    botaoMais.addEventListener('click', () => {
      fotos.forEach(foto => { foto.botao.hidden = false; });
      botaoMais.hidden = true;
      atualizarContador(TOTAL_FOTOS);
    });
  }

  const mostrarFoto = indice => {
    if (!lightbox || !fotos.length) return;
    fotoAtual = (indice + fotos.length) % fotos.length;
    const foto = fotos[fotoAtual];
    lbImg.src = foto.src;
    lbImg.alt = foto.alt;
    lbCaption.textContent = 'Fotografia ' + (fotoAtual + 1) + ' de ' + TOTAL_FOTOS + ' — O.N.V. Cacunda';
  };

  const abrirLightbox = indice => {
    if (!lightbox) return;
    ultimoFoco = document.activeElement;
    mostrarFoto(indice);
    lightbox.hidden = false;
    document.body.classList.add('lightbox-aberto');
    if (botaoFechar) botaoFechar.focus();
  };

  const fecharLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lbImg.src = '';
    document.body.classList.remove('lightbox-aberto');
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  };

  fotos.forEach((foto, indice) => {
    foto.botao.addEventListener('click', () => abrirLightbox(indice));
  });

  if (botaoFechar) botaoFechar.addEventListener('click', fecharLightbox);
  if (botaoAnterior) botaoAnterior.addEventListener('click', () => mostrarFoto(fotoAtual - 1));
  if (botaoSeguinte) botaoSeguinte.addEventListener('click', () => mostrarFoto(fotoAtual + 1));
  if (lightbox) {
    lightbox.addEventListener('click', e => { if (e.target === lightbox) fecharLightbox(); });
    document.addEventListener('keydown', e => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') fecharLightbox();
      if (e.key === 'ArrowLeft') mostrarFoto(fotoAtual - 1);
      if (e.key === 'ArrowRight') mostrarFoto(fotoAtual + 1);
    });
  }

  /* Depoimentos */
  const depoimentos = [
    { texto: '“A equipa da O.N.V. Cacunda fabricou toda a cozinha industrial do nosso restaurante. Trabalho impecável, dentro do prazo e com excelente acabamento em inox.”', iniciais: 'JM', nome: 'João Manuel', cargo: 'Proprietário de Restaurante' },
    { texto: '“Equipamentos de excelente qualidade e equipa muito profissional na instalação. Recomendo a O.N.V. Cacunda para qualquer projeto de cozinha industrial.”', iniciais: 'LF', nome: 'Luísa Fernandes', cargo: 'Gestora Hoteleira' },
    { texto: '“Excelente assistência técnica e manutenção. Sempre disponíveis quando precisamos. Equipamentos fabricados sob medida com muita qualidade.”', iniciais: 'CA', nome: 'Carlos Alberto', cargo: 'Diretor de Operações' }
  ];

  const vozTexto = document.getElementById('voz-texto');
  const vozIniciais = document.getElementById('voz-iniciais');
  const vozNome = document.getElementById('voz-nome');
  const vozCargo = document.getElementById('voz-cargo');
  const vozContador = document.getElementById('voz-contador');
  const tabs = Array.from(document.querySelectorAll('.voz-tab'));
  let vozAtual = 0;

  const mostrarVoz = indice => {
    vozAtual = (indice + depoimentos.length) % depoimentos.length;
    const d = depoimentos[vozAtual];
    if (vozTexto) vozTexto.textContent = d.texto;
    if (vozIniciais) vozIniciais.textContent = d.iniciais;
    if (vozNome) vozNome.textContent = d.nome;
    if (vozCargo) vozCargo.textContent = d.cargo;
    if (vozContador) vozContador.textContent = String(vozAtual + 1).padStart(2, '0') + ' / 03';
    tabs.forEach((tab, i) => tab.classList.toggle('is-active', i === vozAtual));
  };

  const vozPrev = document.getElementById('voz-prev');
  const vozNext = document.getElementById('voz-next');
  if (vozPrev) vozPrev.addEventListener('click', () => mostrarVoz(vozAtual - 1));
  if (vozNext) vozNext.addEventListener('click', () => mostrarVoz(vozAtual + 1));
  tabs.forEach((tab, i) => tab.addEventListener('click', () => mostrarVoz(i)));

  /* Formulário via WhatsApp */
  const formulario = document.getElementById('formulario');
  const status = document.getElementById('form-status');

  if (formulario) {
    const mensagens = {
      nome: 'Informe o seu nome (mínimo 3 caracteres).',
      telefone: 'Informe um telefone válido (mínimo 9 dígitos).',
      email: 'Informe um e-mail válido.',
      mensagem: 'Escreva uma mensagem (mínimo 10 caracteres).'
    };

    const validar = campo => {
      const nome = campo.name;
      const valor = campo.value.trim();
      let erro = '';

      if (!valor) erro = mensagens[nome] || 'Campo obrigatório.';
      else if (nome === 'nome' && valor.length < 3) erro = mensagens.nome;
      else if (nome === 'telefone' && valor.replace(/\D/g, '').length < 9) erro = mensagens.telefone;
      else if (nome === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) erro = mensagens.email;
      else if (nome === 'mensagem' && valor.length < 10) erro = mensagens.mensagem;

      const wrapper = campo.closest('.campo');
      const erroEl = formulario.querySelector('[data-erro-for="' + nome + '"]');
      if (wrapper) wrapper.classList.toggle('has-erro', Boolean(erro));
      if (erroEl) erroEl.textContent = erro;
      campo.setAttribute('aria-invalid', erro ? 'true' : 'false');
      return !erro;
    };

    const campos = Array.from(formulario.querySelectorAll('input, textarea'));
    campos.forEach(campo => {
      campo.addEventListener('blur', () => validar(campo));
      campo.addEventListener('input', () => {
        if (campo.closest('.campo').classList.contains('has-erro')) validar(campo);
      });
    });

    formulario.addEventListener('submit', e => {
      e.preventDefault();
      if (!status) return;
      if (!campos.map(validar).every(Boolean)) {
        status.textContent = 'Revise os campos destacados antes de continuar.';
        status.classList.add('is-erro');
        const primeiro = formulario.querySelector('.has-erro input, .has-erro textarea');
        if (primeiro) primeiro.focus();
        return;
      }

      const texto =
        'Olá, O.N.V. Cacunda!\n\n' +
        'Nome: ' + formulario.elements.nome.value.trim() + '\n' +
        'Telefone: ' + formulario.elements.telefone.value.trim() + '\n' +
        'E-mail: ' + formulario.elements.email.value.trim() + '\n\n' +
        'Mensagem:\n' + formulario.elements.mensagem.value.trim();

      status.classList.remove('is-erro');
      status.textContent = 'Mensagem preparada. Confirme o envio na janela do WhatsApp que abriu.';
      abrirWhatsApp(texto);
    });
  }
})();
