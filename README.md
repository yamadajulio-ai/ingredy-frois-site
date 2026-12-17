# Site Ingredy Frois - Psicologia

Site profissional da psicologa Ingredy Frois.
**Dominio:** ingredyfrois.com.br

## Stack

- HTML5, CSS3 e JavaScript puro (sem frameworks, sem build tools)
- Hospedado no GitHub Pages com dominio customizado (arquivo `CNAME`)

## Estrutura de Pastas

```
├── css/style.css           # Estilos do site inteiro
├── js/main.js              # Menu mobile, animacoes, widget WhatsApp
├── index.html              # Homepage
├── sobre.html              # Sobre a Ingredy
├── abordagens.html         # Abordagens terapeuticas
├── formacoes.html          # Formacoes e certificacoes
├── investimento.html       # Valores e pacotes
├── contato.html            # Pagina de contato
├── depressao.html          # Especialidade: depressao
├── transtorno-bipolar.html # Especialidade: transtorno bipolar
├── landing-page.html       # Antiga: só redireciona pra home (noindex)
├── agendar.html            # Pré-agendamento (anúncios da Meta)
├── llms.txt                # Resumo do site pros assistentes de IA
├── <chave>.txt             # Chave do IndexNow (Bing)
├── sitemap.xml             # Sitemap para SEO
├── robots.txt              # Configuracao para crawlers
└── CNAME                   # Dominio customizado (ingredyfrois.com.br)
```

## Paleta de Cores (CSS Custom Properties em `:root`)

| Variavel         | Valor     | Descricao      |
|------------------|-----------|----------------|
| `--primary`      | `#5B7B6F` | Verde salvia   |
| `--primary-dark` | `#4A6A5E` | Verde escuro   |
| `--accent`       | `#C8A96E` | Dourado        |
| `--dark`         | `#2D3436` | Texto escuro   |
| `--text`         | `#4A4A4A` | Texto padrao   |
| `--bg`           | `#F5F0E8` | Fundo bege     |
| `--white`        | `#FAFAF5` | Branco suave   |

## Fontes (Google Fonts)

- **DM Sans** — corpo do texto
- **Playfair Display** — titulos (h1 a h4)

## SEO

- `sitemap.xml` com todas as paginas
- `robots.txt` permitindo todos os crawlers
- JSON-LD structured data em cada pagina HTML (tipos: ProfessionalService, Person, MedicalWebPage com autora e data de revisao, FAQPage, ItemList)
- `llms.txt` na raiz e IndexNow (chave em `<chave>.txt`): ao mudar pagina, avisar o Bing pelo IndexNow
- Origem no WhatsApp (`js/google-tag.js`): (Google) anuncio, (Instagram), (IA) assistente de IA, (Busca) busca organica

## Imagens Principais

- `foto-perfil.jpg` — foto do topo da home e das paginas de bipolar e depressao
- `IMG_4815.JPG.jpeg` — imagem de compartilhamento (og:image); `IMG_4825.JPG.jpeg` — pagina Sobre
- `ingredy-consultorio.jpg` — paginas de bipolar e depressao
- `logo-if.svg` / `logo-if.png` — logo do site
- Fotos que nao eram usadas sairam do site em 17/12/2026 (copia na pasta da cliente no GUIMAOPS)
- Favicons: `favicon.ico`, `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`

## Como Editar

1. Clone ou baixe o repositorio
2. Abra qualquer arquivo HTML em um editor de texto
3. O CSS esta todo em `css/style.css` e o JS em `js/main.js`
4. Para testar localmente, abra o `index.html` no navegador
5. Para deploy no GitHub Pages, basta fazer push para a branch `main`

## Cache Bust

Os arquivos CSS e JS sao referenciados com query string para cache bust (ex: `style.css?v=6`). Ao fazer alteracoes significativas, incremente o numero da versao nos links dentro dos HTMLs.
