#!/usr/bin/env python3
"""Gera as páginas estáticas do protótipo Michele Arantes a partir de partes comuns."""
import sys, pathlib
OUT = pathlib.Path(sys.argv[1])
BODIES = pathlib.Path(__file__).parent / "paginas"

I = {
 "busca": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
 "conta": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 "sacola": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
 "menu": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
 "fechar": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 "whats": '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19.1L4 20Z"/></svg>',
 "escudo": '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
 "casa": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/></svg>',
 "grade": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></svg>',
 "caixa": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h18v12H3z"/><path d="M8 8V5h8v3"/></svg>',
 "etiqueta": '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8L3 12Z"/><circle cx="7.5" cy="8.5" r="1.5"/></svg>',
 "seta": '<span aria-hidden="true">→</span>',
}
WHATS_MSG = "Na versão final, este botão abre o WhatsApp da loja."

NAV = [("todas","Novidades"),("moda","Moda Feminina"),("lingerie","Lingerie"),("bolsas","Bolsas"),("tenis","Tênis"),("ofertas","Ofertas")]

def head(title, desc):
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#111111">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="assets/img/hero.jpg">
<link rel="icon" href="assets/img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Jost:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/css/style.css">
</head>
'''

def topo(ativo):
    nav = "".join(
        f'<a href="categoria.html?c={c}" data-c="{c}"{" class=\"oferta\"" if c=="ofertas" else ""}>{n}</a>' for c, n in NAV)
    gav = "".join(f'<a href="categoria.html?c={c}" data-c="{c}">{n}</a>' for c, n in NAV)
    return f'''<a class="sr-only" href="#conteudo">Pular para o conteúdo</a>
<div class="faixa"><span>Pronta entrega</span><i aria-hidden="true">·</i><span>Enviamos para todo o Brasil</span><i class="extra" aria-hidden="true">·</i><span class="extra">Pix ou 6x sem juros</span></div>
<header class="topo">
<div class="wrap topo-in">
<button class="ico so-mobile" type="button" data-menu aria-label="Abrir menu">{I["menu"]}</button>
<a class="logo" href="index.html" aria-label="Boutique Michele Arantes, início"><img src="assets/img/logo.png" alt="Boutique Michele Arantes" width="900" height="232"></a>
<nav class="nav" aria-label="Categorias">{nav}</nav>
<div class="icones">
<a class="ico so-desktop" href="#" data-demo="A busca usa o mesmo sistema da Tamanduá Gigante." aria-label="Buscar">{I["busca"]}</a>
<a class="ico so-desktop" href="#" data-demo="Entrar, cadastro e Minha conta usam o mesmo sistema da Tamanduá Gigante." aria-label="Minha conta">{I["conta"]}</a>
<a class="ico" href="#" data-sacola-link aria-label="Sacola">{I["sacola"]}<span class="badge" data-sacola>0</span></a>
</div>
</div>
</header>
<div class="gaveta" id="gaveta">
<div class="gaveta-fundo" data-menu></div>
<nav class="gaveta-painel" aria-label="Menu">
<div class="gaveta-topo"><img src="assets/img/logo.png" alt="" style="height:36px;width:auto"><button class="ico" type="button" data-menu aria-label="Fechar menu">{I["fechar"]}</button></div>
{gav}
<a href="atendimento.html">Pagamento, envio e trocas</a>
<a href="#" data-demo="{WHATS_MSG}">Falar no WhatsApp</a>
</nav>
</div>
'''

def rodape():
    return f'''<footer class="rodape">
<div class="wrap rodape-in">
<div class="rodape-col"><img src="assets/img/logo-creme.png" alt="Boutique Michele Arantes" width="900" height="232" style="height:56px;width:auto;max-width:100%;align-self:flex-start;object-fit:contain"><span style="margin-top:8px">Moda feminina, lingerie, bolsas e tênis. Pronta entrega e envio para todo o Brasil.</span></div>
<div class="rodape-col"><b>Loja</b><a href="categoria.html?c=todas">Novidades</a><a href="categoria.html?c=moda">Moda Feminina</a><a href="categoria.html?c=ofertas">Ofertas</a></div>
<div class="rodape-col"><b>Ajuda</b><a href="atendimento.html">Formas de pagamento</a><a href="atendimento.html">Envio e prazos</a><a href="atendimento.html">Trocas e devoluções</a><a href="#" data-demo="{WHATS_MSG}">WhatsApp</a></div>
<div class="rodape-col"><b>Pagamento</b><div class="pags"><span>Pix</span><span>Visa</span><span>Master</span><span>Elo</span><span>Amex</span><span>Boleto</span></div><span style="margin-top:8px">Atendimento <span class="ph">[HORÁRIO]</span></span></div>
</div>
<div class="wrap rodape-base">Boutique Michele Arantes · CNPJ <span class="ph">[CNPJ]</span> · <span class="ph">[CIDADE/UF]</span> · Protótipo de apresentação, dezembro de 2026</div>
</footer>
'''

def barra(ativo):
    def cur(k): return ' aria-current="page"' if k == ativo else ""
    return f'''<nav class="barra-inferior" aria-label="Navegação principal">
<a href="index.html"{cur("inicio")}>{I["casa"]}Início</a>
<a href="categoria.html?c=todas"{cur("categoria")}>{I["grade"]}Categorias</a>
<a href="categoria.html?c=ofertas">{I["etiqueta"]}Ofertas</a>
<a href="#" data-demo="{WHATS_MSG}">{I["whats"].replace('18','22')}WhatsApp</a>
<a href="#" data-sacola-link>{I["sacola"]}Sacola</a>
</nav>
'''

TELAS = [("index.html","Início"),("categoria.html?c=moda","Categoria com filtros"),("produto.html","Produto"),("atendimento.html","Pagamento, envio e trocas"),("painel.html","Painel: editar produto")]
def demo(arquivo):
    links = "".join(f'<a href="{h}"{" aria-current=\"page\"" if h.split("?")[0]==arquivo else ""}>{n}</a>' for h, n in TELAS)
    return f'''<div class="demo"><button type="button" aria-expanded="false" aria-controls="demo-lista">Telas da apresentação</button>
<div class="demo-lista" id="demo-lista"><small>Protótipo Michele Arantes</small>{links}</div></div>
'''

PAGINAS = {
 "index.html": ("Boutique Michele Arantes | Moda, lingerie e acessórios", "Moda feminina, lingerie, bolsas e tênis com pronta entrega e envio para todo o Brasil.", "inicio"),
 "categoria.html": ("Moda Feminina | Michele Arantes", "Catálogo com filtros por tamanho, numeração, cor, marca e disponibilidade.", "categoria"),
 "produto.html": ("Vestido Texturizado Elegante | Michele Arantes", "Vestido midi texturizado preto, pronta entrega.", "categoria"),
 "atendimento.html": ("Pagamento, envio e trocas | Michele Arantes", "Formas de pagamento, envio para todo o Brasil, trocas e atendimento pelo WhatsApp.", ""),
}

for arq, (title, desc, ativo) in PAGINAS.items():
    corpo = (BODIES / arq).read_text(encoding="utf-8")
    for k, v in I.items(): corpo = corpo.replace("{{" + k + "}}", v)
    corpo = corpo.replace("{{whatsmsg}}", WHATS_MSG)
    html = head(title, desc) + "<body>\n" + topo(ativo) + '<main id="conteudo">\n' + corpo + "</main>\n" + rodape() + barra(ativo) + demo(arq) + '<script src="assets/js/app.js"></script>\n</body>\n</html>\n'
    (OUT / arq).write_text(html, encoding="utf-8")

# painel: layout próprio
corpo = (BODIES / "painel.html").read_text(encoding="utf-8")
html = head("Painel: editar produto | Michele Arantes", "Prévia do painel administrativo.") + "<body>\n" + corpo + demo("painel.html") + '<script src="assets/js/app.js"></script>\n</body>\n</html>\n'
(OUT / "painel.html").write_text(html, encoding="utf-8")
print("ok")
