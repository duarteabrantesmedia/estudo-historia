# HCT Study — Estudo Interativo

Aplicação web de estudo para a disciplina de **História da Computação e Tecnologia (HCT)** do ISTEC. Apresenta 6 módulos de matéria com imagens das aulas, sistema de quizzes, flashcards (active recall), boss fight final, pesquisa global e temporizador Pomodoro.

## Como abrir

A app é **100% client-side** (HTML + CSS + JS puro, sem build). Para abrir:

### Opção A — Abrir diretamente (mais simples)
```bash
open "src/index.html"          # macOS
xdg-open "src/index.html"      # Linux
start src/index.html           # Windows
```

### Opção B — Servir via HTTP local (recomendado)
O HTTP evita algumas limitações de `localStorage` em `file://` e é mais rápido. **Importante:** servir a partir da raiz do projeto, **não** da pasta `src/`:

```bash
# Na raiz do projeto (onde estão src/, assets/, docs/):
python3 -m http.server 8000
# depois abrir http://localhost:8000/src/
```

> Os caminhos das imagens nos `data_m*.js` são **relativos à pasta `src/data/`** (`../assets/images/...`), portanto só funcionam se o URL base apontar para dentro de `src/`. Servir da raiz resolve isto.

## Estrutura de Pastas

```
.
├── .opencode/                 # Configuração e skills do opencode (IA)
│   └── skills/
│       └── pdf-audit-polish.md
│
├── src/                       # Código fonte da aplicação
│   ├── index.html             # Estrutura HTML (4 views)
│   ├── css/
│   │   ├── style.css          # Layout principal
│   │   ├── components.css     # Widgets (Pomodoro, Search, Flashcard)
│   │   └── theme.css          # Variáveis de cor (claro/escuro)
│   ├── js/
│   │   ├── app.js             # Lógica principal (views, quizzes, boss)
│   │   ├── study_tools.js     # Pesquisa + geração de flashcards
│   │   └── productivity.js    # Pomodoro + cálculo de progresso
│   └── data/
│       ├── data_m1.js         # O Pensamento Helénico
│       ├── data_m2.js         # John Von Neumann
│       ├── data_m3.js         # A Microinformática
│       ├── data_m4.js         # A Internet e a World Wide Web
│       ├── data_m5.js         # A Revolução Multimédia
│       └── data_m6.js         # A Sociedade da Informação
│
├── assets/                    # Ficheiros estáticos
│   ├── images/                # 565 slides PNG (m1–m6)
│   └── pdfs/                  # 6 PDFs originais das aulas
│
└── docs/                      # Documentação
    ├── MEMORY.md              # Memória central do projeto (para IAs)
    └── relatorio_gap_analysis_m3.md
```

## Funcionalidades

- **4 vistas principais:** Mapa de módulos · Leitura com secções · Flashcards 3D · Boss Fight
- **6 módulos** (~559 imagens, ~277 quizzes) com narrativa coesa
- **Sistema de pontuação** persistido em `localStorage`
- **Pomodoro** 25/5 min
- **Pesquisa global** em toda a matéria
- **Modo escuro** com transição suave
- **Reset global e reset de módulo**

## Mais informação

- Contexto completo, decisões de design, histórico de sessões e regras de manutenção: ver [`docs/MEMORY.md`](docs/MEMORY.md)
- Skill de auditoria PDF → texto: [`.opencode/skills/pdf-audit-polish.md`](.opencode/skills/pdf-audit-polish.md)
