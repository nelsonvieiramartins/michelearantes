# Michele Arantes: protótipo de apresentação

Versão navegável e responsiva da loja Boutique Michele Arantes, montada sobre a estrutura da loja Tamanduá Gigante.

Páginas: início, categoria com filtros, produto, pagamento/envio/trocas e uma prévia do painel (editar produto).

O atacado está fora desta apresentação, que mostra só o varejo. A página e os textos estão guardados em `_fonte/guardado/` para voltar depois.

- Site estático: HTML, CSS e JavaScript, sem dependências e sem etapa de build para publicar.
- Textos entre colchetes, como `[QTD MÍNIMA]`, são informações que ainda faltam da cliente.
- Fotos provisórias, recortadas das imagens de conceito.

## Publicar

- **GitHub Pages:** Settings › Pages › Deploy from a branch › `main` / `(root)`.
- **Vercel:** Add New › Project › importar este repositório › Framework Preset "Other" › Deploy.

## Editar

As partes comuns (faixa, cabeçalho, rodapé, menus) ficam em `_fonte/build.py`, e o miolo de cada página em `_fonte/paginas/`. Depois de editar, gere as páginas de novo:

```
python3 _fonte/build.py .
```
