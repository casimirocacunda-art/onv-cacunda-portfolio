# O.N.V. Cacunda — portfólio editorial (versão 2)

Site estático, responsivo e acessível para a **O.N.V. Cacunda**, empresa angolana especializada em fabricação, instalação e manutenção de equipamentos hoteleiros em aço inoxidável.

Esta versão foi redesenhada para **não repetir a identidade nem a estrutura** de `onvcacunda.wuaze.com`.

## O que mudou

- **Identidade visual:** paleta clara (papel quente + tinta preta + terracota), tipografia editorial com itálica serifada nos destaques, selos e faixa de serviços em movimento.
- **Estrutura inédita:** Abertura → Estúdio → Processo → Trabalhos → Catálogo → Arquivo → Vozes → Contacto.
- **Processo em acordeão**, em vez de uma lista simples de serviços.
- **Trabalhos em estudos de caso alternados** (imagem/texto trocam de lado).
- **Catálogo em trilho horizontal** com filtros por categoria.
- **Arquivo fotográfico em contact sheet**, com carregamento progressivo e lightbox.
- **Vozes** com navegação por setas e tab.
- Cores ajustadas para contraste **WCAG AA** em textos pequenos.

A versão anterior ficou guardada em `_versao-anterior/`.

## Arquivos

| Arquivo / pasta | Função |
| --- | --- |
| `index.html` | Estrutura e conteúdo das oito seções |
| `styles.css` | Direção editorial, layout, responsividade e acessibilidade |
| `script.js` | Menu mobile, navegação ativa, acordeão, filtros, lightbox, depoimentos, validação e WhatsApp |
| `assets/img/` | Logótipo e fotografias oficiais (produtos, projetos e estúdio) |
| `assets/galeria/` | As 81 fotografias fornecidas (`foto-01.jpeg` a `foto-81.jpeg`) |
| `_versao-anterior/` | Cópia do design e estrutura anteriores |

## Informações utilizadas

Conteúdo institucional obtido em **onvcacunda.wuaze.com** (nome, descrição, missão, visão, valores, serviços, produtos, projetos, clientes, depoimentos e contactos). Contacto também referido no Facebook como “O.N.V Cacunda”.

- Telefone / WhatsApp: **+244 925 558 981**
- E-mail: **onvcacunda64@gmail.com**
- Localização: **Luanda, Angola**

> As fotografias em `uploads/` do site original retornam erro 500. Por isso, os projetos usam as fotografias válidas de `assets/img/`, e as 81 fotos fornecidas ficam no arquivo com legendas genéricas — ajuste os `alt` em `script.js` se souber o que cada foto representa.

## Visualizar

Abra `index.html` no navegador ou sirva a pasta:

```powershell
cd "C:\Users\casim\Documents\Projeto Padrão\portfolio-onv-cacunda"
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## Funcionalidades

- Menu mobile com numeração das seções e realce do link ativo.
- Acordeão dos seis serviços (um aberto por vez).
- Filtro do catálogo por categoria e pedido de orçamento por produto.
- Arquivo com 81 fotos, botão “Carregar arquivo completo” e lightbox com teclado.
- Depoimentos com setas, tab e contador.
- Formulário validado que abre o WhatsApp com os dados do cliente.
- `prefers-reduced-motion` respeitado e foco visível em todos os controlos.

## Publicar

Pasta estática: funciona em GitHub Pages, Netlify, Vercel ou hospedagem compartilhada. Basta enviar `index.html`, `styles.css`, `script.js`, `robots.txt` e `assets/`.
