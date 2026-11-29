/* Cabeçalho, rodapé e conteúdo dinâmico do site. */
(function () {
  "use strict";

  var S = window.SITE;
  var page = document.body.getAttribute("data-page");

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function initials(nome) {
    var p = nome.replace(/^(Nome d[oa]|Nome)\s*/i, "").trim().split(/\s+/);
    var a = (p[0] || "?").charAt(0);
    var b = p.length > 1 ? p[p.length - 1].charAt(0) : "";
    return (a + b).toUpperCase();
  }
  function $(sel, root) { return (root || document).querySelector(sel); }

  /* ---------- Menu e subseções (dropdown) ---------- */
  function slug(t) {
    return String(t).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  /* REGRA DO PROJETO: cada seção ou filtro de uma página tem um link aqui, no dropdown do menu.
     Ao criar uma seção, página ou filtro novo, adicione-o na lista do item correspondente.
     Cada subseção é [nome, link, descrição opcional]. As listas vêm dos dados em js/data.js. */
  var SUBS = {
    sobre: function () {
      var l = [["Quem somos", "sobre.html#quem-somos"], ["Missão", "sobre.html#missao"],
               ["Visão", "sobre.html#visao"], ["Valores", "sobre.html#valores"]];
      if (window.SOBRE && String(window.SOBRE.historia || "").trim()) l.push(["História", "sobre.html#historia"]);
      return l;
    },
    solucoes: function () {
      return window.SOLUCOES.map(function (s) { return [s.nome, "solucoes.html#" + s.id, s.subtitulo]; });
    },
    projetos: function () {
      return window.PROJETOS.map(function (p) { return p.area; })
        .filter(function (a, i, arr) { return arr.indexOf(a) === i; })
        .map(function (a) { return [a, "projetos.html?area=" + encodeURIComponent(a)]; });
    },
    radar: function () {
      return window.SOLUCOES.map(function (s) { return [s.nome, "radar.html?area=" + encodeURIComponent(s.nome)]; });
    },
    equipe: function () {
      var l = window.DIRETORIAS.map(function (d) { return [d, "equipe.html#grupo-" + slug(d)]; });
      if (window.EQUIPE.some(function (m) { return !m.diretoria; })) l.push(["Equipe", "equipe.html#grupo-equipe"]);
      l.push([window.COORDENACAO, "equipe.html#grupo-" + slug(window.COORDENACAO)]);
      return l;
    }
  };

  /* ---------- Cabeçalho ---------- */
  var NAV = [
    ["index", "index.html", "Início"],
    ["sobre", "sobre.html", "Sobre", SUBS.sobre()],
    ["solucoes", "solucoes.html", "Soluções", SUBS.solucoes()],
    /* Projetos, Radar e Equipe estão SEM dropdown por enquanto (pedido de 07/11/2026).
       Para reativar, acrescente o 4º item: SUBS.projetos(), SUBS.radar() ou SUBS.equipe(). */
    ["projetos", "projetos.html", "Projetos"],
    ["radar", "radar.html", "Radar de Gestão"],
    ["equipe", "equipe.html", "Equipe"],
    ["contato", "contato.html", "Contato"]
  ];
  var CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>';

  var header = $("#site-header");
  if (header) {
    var links = NAV.map(function (n) {
      var atual = n[0] === page ? ' aria-current="page"' : "";
      if (!n[3] || !n[3].length) return '<a href="' + n[1] + '"' + atual + ">" + n[2] + "</a>";
      var id = "sub-" + n[0];
      return '<div class="nav-item">' +
        '<a href="' + n[1] + '"' + atual + ">" + n[2] + "</a>" +
        '<button class="chev" type="button" aria-expanded="false" aria-controls="' + id + '" ' +
          'aria-label="Subseções de ' + esc(n[2]) + '">' + CHEV + "</button>" +
        '<ul class="submenu" id="' + id + '">' +
          n[3].map(function (s) {
            return '<li><a href="' + esc(s[1]) + '">' + esc(s[0]) + (s[2] ? "<small>" + esc(s[2]) + "</small>" : "") + "</a></li>";
          }).join("") +
        "</ul></div>";
    }).join("");
    header.innerHTML =
      '<div class="bar">' +
        '<a class="brand" href="index.html" aria-label="' + esc(S.nome) + ' — página inicial">' +
          '<img class="logo-pos" src="assets/logo.png" alt="FMP Empresa Júnior" width="178" height="44">' +
          '<img class="logo-neg" src="assets/logo-negativa.png" alt="" width="178" height="44">' +
        "</a>" +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu">Menu</button>' +
        '<nav class="nav" id="menu" aria-label="Principal">' + links +
          '<a class="btn" href="contato.html?assunto=Solicitar%20proposta">Solicitar proposta</a>' +
        "</nav>" +
      "</div>";

    /* Subseção da página atual: se o endereço tem âncora (ex.: solucoes.html#processos), o item correspondente
       do dropdown ganha aria-current="location" (barra laranja queimada no CSS). */
    var marcarSubsecao = function () {
      Array.prototype.forEach.call(header.querySelectorAll(".submenu a"), function (a) {
        var u = new URL(a.getAttribute("href"), location.href);
        var igual = u.hash && u.pathname === location.pathname && u.hash === location.hash;
        if (igual) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    };
    marcarSubsecao();
    window.addEventListener("hashchange", marcarSubsecao);

    var btn = $(".menu-btn", header), menu = $("#menu", header);
    btn.addEventListener("click", function () {
      var open = menu.getAttribute("data-open") === "true";
      menu.setAttribute("data-open", String(!open));
      btn.setAttribute("aria-expanded", String(!open));
    });
    /* Subseções: a seta abre/fecha no toque e no clique; no desktop o mouse e o foco também abrem (CSS). */
    var fecharSubs = function () {
      Array.prototype.forEach.call(header.querySelectorAll(".nav-item.open"), function (i) {
        i.classList.remove("open");
        i.querySelector(".chev").setAttribute("aria-expanded", "false");
      });
    };
    header.addEventListener("click", function (e) {
      var c = e.target.closest(".chev");
      if (!c) return;
      var item = c.closest(".nav-item"), abrir = !item.classList.contains("open");
      fecharSubs();
      if (abrir) { item.classList.add("open"); c.setAttribute("aria-expanded", "true"); }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav-item")) fecharSubs(); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      fecharSubs();
      if (menu.getAttribute("data-open") === "true") {
        menu.setAttribute("data-open", "false");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });

    /* Ao rolar, o cabeçalho vira uma pílula flutuante (ver .site-header no CSS).
       Efeito camaleão: sobre fundo ESCURO a pílula é branca (logo colorida); sobre fundo CLARO ela inverte:
       fica azul-marinho, com texto branco e a logo negativa (classe on-light). */
    function luminanciaDoFundo(el) {
      while (el && el.nodeType === 1) {
        var m = getComputedStyle(el).backgroundColor.match(/rgba?\(([^)]+)\)/);
        if (m) {
          var p = m[1].split(/[ ,\/]+/).map(parseFloat), alfa = p.length > 3 ? p[3] : 1;
          if (alfa > 0.5) return (0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2]) / 255;
        }
        el = el.parentElement;
      }
      return 1;  /* sem cor de fundo em nenhum ancestral: página clara */
    }
    var sondar = function () {
      if (!header.classList.contains("is-scrolled")) { header.classList.remove("on-light"); return; }
      var r = header.getBoundingClientRect(), y = Math.max(1, r.top + 8 + r.height / 2), soma = 0, n = 0;
      [0.2, 0.5, 0.8].forEach(function (f) {
        var els = document.elementsFromPoint(Math.round(window.innerWidth * f), y);
        for (var i = 0; i < els.length; i++) {
          if (header.contains(els[i])) continue;
          soma += luminanciaDoFundo(els[i]); n++;
          break;
        }
      });
      header.classList.toggle("on-light", n > 0 && soma / n > 0.5);
    };
    var aguardando = false;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      if (aguardando) return;
      aguardando = true;
      requestAnimationFrame(function () { aguardando = false; sondar(); });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
  }

  /* ---------- Rodapé ---------- */
  /* Redes sociais: só entram as que tiverem URL em SITE.redes (ordem fixa). */
  var REDES = [["instagram", "Instagram"], ["youtube", "YouTube"], ["linkedin", "LinkedIn"]];
  function redesAtivas() {
    var r = S.redes || {};
    return REDES.filter(function (x) { return r[x[0]] && String(r[x[0]]).trim(); })
      .map(function (x) { return [x[1], String(r[x[0]]).trim()]; });
  }
  var ICONE_INSTAGRAM = '<svg class="ico-rede" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect>' +
    '<circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>';
  function linkRede(x, comIcone) {
    return '<a href="' + esc(x[1]) + '" target="_blank" rel="noopener noreferrer">' +
      (comIcone && x[0] === "Instagram" ? ICONE_INSTAGRAM : "") + esc(x[0]) +
      '<span class="sr-only"> (abre em nova aba)</span></a>';
  }

  var footer = $("#site-footer");
  if (footer) {
    var extras = "";
    if (S.whatsapp) extras += '<li><a href="https://wa.me/' + esc(S.whatsapp) + '">WhatsApp</a></li>';
    var redes = redesAtivas();
    var colunaRedes = redes.length
      ? "<div><h3>Redes sociais</h3><ul>" +
          redes.map(function (x) { return "<li>" + linkRede(x, true) + "</li>"; }).join("") + "</ul></div>"
      : "";
    footer.innerHTML =
      '<div class="footer-grid' + (redes.length ? " com-redes" : "") + '">' +
        "<div>" +
          '<div class="lockup"><b>FMP</b><i>Empresa<br>Júnior</i></div>' +
          "<p>Consultoria feita por estudantes, com método de empresa.</p>" +
        "</div>" +
        "<div><h3>Páginas</h3><ul>" +
          NAV.map(function (n) { return '<li><a href="' + n[1] + '">' + n[2] + "</a></li>"; }).join("") +
        "</ul></div>" +
        "<div><h3>Contato</h3><ul>" +
          '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>" +
          '<li><a href="contato.html">Formulário de contato</a></li>' +
          '<li><a href="politica-privacidade.html">Política de privacidade</a></li>' + extras +
        "</ul></div>" + colunaRedes +
      "</div>" +
      '<p class="copy">© ' + new Date().getFullYear() + " " + esc(S.nome) + ".</p>";
  }

  /* Redes sociais na página de contato */
  var redesBox = $('[data-render="redes"]');
  if (redesBox) {
    var ativas = redesAtivas();
    if (ativas.length) {
      redesBox.innerHTML = ativas.map(function (x) { return linkRede(x, true); }).join("");
    } else {
      redesBox.closest("li").hidden = true;
    }
  }

  /* Texto da política de privacidade: uma só fonte (SITE.politicaPrivacidade), usada na página e no pop-up */
  Array.prototype.forEach.call(document.querySelectorAll('[data-render="politica"]'), function (el) {
    var partes = String(S.politicaPrivacidade || "").split("{email}");
    el.innerHTML = esc(partes[0]) + '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" + esc(partes[1] || "");
  });

  /* Vídeo da home: a miniatura abre um pop-up (<dialog>) e toca o vídeo; ao fechar, o vídeo pausa. */
  var dlgVideo = $("#dlg-video");
  if (dlgVideo && typeof dlgVideo.showModal === "function") {
    var vid = dlgVideo.querySelector("video");
    var pararVideo = function () { vid.pause(); };
    Array.prototype.forEach.call(document.querySelectorAll("[data-abrir-video]"), function (b) {
      b.addEventListener("click", function () {
        dlgVideo.showModal();
        var p = vid.play();
        if (p && p.catch) p.catch(function () { /* o navegador pediu um toque no play: os controles continuam disponíveis */ });
      });
    });
    Array.prototype.forEach.call(dlgVideo.querySelectorAll("[data-fechar-video]"), function (b) {
      b.addEventListener("click", function () { dlgVideo.close(); });
    });
    dlgVideo.addEventListener("click", function (e) {
      var r = dlgVideo.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlgVideo.close();
    });
    dlgVideo.addEventListener("close", pararVideo);
  }

  /* Sinais da home: o visitante marca o que reconhece; o botão abre o formulário com as soluções no assunto. */
  var sinaisBox = $("#sinais");
  if (sinaisBox) {
    var marcas = sinaisBox.querySelectorAll('.sinal input'), contagem = $("#sinais-contagem"), botao = $("#sinais-botao");
    var atualizarSinais = function () {
      var sel = Array.prototype.filter.call(marcas, function (m) { return m.checked; }).map(function (m) { return m.value; });
      contagem.textContent = sel.length === 0 ? "Marque os sinais que você reconhece."
        : sel.length === 1 ? "Você marcou 1 sinal." : "Você marcou " + sel.length + " sinais.";
      botao.href = "contato.html?assunto=" + encodeURIComponent(sel.length ? "Proposta: " + sel.join(", ") : "Solicitar proposta");
    };
    Array.prototype.forEach.call(marcas, function (m) { m.addEventListener("change", atualizarSinais); });
    atualizarSinais();
  }

  /* ---------- Soluções ---------- */
  var rows = $('[data-render="solucoes-rows"]');
  if (rows) {
    rows.innerHTML = window.SOLUCOES.map(function (s) {
      return '<a class="row" href="solucoes.html#' + s.id + '">' +
        "<h3>" + esc(s.nome) + "</h3><p>" + esc(s.subtitulo) + '</p><span class="go">Ver →</span></a>';
    }).join("");
  }

  /* Ilustração animada da faixa azul: só aparece se SITE.heroVisual for true. */
  var heroVisual = $('[data-render="hero-visual"]');
  if (heroVisual && S.heroVisual) heroVisual.hidden = false;

  /* Imagem da faixa azul da página inicial: só aparece se SITE.heroImagem estiver preenchido. */
  var heroImg = $('[data-render="hero-imagem"]');
  if (heroImg && S.heroImagem) {
    heroImg.innerHTML = '<img src="' + esc(S.heroImagem) + '" alt="' + esc(S.heroImagemAlt || "") + '">';
    heroImg.hidden = false;
  }

  var detail = $('[data-render="solucoes-detail"]');
  if (detail) {
    detail.innerHTML = window.SOLUCOES.map(function (s) {
      return '<article class="service" id="' + s.id + '">' +
        "<div><h2>" + esc(s.nome) + '</h2><p class="sub">' + esc(s.subtitulo) + "</p></div>" +
        "<div><p>" + esc(s.texto) + "</p>" +
        '<p class="cta-line">' + esc(s.cta) + "</p>" +
        '<a class="btn" href="contato.html?assunto=' + encodeURIComponent("Proposta: " + s.nome) + '">Fale com a gente</a>' +
        "</div></article>";
    }).join("");
  }

  /* ---------- Projetos ---------- */
  function tileHTML(p) {
    return '<article class="tile" data-area="' + esc(p.area) + '">' +
      '<p class="tag">' + esc(p.area) + "</p><h3>" + esc(p.titulo) + "</h3>" +
      "<p>" + esc(p.texto) + "</p><p><strong>Resultado:</strong> " + esc(p.resultado) + "</p>" +
      '<p class="meta">' + esc(p.cliente) + "</p></article>";
  }

  var featured = $('[data-render="projetos-destaque"]');
  if (featured) featured.innerHTML = window.PROJETOS.slice(0, 3).map(tileHTML).join("");

  var all = $('[data-render="projetos-todos"]');
  var filters = $('[data-render="projetos-filtros"]');
  if (all && filters) {
    all.innerHTML = window.PROJETOS.map(tileHTML).join("");
    var areas = ["Todos"].concat(window.PROJETOS.map(function (p) { return p.area; })
      .filter(function (a, i, arr) { return arr.indexOf(a) === i; }));
    filters.innerHTML = areas.map(function (a, i) {
      return '<button type="button" class="chip" aria-pressed="' + (i === 0) + '" data-area="' + esc(a) + '">' + esc(a) + "</button>";
    }).join("");
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      var area = b.getAttribute("data-area");
      Array.prototype.forEach.call(filters.children, function (c) {
        c.setAttribute("aria-pressed", String(c === b));
      });
      Array.prototype.forEach.call(all.children, function (t) {
        t.hidden = area !== "Todos" && t.getAttribute("data-area") !== area;
      });
    });
    /* Link do dropdown do menu: projetos.html?area=... já abre filtrado. */
    var areaUrl = new URLSearchParams(location.search).get("area");
    if (areaUrl) {
      Array.prototype.forEach.call(filters.children, function (c) {
        if (c.getAttribute("data-area") === areaUrl) c.click();
      });
    }
  }

  /* ---------- Sobre: missão, visão, valores e história ---------- */
  var sobre = window.SOBRE;
  if (sobre && page === "sobre") {
    var quem = $('[data-sobre="quem"]');
    if (quem) quem.textContent = sobre.quemSomos;
    var lc = $('[data-sobre="cursos"]');
    if (lc) lc.innerHTML = sobre.cursos.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("");

    ["missao", "visao"].forEach(function (k) {
      var el = $('[data-sobre="' + k + '"]');
      if (el) el.textContent = sobre[k];
    });
    var lv = $('[data-sobre="valores"]');
    if (lv) {
      lv.innerHTML = sobre.valores.map(function (v) { return "<li>" + esc(v) + "</li>"; }).join("");
    }
    var hs = $('[data-sobre="historia-secao"]');
    var hc = $('[data-sobre="historia"]');
    if (hs && hc && sobre.historia && sobre.historia.trim()) {
      hc.innerHTML = sobre.historia.trim().split(/\n\s*\n/).map(function (p) {
        return "<p>" + esc(p.trim()) + "</p>";
      }).join("");
      hs.hidden = false;
    }
  }

  /* ---------- Radar de Gestão ---------- */
  var noticias = window.NOTICIAS.slice().sort(function (a, b) {
    return a.data < b.data ? 1 : -1;
  });

  var radarHome = $('[data-render="radar-destaque"]');
  if (radarHome) {
    radarHome.innerHTML = noticias.slice(0, 3).map(function (n) {
      return '<article class="tile"><p class="tag">' + esc(n.area) + " · " + esc(n.tipo) + "</p>" +
        "<h3>" + esc(n.titulo) + "</h3>" +
        '<p class="meta">' + esc(n.fonte) + " · " + esc(n.rotulo) + "</p></article>";
    }).join("");
  }

  var radarLista = $('[data-render="radar-lista"]');
  var radarFiltros = $('[data-render="radar-filtros"]');
  var radarContagem = $('[data-render="radar-contagem"]');
  if (radarLista && radarFiltros) {
    var CHAVE = "fmp-radar-area";
    var areasRadar = ["Todas"].concat(window.SOLUCOES.map(function (s) { return s.nome; }));

    radarLista.innerHTML = noticias.map(function (n) {
      return '<article class="item" data-area="' + esc(n.area) + '">' +
        '<div class="when"><p class="tag">' + esc(n.area) + "</p>" +
          "<p>" + esc(n.tipo) + " · " + esc(n.rotulo) + "</p></div>" +
        "<div><h3>" + esc(n.titulo) + "</h3>" +
          "<p>" + esc(n.resumo) + "</p>" +
          '<p class="for"><strong>Para o seu negócio:</strong> ' + esc(n.paraVoce) + "</p>" +
          (n.nota ? '<p class="meta">' + esc(n.nota) + "</p>" : "") +
          '<p><a class="src" href="' + esc(n.url) + '" target="_blank" rel="noopener noreferrer">Ler na fonte: ' +
            esc(n.fonte) + ' <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a></p>' +
        "</div></article>";
    }).join("");

    radarFiltros.innerHTML = areasRadar.map(function (a) {
      return '<button type="button" class="chip" aria-pressed="false" data-area="' + esc(a) + '">' + esc(a) + "</button>";
    }).join("");

    var aplicar = function (area) {
      var n = 0;
      Array.prototype.forEach.call(radarFiltros.children, function (c) {
        c.setAttribute("aria-pressed", String(c.getAttribute("data-area") === area));
      });
      Array.prototype.forEach.call(radarLista.children, function (it) {
        var oculto = area !== "Todas" && it.getAttribute("data-area") !== area;
        it.hidden = oculto;
        if (!oculto) n++;
      });
      if (radarContagem) {
        radarContagem.textContent = n + (n === 1 ? " notícia" : " notícias") + (area === "Todas" ? "" : " em " + area);
      }
    };

    var inicial = "Todas";
    try {
      var salvo = localStorage.getItem(CHAVE);
      if (salvo && areasRadar.indexOf(salvo) !== -1) inicial = salvo;
    } catch (e) { /* sem armazenamento: segue com "Todas" */ }
    /* Link do dropdown do menu: radar.html?area=... tem prioridade sobre a escolha salva. */
    var areaUrlRadar = new URLSearchParams(location.search).get("area");
    if (areaUrlRadar && areasRadar.indexOf(areaUrlRadar) !== -1) inicial = areaUrlRadar;
    aplicar(inicial);

    radarFiltros.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      var area = b.getAttribute("data-area");
      aplicar(area);
      try { localStorage.setItem(CHAVE, area); } catch (err) { /* ignora */ }
    });
  }

  /* ---------- Equipe ---------- */
  var team = $('[data-render="equipe"]');
  if (team) {
    var cartao = function (m, solo) {
      var paragrafos = String(m.sobre || "").trim().split(/\n+/).filter(Boolean).map(function (p) {
        return "<p>" + esc(p) + "</p>";
      }).join("");
      return '<article class="person' + (solo ? " solo" : "") + '">' +
        (m.foto
          ? '<div class="photo" data-ini="' + esc(initials(m.nome)) + '">' +
              '<img src="assets/equipe/' + encodeURIComponent(m.foto) + '" alt="Foto de ' + esc(m.nome) + '" loading="lazy">' +
            "</div>"
          : '<div class="photo no-photo" aria-hidden="true">' + esc(initials(m.nome)) + "</div>") +
        "<h3>" + esc(m.nome) + "</h3>" +
        (paragrafos ? '<details class="about"><summary>Sobre</summary>' + paragrafos + "</details>" : "") +
        "</article>";
    };

    /* Ordem na página: Presidência, diretorias, Equipe (membros) e, por último, o Professor coordenador. */
    var grupos = window.DIRETORIAS.map(function (d) { return [d, d]; })
      .concat([["", "Equipe"], [window.COORDENACAO, window.COORDENACAO]]);
    team.innerHTML = grupos.map(function (g) {
      var membros = window.EQUIPE.filter(function (m) { return (m.diretoria || "") === g[0]; });
      if (!membros.length) {
        if (!g[0]) return "";
        return '<section class="team-group" id="grupo-' + slug(g[1]) + '"><h2>' + esc(g[1]) + '</h2><p class="tbd">A definir</p></section>';
      }
      var solo = membros.length === 1;  /* uma pessoa só: cartão na largura da linha, texto abre à direita */
      return '<section class="team-group" id="grupo-' + slug(g[1]) + '"><h2>' + esc(g[1]) + '</h2><div class="grid team' + (solo ? " solo-grid" : "") + '">' +
        membros.map(function (m) { return cartao(m, solo); }).join("") + "</div></section>";
    }).join("");

    /* Arquivo de foto cadastrado mas ausente: volta para as iniciais. */
    team.addEventListener("error", function (e) {
      var img = e.target;
      if (!img || img.tagName !== "IMG") return;
      var box = img.parentNode;
      box.classList.add("no-photo");
      box.textContent = box.getAttribute("data-ini");
      box.setAttribute("aria-hidden", "true");
    }, true);
  }

  /* ---------- Campanha (28/11/2026) ----------
     Guarda os parâmetros utm_* da página por onde a pessoa entrou (ex.: link de um post do Instagram), durante a visita,
     para irem junto com o formulário de contato. Navegador sem armazenamento: segue sem eles. */
  try {
    var pUtm = new URLSearchParams(location.search), utmAchados = {};
    ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) {
      if (pUtm.get(k)) utmAchados[k] = pUtm.get(k).slice(0, 60);
    });
    if (Object.keys(utmAchados).length) sessionStorage.setItem("fmp_utm", JSON.stringify(utmAchados));
  } catch (e) { /* sem armazenamento */ }

  /* ---------- Contato ---------- */
  var form = $("#form-contato");
  if (form) {
    var assunto = new URLSearchParams(location.search).get("assunto");
    var sel = form.elements.assunto;
    if (assunto) {
      var found = Array.prototype.some.call(sel.options, function (o) {
        if (o.value === assunto) { sel.value = assunto; return true; }
        return false;
      });
      if (!found) {
        var opt = new Option(assunto, assunto, true, true);
        sel.add(opt, 0);
      }
    }

    /* Dados de contato: endereço, telefone e mapa do Google (só aparecem se SITE.endereco / SITE.telefone estiverem preenchidos) */
    var dados = $("#contato-dados");
    if (dados) {
      var end = $("#cd-endereco"), tel = $("#cd-telefone"), mapa = $("#cd-mapa");
      if (S.endereco) {
        end.querySelector("span").textContent = S.endereco;
        mapa.innerHTML = '<iframe title="Mapa com a localização da FMP Empresa Júnior" loading="lazy" referrerpolicy="no-referrer-when-downgrade" ' +
          'src="https://www.google.com/maps?q=' + encodeURIComponent(S.endereco) + '&output=embed"></iframe>' +
          '<a class="src" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.endereco) +
          '" target="_blank" rel="noopener noreferrer">Abrir no Google Maps <span aria-hidden="true">↗</span><span class="sr-only"> (abre em nova aba)</span></a>';
        mapa.hidden = false;
      } else { end.hidden = true; }
      if (S.telefone) {
        var a = tel.querySelector("a");
        a.textContent = S.telefone;
        a.href = "tel:+55" + String(S.telefone).replace(/\D/g, "");
      } else { tel.hidden = true; }
    }
    var blocoEnd = $("#contato-endereco");
    if (blocoEnd) blocoEnd.hidden = !S.endereco;

    var mail = $("#contato-email");
    if (mail) { mail.textContent = S.email; mail.href = "mailto:" + S.email; }
    var wa = $("#contato-whatsapp");
    if (wa) {
      if (S.whatsapp) { wa.querySelector("a").href = "https://wa.me/" + S.whatsapp; }
      else { wa.hidden = true; }
    }

    var rules = {
      nome: function (v) { return v.trim().length >= 2 ? "" : "Informe seu nome."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Informe um e-mail válido, como nome@empresa.com.br."; },
      telefone: function (v) {
        var t = v.trim();
        if (!t) return "";  /* campo opcional */
        var d = t.replace(/\D/g, "");
        if (d.indexOf("55") === 0 && d.length > 11) d = d.slice(2);
        return d.length === 10 || d.length === 11 ? "" : "Informe o telefone com DDD, por exemplo (48) 99999-9999.";
      },
      /* Empresa: obrigatória só em pedido de proposta (28/11/2026), como no Apps Script que recebe o formulário. */
      empresa: function (v) {
        if (!ehProposta()) return v.trim().length > 120 ? "Use até 120 caracteres." : "";
        var t = v.trim();
        return t.length >= 2 && t.length <= 120 ? "" : "Informe o nome da empresa (obrigatório para pedido de proposta).";
      },
      mensagem: function (v) { return v.trim().length >= 10 ? "" : "Conte um pouco mais: escreva ao menos 10 caracteres."; },
      consentimento: function (v) { return v ? "" : "Para enviar, marque que você concorda com a Política de Privacidade."; }
    };
    function ehProposta() {
      var a = form.elements.assunto.value;
      return a === "Solicitar proposta" || a.indexOf("Proposta:") === 0;
    }
    sel.addEventListener("change", function () { if (form.elements.empresa.getAttribute("aria-invalid") === "true") check("empresa"); });
    function valorDe(el) { return el.type === "checkbox" ? el.checked : el.value; }
    function check(name) {
      var el = form.elements[name], msg = rules[name](valorDe(el));
      el.setAttribute("aria-invalid", msg ? "true" : "false");
      $("#erro-" + name).textContent = msg;
      return !msg;
    }
    Object.keys(rules).forEach(function (n) {
      var el = form.elements[n];
      el.addEventListener(el.type === "checkbox" ? "change" : "blur", function () { check(n); });
    });

    /* Modos de envio (SITE.formulario.modo): prototipo, mailto ou api. Ver data.js. */
    var st = $("#status"), botao = form.querySelector('button[type="submit"]');
    var aviso = $("#aviso-prototipo");
    if (aviso) aviso.hidden = ((S.formulario || {}).modo !== "prototipo");

    function mostrar(msg, tipo) {
      st.hidden = false;
      st.className = "status" + (tipo ? " " + tipo : "");
      st.textContent = msg;
    }
    function limpar() {
      form.reset();
      Object.keys(rules).forEach(function (n) {
        form.elements[n].removeAttribute("aria-invalid");
        $("#erro-" + n).textContent = "";
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      st.hidden = true;  /* some a mensagem do envio anterior */
      var firstBad = null;
      Object.keys(rules).forEach(function (n) {
        if (!check(n) && !firstBad) firstBad = form.elements[n];
      });
      if (firstBad) { firstBad.focus(); return; }

      var f = form.elements, modo = (S.formulario || {}).modo;

      if (modo === "mailto") {
        var corpo = "Nome: " + f.nome.value.trim() + "\n" +
          "E-mail: " + f.email.value.trim() + "\n" +
          "Telefone: " + (f.telefone.value.trim() || "—") + "\n" +
          "Empresa: " + (f.empresa.value.trim() || "—") + "\n\n" + f.mensagem.value.trim();
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(f.assunto.value) +
          "&body=" + encodeURIComponent(corpo);
        mostrar("Abrimos seu aplicativo de e-mail com a mensagem pronta. Se nada abriu, escreva para " + S.email + ".");
        return;
      }

      if (modo === "appscript") {
        enviarAppScript(f);
        return;
      }

      if (modo === "prototipo") {
        /* Só simula. Para mostrar o erro à equipe: contato.html?demo=erro */
        botao.disabled = true;
        botao.textContent = "Enviando...";
        setTimeout(function () {
          botao.disabled = false;
          botao.textContent = "Enviar mensagem";
          if (new URLSearchParams(location.search).get("demo") === "erro") {
            /* No envio real, o visitante só vê este erro se o Odoo E o e-mail de contingência falharem.
               Os campos não são limpos, para ele não perder o que escreveu. */
            mostrar("Não conseguimos enviar sua mensagem agora. Seus dados continuam aqui: tente de novo em alguns minutos ou escreva para " + S.email + ".", "erro");
          } else {
            limpar();
            mostrar("Obrigado pelo contato! Sua mensagem foi recebida e em breve entraremos em contato.");
          }
          st.setAttribute("tabindex", "-1");
          st.focus();
        }, 900);
        return;
      }

      mostrar("O envio ainda não está configurado. Escreva para " + S.email + ".", "erro");
    });

    /* Envio real pelo Google Apps Script (28/11/2026): grava na planilha "Leads" e cria o lead no Odoo.
       Vai como texto simples (sem cabeçalhos extras), para o navegador não fazer a consulta prévia de CORS.
       "Recebemos" só aparece quando o Apps Script confirma; em qualquer falha os campos continuam preenchidos. */
    /* Verificação anti-robô (Cloudflare Turnstile, 28/11/2026): só no modo "appscript" e com a chave pública em
       SITE.formulario.turnstileSiteKey. O script da Cloudflare só é carregado na página Contato. Em localhost e
       127.0.0.1 usa a chave de TESTE pública da Cloudflare (sempre passa); o Apps Script só aceita esse teste se a
       propriedade TURNSTILE_SECRET estiver com a chave secreta de teste. */
    var tsId = null;
    var tsCfg = S.formulario || {};
    var tsLocal = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
    var tsChave = tsLocal ? "1x00000000000000000000AA" : tsCfg.turnstileSiteKey;
    if (tsCfg.modo === "appscript" && tsCfg.turnstileSiteKey) {
      $("#campo-verificacao").hidden = false;
      window.fmpTurnstilePronto = function () {
        tsId = window.turnstile.render("#turnstile-box", {
          sitekey: tsChave, language: "pt-br", theme: "light",
          callback: function () { $("#erro-turnstile").textContent = ""; }
        });
      };
      var tsScript = document.createElement("script");
      tsScript.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=fmpTurnstilePronto";
      tsScript.async = true; tsScript.defer = true;
      tsScript.onerror = function () { $("#erro-turnstile").textContent = "Não foi possível carregar a verificação de segurança. Recarregue a página ou escreva para " + S.email + "."; };
      document.head.appendChild(tsScript);
    }
    function tokenVerificacao() {
      if (!(tsCfg.modo === "appscript" && tsCfg.turnstileSiteKey)) return "";
      return (window.turnstile && tsId !== null) ? (window.turnstile.getResponse(tsId) || "") : "";
    }
    function reiniciarVerificacao() {
      if (window.turnstile && tsId !== null) window.turnstile.reset(tsId);  /* cada verificação vale para um envio só */
    }

    function legivel(s) {                                      /* "%C3%A3" vira "ã" na coluna "Página de origem" */
      try { return decodeURIComponent(s.replace(/\+/g, " ")); } catch (e) { return s; }
    }
    function enviarAppScript(f) {
      var cfg = S.formulario || {};
      if (!cfg.endpoint) { mostrar("O envio ainda não está configurado. Escreva para " + S.email + ".", "erro"); return; }
      var token = tokenVerificacao();
      if (cfg.turnstileSiteKey && !token) {
        $("#erro-turnstile").textContent = "Confirme a verificação de segurança acima do botão e envie de novo.";
        mostrar("Falta a verificação de segurança.", "erro");
        return;
      }

      var assuntoEnviado = f.assunto.value, solucoes = [];
      if (assuntoEnviado.indexOf("Proposta:") === 0) {          /* vindo dos sinais ou de uma solução: "Proposta: A, B" */
        var nomes = (window.SOLUCOES || []).map(function (s) { return s.nome; });
        solucoes = assuntoEnviado.slice(9).split(",").map(function (s) { return s.trim(); })
          .filter(function (s) { return nomes.indexOf(s) >= 0; });
        assuntoEnviado = "Solicitar proposta";
      }
      var utm = {};
      try { utm = JSON.parse(sessionStorage.getItem("fmp_utm") || "{}"); } catch (e) { utm = {}; }

      var dadosEnvio = {
        origem: cfg.origem || "Site FMP Empresa Júnior",
        pagina: (location.pathname.split("/").pop() || "index.html") + legivel(location.search),
        utm_source: utm.utm_source || "", utm_medium: utm.utm_medium || "", utm_campaign: utm.utm_campaign || "",
        assunto: assuntoEnviado, solucoes: solucoes,
        nome: f.nome.value.trim(), empresa: f.empresa.value.trim(), email: f.email.value.trim(),
        telefone: f.telefone.value.trim(), mensagem: f.mensagem.value.trim(),
        consentimento: f.consentimento.checked,
        website: f.website ? f.website.value : "",              /* campo armadilha: pessoas deixam vazio */
        turnstile: token
      };

      botao.disabled = true;
      botao.textContent = "Enviando...";
      var ctrl = window.AbortController ? new AbortController() : null;
      var tempo = setTimeout(function () { if (ctrl) ctrl.abort(); }, 25000);
      function fim() { clearTimeout(tempo); botao.disabled = false; botao.textContent = "Enviar mensagem"; reiniciarVerificacao(); st.setAttribute("tabindex", "-1"); st.focus(); }
      function falhou() {
        fim();
        mostrar("Não conseguimos enviar sua mensagem agora. Seus dados continuam aqui: tente de novo em alguns minutos ou escreva para " + S.email + ".", "erro");
      }

      fetch(cfg.endpoint, { method: "POST", body: JSON.stringify(dadosEnvio), signal: ctrl ? ctrl.signal : undefined })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok) {
            limpar();
            fim();
            mostrar("Obrigado pelo contato! Sua mensagem foi recebida e em breve entraremos em contato.");
            return;
          }
          if (res && res.erro === "VALIDACAO" && res.campos) {
            var primeiro = null;
            Object.keys(res.campos).forEach(function (n) {
              var el = form.elements[n], erro = $("#erro-" + n);
              if (!el || !erro) return;
              el.setAttribute("aria-invalid", "true");
              erro.textContent = res.campos[n];
              if (!primeiro) primeiro = el;
            });
            clearTimeout(tempo); botao.disabled = false; botao.textContent = "Enviar mensagem"; reiniciarVerificacao();
            mostrar("Confira os campos destacados e envie de novo.", "erro");
            if (primeiro) primeiro.focus();
            return;
          }
          if (res && res.erro === "VERIFICACAO") {
            fim();
            $("#erro-turnstile").textContent = "A verificação de segurança não foi aceita. Confirme de novo e envie.";
            mostrar("A verificação de segurança não foi aceita. Seus dados continuam aqui: confirme a verificação e envie de novo.", "erro");
            return;
          }
          falhou();
        }, falhou);
    }

    /* Política de privacidade em pop-up: o visitante lê sem sair do formulário.
       Sem suporte a <dialog> (ou sem JavaScript), o link abre a página politica-privacidade.html normalmente. */
    var dlg = $("#dlg-privacidade");
    if (dlg && typeof dlg.showModal === "function") {
      Array.prototype.forEach.call(document.querySelectorAll('a[href="politica-privacidade.html"]'), function (a) {
        a.addEventListener("click", function (e) { e.preventDefault(); dlg.showModal(); });
      });
      Array.prototype.forEach.call(dlg.querySelectorAll("[data-fechar]"), function (b) {
        b.addEventListener("click", function () { dlg.close(); });
      });
      dlg.addEventListener("click", function (e) {  /* clique fora da janela (no fundo escurecido) fecha */
        var r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
      });
    }
  }
})();
