/* Michele Arantes — protótipo de apresentação. Sem dependências. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var guardar = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  var ler = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };

  /* aviso rápido */
  var toastEl = document.createElement('div');
  toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastEl);
  var toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 2600);
  }

  /* modo varejo / atacado, lembrado entre páginas */
  function aplicarModo(m) {
    document.body.classList.toggle('modo-atacado', m === 'atacado');
    $$('[data-modo]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.modo === m)); });
  }
  aplicarModo(ler('ma-modo') || 'varejo');
  $$('[data-modo]').forEach(function (b) {
    b.addEventListener('click', function () {
      guardar('ma-modo', b.dataset.modo); aplicarModo(b.dataset.modo);
      if (b.dataset.modo === 'atacado') toast('Mostrando preços de atacado. Na versão final, só para lojistas aprovados.');
    });
  });

  /* sacola */
  function contar(n) {
    var total = (parseInt(ler('ma-sacola') || '0', 10) || 0) + (n || 0);
    guardar('ma-sacola', String(total));
    $$('[data-sacola]').forEach(function (b) { b.textContent = total; b.classList.toggle('on', total > 0); });
    return total;
  }
  contar(0);
  $$('[data-sacola-link]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); toast('A sacola e o pagamento usam o mesmo sistema da Tamanduá Gigante.'); });
  });

  /* links de demonstração */
  $$('[data-demo]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); toast(a.dataset.demo); });
  });

  /* gaveta do menu */
  var gaveta = $('.gaveta');
  $$('[data-menu]').forEach(function (b) {
    b.addEventListener('click', function () {
      var abrir = !gaveta.classList.contains('aberta');
      gaveta.classList.toggle('aberta', abrir);
      if (abrir) { var p = $('.gaveta-painel a', gaveta); if (p) p.focus(); }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && gaveta && gaveta.classList.contains('aberta')) gaveta.classList.remove('aberta');
  });

  /* lista de telas da apresentação */
  var demo = $('.demo');
  if (demo) {
    var db = $('button', demo);
    db.addEventListener('click', function () {
      var a = !demo.classList.contains('aberto');
      demo.classList.toggle('aberto', a); db.setAttribute('aria-expanded', String(a));
    });
    document.addEventListener('click', function (e) { if (!demo.contains(e.target)) { demo.classList.remove('aberto'); db.setAttribute('aria-expanded', 'false'); } });
  }

  /* ---------- catálogo ---------- */
  var P = 'assets/img/';
  var PRODUTOS = [
    { nome: 'Vestido Texturizado Elegante', img: 'vestido.jpg', preco: 'R$ 319,90', tam: ['P','M','G','GG'], cor: ['Preto','Creme'], marca: 'Michele Arantes', pronta: true, cat: 'moda' },
    { nome: 'Vestido Midi Alças', img: 'cat-moda.jpg', preco: 'R$ 289,90', tam: ['P','M','G'], cor: ['Preto'], marca: 'Michele Arantes', pronta: true, cat: 'moda' },
    { nome: 'Blusa Gola Alta Sem Mangas', img: 'hero.jpg', preco: 'R$ 159,90', tam: ['P','M'], cor: ['Preto'], marca: 'Marca parceira', pronta: false, cat: 'moda' },
    { nome: 'Blusa Ombro Único', img: 'editorial.jpg', preco: 'R$ 179,90', tam: ['P','M','G'], cor: ['Creme'], marca: 'Michele Arantes', pronta: true, cat: 'moda' },
    { nome: 'Conjunto de Lingerie em Renda', img: 'card-lingerie.jpg', preco: 'R$ 189,90', tam: ['P','M','G'], cor: ['Preto'], marca: 'Marca parceira', pronta: true, cat: 'lingerie' },
    { nome: 'Sutiã de Renda com Aro', img: 'cat-lingerie.jpg', preco: 'R$ 129,90', tam: ['P','M','G'], cor: ['Preto','Nude'], marca: 'Marca parceira', pronta: true, cat: 'lingerie' },
    { nome: 'Bolsa Tiracolo com Detalhe Dourado', img: 'card-bolsa.jpg', preco: 'R$ 349,90', tam: [], cor: ['Caramelo'], marca: 'Michele Arantes', pronta: true, cat: 'bolsas' },
    { nome: 'Tênis Casual Comfort', img: 'card-tenis.jpg', preco: 'R$ 269,90', tam: [], num: ['34','35','36','37','38','39'], cor: ['Creme'], marca: 'Marca de tênis', pronta: true, cat: 'tenis' }
  ];
  var TITULOS = { todas: 'Novidades', moda: 'Moda Feminina', lingerie: 'Lingerie', bolsas: 'Bolsas', tenis: 'Tênis', ofertas: 'Ofertas' };

  function cardHTML(p) {
    var grade = p.num ? 'Numeração 34 a 39' : (p.tam.length ? p.tam.join(' · ') : 'Tamanho único');
    var etq = p.pronta ? '<span class="etq">Pronta entrega</span>' : '<span class="etq etq-escura">Sob encomenda</span>';
    return '<article class="card"><a class="card-foto" href="produto.html">' +
      '<img src="' + P + p.img + '" alt="' + p.nome + '" loading="lazy" width="400" height="500">' + etq + '</a>' +
      '<a class="card-nome" href="produto.html">' + p.nome + '</a>' +
      '<span class="card-grade">' + p.marca + ' · ' + grade + '</span>' +
      '<span><span class="card-preco preco-varejo">' + p.preco + '</span><span class="card-preco preco-atacado"><span class="ph">[PREÇO ATACADO]</span></span> ' +
      '<span class="card-sub preco-varejo">ou 6x sem juros</span><span class="card-sub preco-atacado">mín. <span class="ph">[QTD]</span> peças</span></span></article>';
  }

  var lista = $('#lista');
  if (lista) {
    var params = new URLSearchParams(location.search);
    var catAtual = params.get('c') || 'todas';
    var tituloEl = $('#cat-titulo'), trilhaEl = $('#cat-trilha');
    if (tituloEl) tituloEl.textContent = TITULOS[catAtual] || 'Novidades';
    if (trilhaEl) trilhaEl.textContent = TITULOS[catAtual] || 'Novidades';
    document.title = (TITULOS[catAtual] || 'Novidades') + ' | Michele Arantes';
    $$('.nav a[data-c], .gaveta a[data-c]').forEach(function (a) { if (a.dataset.c === catAtual) a.setAttribute('aria-current', 'page'); });

    var f = { tam: [], num: [], cor: [], marca: [], pronta: false };
    function tog(k, v) { var i = f[k].indexOf(v); if (i > -1) f[k].splice(i, 1); else f[k].push(v); }
    function desenhar() {
      var base = PRODUTOS.filter(function (p) { return catAtual === 'todas' || catAtual === 'ofertas' || p.cat === catAtual; });
      var r = base.filter(function (p) {
        return (!f.pronta || p.pronta) &&
          (!f.tam.length || f.tam.some(function (t) { return p.tam.indexOf(t) > -1; })) &&
          (!f.num.length || f.num.some(function (n) { return (p.num || []).indexOf(n) > -1; })) &&
          (!f.cor.length || f.cor.some(function (c) { return p.cor.indexOf(c) > -1; })) &&
          (!f.marca.length || f.marca.indexOf(p.marca) > -1);
      });
      var ord = $('#ordem') ? $('#ordem').value : 'recentes';
      var num = function (p) { return parseFloat(p.preco.replace(/[^\d,]/g, '').replace(',', '.')); };
      if (ord === 'menor') r.sort(function (a, b) { return num(a) - num(b); });
      if (ord === 'maior') r.sort(function (a, b) { return num(b) - num(a); });
      lista.innerHTML = r.map(cardHTML).join('');
      $('#total').textContent = r.length === 1 ? '1 peça' : r.length + ' peças';
      $('#vazio').hidden = r.length > 0;
      $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', String(f[b.dataset.f].indexOf(b.dataset.v) > -1)); });
      $$('[data-fm]').forEach(function (c) { c.checked = f.marca.indexOf(c.value) > -1; });
      $('#so-pronta').checked = f.pronta;
    }
    $$('[data-f]').forEach(function (b) { b.addEventListener('click', function () { tog(b.dataset.f, b.dataset.v); desenhar(); }); });
    $$('[data-fm]').forEach(function (c) { c.addEventListener('change', function () { tog('marca', c.value); desenhar(); }); });
    $('#so-pronta').addEventListener('change', function (e) { f.pronta = e.target.checked; desenhar(); });
    if ($('#ordem')) $('#ordem').addEventListener('change', desenhar);
    $$('[data-limpar]').forEach(function (b) { b.addEventListener('click', function () { f = { tam: [], num: [], cor: [], marca: [], pronta: false }; desenhar(); }); });
    var af = $('.abrir-filtros');
    if (af) af.addEventListener('click', function () {
      var a = !$('.filtros').classList.contains('aberto');
      $('.filtros').classList.toggle('aberto', a); af.setAttribute('aria-expanded', String(a));
      af.textContent = a ? 'Fechar filtros' : 'Filtrar';
    });
    desenhar();
  }

  /* ---------- produto ---------- */
  var prod = $('#produto');
  if (prod) {
    var EST = { P: 4, M: 2, G: 1, GG: 0 };
    var st = { tam: null, qtd: 1 };
    var grande = $('#foto-grande');
    $$('.miniaturas button').forEach(function (b) {
      b.addEventListener('click', function () {
        grande.src = b.dataset.src; grande.alt = b.getAttribute('aria-label');
        $$('.miniaturas button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    $$('[data-cor]').forEach(function (b) {
      b.addEventListener('click', function () {
        $('#cor-nome').textContent = b.dataset.cor;
        $$('[data-cor]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    function atualizar() {
      $$('[data-tam]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.tam === st.tam)); });
      $('#tam-nome').textContent = st.tam ? ': ' + st.tam : '';
      var est = $('#estoque'), n = st.tam ? EST[st.tam] : null;
      est.textContent = n === null ? 'Escolha um tamanho para ver o estoque. GG esgotado.' : (n === 1 ? 'Última peça no ' + st.tam : n + ' peças no ' + st.tam + ', pronta entrega');
      est.style.color = n === 1 ? 'var(--alerta)' : '';
      $('#qtd').textContent = st.qtd;
      $$('[data-add]').forEach(function (b) { b.textContent = st.tam ? 'Adicionar à sacola' : 'Escolha o tamanho'; });
    }
    $$('[data-tam]').forEach(function (b) { b.addEventListener('click', function () { st.tam = b.dataset.tam; st.qtd = 1; atualizar(); }); });
    $('#menos').addEventListener('click', function () { st.qtd = Math.max(1, st.qtd - 1); atualizar(); });
    $('#mais').addEventListener('click', function () {
      if (!st.tam) { toast('Escolha o tamanho primeiro.'); return; }
      if (st.qtd >= EST[st.tam]) { toast('Só temos ' + EST[st.tam] + ' no ' + st.tam + '.'); return; }
      st.qtd++; atualizar();
    });
    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!st.tam) { toast('Escolha o tamanho primeiro.'); $('.tamanhos').scrollIntoView({ block: 'center' }); return; }
        contar(st.qtd); toast('Adicionado à sacola: Vestido Texturizado Elegante, ' + $('#cor-nome').textContent + ', tamanho ' + st.tam + '.');
      });
    });
    $$('[data-look]').forEach(function (b) {
      b.addEventListener('click', function () {
        var on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Adicionado' : 'Adicionar ao look';
        contar(on ? 1 : -1); if (on) toast('Adicionado à sacola: ' + b.dataset.look + '.');
      });
    });
    $('#calc-frete').addEventListener('click', function () {
      var v = $('#cep').value.replace(/\D/g, '');
      $('#frete-res').textContent = v.length === 8 ? 'Na versão final, aparecem aqui o prazo e o valor do envio para esse CEP.' : 'Digite os 8 números do CEP.';
    });
    atualizar();
  }

  /* ---------- formulário do atacado ---------- */
  var form = $('#form-atacado');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = $('#ok-atacado'); ok.hidden = false; ok.focus();
    form.scrollIntoView({ block: 'start' });
  });

  /* look da home */
  $$('[data-look-todo]').forEach(function (b) {
    b.addEventListener('click', function () { location.href = 'produto.html'; });
  });
})();
