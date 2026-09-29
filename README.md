<div align="center">

# 💕 Pedido de Namoro Interativo

**Uma experiência web romântica e personalizável para pedir em namoro ou celebrar o Dia dos Namorados.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-nenhuma-ff4f8b?style=flat)
![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-green?style=flat)

</div>

<!-- Adicione uma captura de tela ou GIF da página:
<p align="center"><img src="docs/preview.gif" alt="Demonstração do projeto" width="600"></p>
-->

---

## Sumário

- [Visão geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Fluxo da experiência](#fluxo-da-experiência)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Primeiros passos](#primeiros-passos)
- [Personalização](#personalização)
- [Publicação](#publicação)
- [Compatibilidade](#compatibilidade)
- [Roadmap](#roadmap)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## Visão geral

Este projeto é uma página estática, feita apenas com HTML, CSS e JavaScript puros, que transforma um pedido de namoro em uma pequena jornada interativa. A pessoa responde ao pedido, faz um quiz sobre o casal, revela vales de amor e, por fim, recebe uma carta escrita em tempo real na tela.

Todo o conteúdo (perguntas, vales, texto da carta e imagens) pode ser editado sem nenhum conhecimento avançado, e o projeto não exige instalação, build ou servidor.

## Funcionalidades

| Recurso | Descrição |
|---|---|
| **Pedido interativo** | O botão "Não" foge do cursor, deixando "SIM" como única opção. |
| **Celebração animada** | Confetes, palavras de amor flutuantes e emojis orbitando o título. |
| **Quiz do casal** | 5 perguntas de múltipla escolha, com feedback visual e pontuação final. |
| **Vales de amor** | Cartas que viram ao toque para revelar presentes e promessas. |
| **Carta de amor** | Texto com efeito de máquina de escrever, ilustrações em SVG e visual de papel. |
| **Visual moderno** | Fundo em degradê com brilhos desfocados e tipografia elegante. |
| **Responsivo** | Layout adaptado para celular e desktop. |
| **Acessível por teclado** | Os vales podem ser revelados com `Enter` ou `Espaço`. |

## Fluxo da experiência

```
Pedido  →  SIM  →  Celebração  →  Quiz  →  Vales de amor  →  Carta
```

1. A página abre com o pedido de namoro.
2. Ao clicar em **SIM**, a celebração começa.
3. Após 5 segundos, o **quiz** é exibido.
4. Ao concluir o quiz, a pessoa escolhe seus **vales de amor**.
5. Com todos os vales revelados, a **carta** é aberta.

## Tecnologias

- **HTML5, CSS3 e JavaScript (ES6+)**, sem frameworks ou bibliotecas
- [Google Fonts](https://fonts.google.com/): Cormorant Garamond e Great Vibes
- [Font Awesome](https://fontawesome.com/): ícones dos botões

## Estrutura do projeto

```
.
├── index.html       # Estrutura da página e da carta
├── style.css        # Estilos gerais, animações e visual da carta
├── script.js        # Lógica do pedido, confetes e texto da carta
├── atividades.js    # Quiz e vales de amor (inclui o próprio CSS)
└── README.md
```

> **Importante:** o `atividades.js` deve ser carregado **depois** do `script.js`, pois ele estende o fluxo de abertura da carta.

## Primeiros passos

### Pré-requisitos

Apenas um navegador moderno e conexão com a internet, já que fontes, ícones e GIFs são carregados de servidores externos.

### Executando localmente

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/seu-repositorio.git

# 2. Acesse a pasta
cd seu-repositorio

# 3. Abra o index.html no navegador
```

Se preferir, use a extensão **Live Server** do VS Code para recarregar a página automaticamente a cada alteração.

### Ordem dos scripts

Confira se o final do `index.html` está assim:

```html
<script src="script.js"></script>
<script src="atividades.js"></script>
```

## Personalização

### Carta

| O que alterar | Onde |
|---|---|
| Texto dos parágrafos | Lista `letterParagraphs` em `script.js` |
| Data, saudação e assinatura | Trechos correspondentes em `index.html` |
| Flexão de gênero | Substitua expressões como `Obrigado(a)` e `o(a)` pela forma correta |

### Quiz

Edite a lista `QUIZ` no topo do `atividades.js`:

```js
{
  q: "Onde foi o nosso primeiro encontro?",
  options: ["No cinema", "Na praia", "Em um café", "Na casa de amigos"],
  correct: 2 // posição da resposta certa (começa em 0)
}
```

### Vales de amor

Edite a lista `VALES` no topo do `atividades.js`:

```js
{ emoji: "🍽️", titulo: "Jantar a dois", texto: "Vale um jantar romântico, por minha conta." }
```

Perguntas e vales podem ser adicionados ou removidos livremente. O layout e a contagem se ajustam automaticamente.

### Visual e imagens

| O que alterar | Onde |
|---|---|
| Cores principais (`#ff4f8b`, `#d4245a`) | `style.css` |
| Degradê e brilhos do fundo | Bloco `body` e `body::before` / `body::after` em `style.css` |
| GIF inicial do ursinho | Tag `<img id="bear">` em `index.html` |
| GIF do beijo | Função `yesClick()` em `script.js` |

## Publicação

Por ser um site estático, o projeto pode ser hospedado gratuitamente:

- **[GitHub Pages](https://pages.github.com/):** envie o projeto para um repositório e ative o Pages em *Settings → Pages*.
- **[Netlify](https://www.netlify.com/):** arraste a pasta do projeto para o painel e receba o link.
- **[Vercel](https://vercel.com/):** importe o repositório e faça o deploy com um clique.

## Compatibilidade

Testado para funcionar nas versões recentes de Chrome, Edge, Firefox e Safari, em desktop e dispositivos móveis. Os efeitos de desfoque (`backdrop-filter`) podem variar em navegadores mais antigos.

## Roadmap

- [x] Pedido interativo com botão fugitivo
- [x] Carta com efeito de máquina de escrever
- [x] Quiz do casal
- [x] Vales de amor
- [ ] Contador de tempo juntos
- [ ] Galeria de fotos do casal
- [ ] Música de fundo com controle de play/pause
- [ ] Formulário para gerar páginas personalizadas por link ou QR Code

## Contribuindo

Contribuições são bem-vindas.

1. Faça um fork do projeto.
2. Crie uma branch para a sua alteração: `git checkout -b feature/minha-ideia`
3. Faça o commit: `git commit -m "Adiciona minha ideia"`
4. Envie para o repositório: `git push origin feature/minha-ideia`
5. Abra um Pull Request.

## Licença

Distribuído sob a licença MIT. Adicione um arquivo `LICENSE` ao projeto ou ajuste esta seção conforme a licença que preferir.

---

<div align="center">

Feito com ❤️ para celebrar o amor.

</div>