# Clínica Soul — arquivos separados

```
export/
├── index.html   markup semântico, sem estilo inline
├── styles.css   variáveis de cor, componentes, ondas, animações, responsivo
└── script.js    reveal por scroll, carrossel de resultados, FAQ, faixa do corpo clínico
```

## O que trocar por conteúdo real

| Onde | O quê |
|---|---|
| `.header__logo` | logo da clínica (`<img src="img/logo.svg">`) |
| `.hero__media .ph` | trocar pelo `<video src="video/hero.mp4" autoplay muted loop playsinline poster="img/hero-poster.jpg">` (o comentário com a tag pronta já está no HTML) |
| `.ph` (todos) | `<img>` das fotos: recepção, consultório, retratos dos médicos, thumbnails dos depoimentos |
| `.map .ph` | embed do Google Maps (`<iframe>`) |
| `wa.me/550000000000` | número real do WhatsApp |
| Nome / CRM / endereço / telefone | dados reais da clínica |

## Comportamentos em `script.js`

- **Reveal**: qualquer elemento com `data-reveal="up|down|left|scale"` entra ao se aproximar da viewport, em sequência (130 ms entre vizinhos).
- **Carrossel de resultados**: loop infinito, clique no slide lateral ou arraste no celular; os inativos ficam menores, com opacidade reduzida e sem receber clique no vídeo.
- **Corpo clínico**: faixa contínua em CSS, pausa e amplia no hover (o script duplica a lista para o loop).
- **FAQ**: acordeão de item único aberto.

## Paleta

`#194C38` verde institucional · `#90BA95` sage · `#F2EADC` bege · `#FAF6EC` bege claro · `#F2F2F2` cinza · `#FBFAF7` off-white · `#222022` tinta

Fontes: Marcellus (títulos) e Karla (texto), via Google Fonts.
