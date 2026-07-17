# MEMORY.md - Histórico, Contexto e Funcionalidades do Projeto

Este ficheiro serve como a memória central para qualquer inteligência artificial que trabalhe neste projeto. **Deves ler este ficheiro no início de cada sessão e atualizá-lo sempre que uma nova funcionalidade for adicionada, removida ou modificada.**

> ⚠️ **NOTA (2026-07-18):** As secções "Arquitetura de Ficheiros", "Estrutura do data.js" e "Funcionalidades Detalhadas" abaixo descrevem o projeto como era em jul/2026 (6 módulos). O estado atual é: **17 módulos (m1–m17)**, imagens em `src/assets/images/` (1562 ficheiros), paths `assets/images/...`, temporizador de estudo por módulo (não Pomodoro), dashboard de progresso, sistema de tiers, filtros/ordenação e badges 🏆 de boss. Consultar `AGENTS.md` para o estado atual; o histórico abaixo permanece como registo.

---

---

## Perfil do Utilizador & Preferências de Design
- **Nome do Estudante:** Duarte
- **Sistema Operativo:** macOS
- **Idioma principal da Web App:** Português nativo (`pt-PT`)
- **Estilo Visual:** Neo-Brutalismo de Alto Contraste.
  - **Cores:** Fundo escuro (Preto/Cinza Escuro), texto branco/cinza claro, verde esmeralda profundo como destaque.
  - **Bordas & Sombras:** Bordas grossas de 2px ou 3px e sombras sólidas sem desfoque (ex: `box-shadow: 6px 6px 0px var(--text-color)`).
  - **Cantos:** Totalmente retos (`border-radius: 0;`).
  - **Tipografia:**
    - Títulos: **Bebas Neue** (grande impacto, condensado).
    - Corpo e Botões: **Space Grotesk** (geométrica e limpa).
- **Estilo de Trabalho da IA:** O utilizador prefere e exige sempre uma **verificação 100% manual** por parte da IA (ex: ler efetivamente o código/texto gerado) para garantir a qualidade, em vez de depender cegamente de scripts de validação automatizada.

---

## Arquitetura de Ficheiros do Projeto
A aplicação localiza-se na pasta `/Users/duarteabrantes/Desktop/projetos/estudo história/` e está organizada em:

```
.
├── .opencode/                 # Configuração e skills do opencode
│   └── skills/pdf-audit-polish.md
├── src/                       # Código fonte da aplicação
│   ├── index.html             # Carrega appData=[] + 6 data + 3 JS + 3 CSS
│   ├── css/{style,components,theme}.css
│   ├── js/{app,study_tools,productivity}.js
│   └── data/data_m1.js … data_m6.js
├── assets/
│   ├── images/                # 565 slides PNG (m1–m6)
│   └── pdfs/                  # 6 PDFs de estudo originais
└── docs/
    ├── MEMORY.md              # Este ficheiro
    ├── README.md              # Como abrir e estrutura
    └── relatorio_gap_analysis_m3.md
```

### Ficheiros principais
1. **src/index.html**: Estrutura HTML5 semântica. Carrega `appData = []` + 6 data modules + 3 JS + 3 CSS.
2. **src/css/style.css**: Layout principal Neo-Brutalista. Define variáveis CSS base e estrutura da página (grid, flexbox, views).
3. **src/css/components.css**: Widgets específicos: Pomodoro, Search Overlay, Progress Bar, Flashcard 3D.
4. **src/css/theme.css**: Variáveis de cor para Modo Claro e Escuro (`:root` e `body.dark-theme`).
5. **src/data/data_m1.js** a **data_m6.js**: Base de dados partida por módulo (6 ficheiros, cada um faz `appData.push(...)`). Contêm textos (HTML), arrays de imagens e quizzes. **Paths das imagens:** `../assets/images/mN_slideX.png`.
6. **src/js/app.js**: Lógica principal: navegação entre views, renderização de secções, sistema de quizzes modais, Boss Fight, Pomodoro, Pesquisa, Flashcards.
7. **src/js/study_tools.js**: Funções auxiliares: `searchModules()` (pesquisa global), `generateFlashcards()` (gera flashcards a partir de quizzes).
8. **src/js/productivity.js**: Lógica do Pomodoro e `calculateModuleProgress()` (calcula progresso por módulo via localStorage).

### Pastas de assets
- `assets/images/`: 565 slides em PNG (m1-m6), exportados diretamente dos PDFs de estudo. Todas as imagens estão ligadas via `img-ref` nos textos e constam nos `images[]` das secções (path relativo: `../assets/images/...`).
- `assets/pdfs/`: 6 PDFs de estudo, um por módulo: 90p (m1), 107p (m2), 90p (m3), 101p (m4), 94p (m5), 77p (m6).

---

## Estrutura do data.js

```javascript
const appData = [
    {   // Módulo 1: "O Pensamento Helénico" — 6 secções, 90 imagens
        id: "m1",
        title: "...",
        sections: [
            {
                title: "Título da Secção",
                text: "<p>HTML formatado com <span class=\"img-ref\" data-img=\"images/m1_slideX.png\" data-caption=\"...\">slide X</span>...</p>",
                images: ["images/m1_slideX.png", ...],  // todas as imagens do módulo
                quizzes: [ { q, options, answer, hint, explanation }, ... ]
            },
            ...
        ],
        bossFight: [ ... ]  // ~12-22 perguntas de exame
    },
    { id: "m2", title: "John Von Neumann", ... },           // 7 sec, 107 img
    { id: "m3", title: "A Microinformática", ... },         // 6 sec, 90 img
    { id: "m4", title: "A Internet e a World Wide Web", ... }, // 6 sec, 101 img
    { id: "m5", title: "A Revolução Multimédia", ... },     // 5 sec, 94 img
    { id: "m6", title: "A Sociedade da Informação", ... }   // 4 sec, 77 img
];
```

### Regras importantes do data.js
- **Textos em HTML:** O campo `text` de cada secção contém HTML diretamente (não é Markdown). Usa `<p>`, `<strong>`, `<em>`, `<span class="img-ref">`.
- **Image References:** Cada `img-ref` tem `data-img` (path) e `data-caption` (legenda). O `setupImageRefs()` em app.js liga estes spans à imagem na coluna sticky.
- **Numeração sequencial por módulo:** Cada slide tem o label `"slide N"` onde N é o número do ficheiro (slide 40 → `mX_slide40.png`). A numeração não recomeça por secção — é global dentro do módulo.
- **Todas as imagens de cada módulo devem estar referenciadas** via `data-img` no texto e constar no `images[]` da respetiva secção. Imagens que não estejam referenciadas não podem ser visualizadas por hover/click.
- **Total de imagens:** 90 (m1), 107 (m2), 90 (m3), 101 (m4), 94 (m5), 77 (m6). Todas as 559 imagens estão referenciadas tanto nos arrays como nos spans de texto.
- **Formatação HTML:** Todo o texto usa `<p>` para parágrafos, `<strong>` para negrito (nunca `**`), `<em>` para itálico e `<span class="img-ref">` para referências a slides.
- **Labels das imagens:** Formato `"slide N"` onde N é o número do ficheiro (ex: `m2_slide40.png` → `slide 40`), contínuo por módulo.

---

## Funcionalidades Detalhadas

### 1. Sistema de Navegação (Views)
- **Map View** (`#map-view`): Menu principal com cartões de módulo.
- **Study View** (`#study-view`): Leitura com secções, imagens e quizzes.
- **Flashcards View** (`#flashcards-view`): Baralho 3D com flashcards gerados dos quizzes.
- **Boss View** (`#boss-view`): Desafio final do módulo.

### 2. Sistema de Quizzes Secção a Secção
- Quando o utilizador clica em "PRÓXIMO", verifica se há quizzes não respondidos na secção.
- Abre um modal com perguntas em fila.
- **Skip ("APENAS LER"):** Salta todos os quizzes da secção.
- **Close ("✕"):** Fecha o modal sem avançar.
- **Local Storage:** `passed_v4_${moduleId}_s${sectionIdx}` = array de índices de perguntas respondidas corretamente.
- Se acertar à primeira: 10 pontos. Senão: 0 pontos.

### 3. Boss Fight Final
- Após a última secção, inicia o Boss Fight.
- 12-22 perguntas de exame (variam por módulo).
- Acertar à primeira: 50 pontos.

### 4. Flashcards 3D (Active Recall)
- Gera dinamicamente de todos os quizzes (secções + boss fights).
- **Total:** ~277 flashcards.
- Baralhamento: Fisher-Yates shuffle (corrigido, anteriormente usava `.sort()` tendencioso).
- Filtro por módulo ou "Toda a Matéria".

### 5. Barra de Progresso
- `(currentSectionIdx + 1) / totalSections * 100` (mostra 100% na última secção).
- Boss Fight: 100%.
- `calculateModuleProgress()` em productivity.js calcula % global por módulo (compara quizzes corretos no localStorage).

### 6. Imagem Sticky (Coluna Esquerda)
- `activeImage.src = section.images[0]` por defeito.
- Hover/click/touch em `.img-ref` no texto muda a imagem com animação fade.
- `onerror` handler: mostra "Imagem não disponível" se o ficheiro faltar.

### 7. Resets (Global e Local)
- **Reset Geral:** Apaga todo o `localStorage`.
- **Reset de Módulo:** Apaga apenas as chaves `passed_v4_${modId}_s*` do módulo.

### 8. Pesquisa Global
- `searchModules(query)` em study_tools.js: pesquisa em títulos e textos de todas as secções.
- Mostra snippets. Click leva à secção correspondente.

### 9. Temporizador Pomodoro
- Ciclo: 25 min foco / 5 min pausa.
- Som: `Audio` API com `.play().catch()` para browsers que exigem interação do utilizador.
- Não persiste entre refreshes.

### 10. Modo Escuro
- Botão "ESCURO"/"CLARO" no header.
- Persiste em localStorage (`hct_darkmode`).
- Transição suave via classe `.theme-transition`.

---

## Alterações Recentes

### 2026-07-08 (Sessão 1): Bug fixes e melhorias
- **parseMarkdown simplificado:** O texto já vem em HTML, não em Markdown. Removido o wrapping adicional em `<p>` que criava parágrafos aninhados inválidos.
- **Progresso corrigido:** `(currentSectionIdx + 1) / totalSections * 100` para mostrar 100% na última secção.
- **Flashcard shuffle:** Substituído `.sort(() => Math.random() - 0.5)` por Fisher-Yates para baralhamento uniforme.
- **Imagens:** Adicionado `onerror` handler com fallback "Imagem não disponível".
- **Touch suport:** Adicionado `touchstart` listener para dispositivos móveis nos `.img-ref`.
- **JSON.parse seguro:** Envolto em try-catch para evitar crashes com localStorage corrompido.
- **Áudio Pomodoro:** Usa `.play().catch()` para lidar com browsers que exigem interação do utilizador.
- **Module 1 - Imagens:** Adicionadas referências `data-img` em falta para `m1_slide1.png` e `m1_slide23.png` no texto. Agora todas as 90 imagens do módulo 1 estão ligadas via `img-ref`.

### 2026-07-08 (Sessão 2): Numeração contínua e preenchimento total de imagens
- **Renumbering global:** Labels passaram de `"imagem N"` (reiniciava por secção) para `"slide N"` (contínuo por módulo, N = número do ficheiro).
- **Duplicados removidos:** Todas as referências duplicadas (mesmo slide em secções diferentes) foram eliminadas, mantendo apenas a 1ª ocorrência.
- **Arrays preenchidos:** Cada módulo passou a incluir **todas** as imagens do disco nos seus `images[]` (m1: 90, m2: 45→107, m3: 22→90, m4: 35→101, m5: 52→94, m6: 26→77).
- **img-refs adicionadas:** Inseridos `<span class="img-ref">` para todas as imagens que faltavam, distribuídos pelos parágrafos das secções.
- **0 imagens órfãs:** Todas as 559 imagens em disco estão referenciadas nos textos e nos arrays.
- **txt/ eliminado:** A pasta `txt/` foi removida por conter resumos desatualizados.

### 2026-07-08 (Sessão 3): Auditoria e polimento do Módulo 1
- **Auditoria completa:** Comparado o PDF original (90 slides, bullet points) com o texto narrativo de data.js — **0 erros factuais**, ~95% de cobertura.
- **5 correções aplicadas:**
  1. Escolas-templo sumérias (slide 8) — detalhe sobre formação de escribas
  2. Parafuso sem fim de Arquimedes e prensa (slide 58) — invenções concretas adicionadas
  3. Educação platónica (slide 69) — formação militar dos 18-20 anos e seleção de elite
  4. Obras de Aristóteles (slide 87) — enumeração dos domínios fundacionais
  5. Slide 65 — corrigida referência cruzada na secção 3; ref adicionada na secção 4 (Platão)
- **Narrativa:** O texto flui bem, transformando bullet points em prosa coesa com arco lógico (pré-Grécia → Mediterrâneo → ciência grega → filosofia → legado). Pronto para uso.
- **Skill criado:** `.opencode/skills/pdf-audit-polish.md` com o workflow de auditoria.

### 2026-07-08 (Sessão 4): Auditoria e polimento do Módulo 2 (Von Neumann)
- **Auditoria completa** do PDF (107 slides) vs data.js — **1 factual issue**: age at PhD (26 anos) propagado do PDF (era 22).
- **Cobertura:** 72% antes do polimento.
- **Correções aplicadas (8):**
  1. Referência ao artigo de 1928 sobre teoria dos jogos (slide 43)
  2. Aplicações económicas da teoria dos jogos (slide 95)
  3. Referência ao MANIAC de Metropolis em 1952 (slide 83)
  4. Método de Monte Carlo e simulação numérica (slide 104)
  5. Máquinas derivadas do EDVAC: ORDVAC e JOHNNIAC (slide 84)
  6. Autómato celular e Sonda de Von Neumann (slide 98)
  7. Singularidade Tecnológica com Ulam (slide 105)
  8. Honras: doutoramentos honoris causa, presidência da AMS, nomeação AEC (slide 103)
- **Itens já presentes (não precisaram de correção):**
  - Conflito de patentes Eckert/Mauchly vs von Neumann/Goldstine (slide 75) ✅
  - Analogia cérebro-máquina e neurónios artificiais (slide 87) ✅
  - Menção à morte a 8 de fevereiro de 1957 (slide 106) ✅
- **Narrativa:** 7/10 — temática e informativa, mas ainda ligeiramente enciclopédica. Biografia carece de arco cronológico mais forte.

### 2026-07-08 (Sessão 5): Auditoria e polimento dos Módulos 3–6
- **Módulo 3 (Microinformática):** 1 correção — Baudot (1874, código binário de 5 caracteres para telegrafia) adicionado ao texto narrativo (faltava completamente).
- **Módulo 4 (Internet):** 3 correções — (1) ARPANET: ano de instalação corrigido de 1962→1969; (2) INTELSAT (1964) e Early Bird (1965) adicionados; (3) Serviços Internet: e-mail, listservers, newsgroups, IRC adicionados ao texto.
- **Módulo 5 (Multimédia):** 9 correções — Apple II (Wozniak criou, Jobs teve sucesso), Vannevar Bush (1890–1974), Douglas Engelbart (n.1925), Tim Berners-Lee (n.1955), Marc Andreessen (n.1971), Pei-Yuan Wei (educação Berkeley), Netscape Navigator (1994), protocolos XML/DHTML/XHTML/WML, Andrew Lippman (MIT Media Lab, patentes, MPEG).
- **Módulo 6 (Sociedade da Informação):** 9 correções — ELLALINK (2021→2023), ligações ELLALINK (Madeira, Canárias, etc.), INTELSAT/EUTELSAT/INMARSAT com datas, NMT antes do GSM, datas de sistemas tradicionais (rádio 1896, TV 1926, etc.), potencialidades TIC, GÉANT-2/CLARA/CA.Net, custo Galileu (3,2 mil milhões €), HP Planet Partners (2,5M unidades).
- **Verificação final:** Todos os 6 módulos com refs= disk images, 0 empty (), 0 empty text, node -c OK. Total: 442,983 chars.

### 2026-07-08 (Sessão 6): Restauro e reconstrução total do data.js
- **Restauro de emergência:** O ficheiro data.js foi corrompido por um script Python. Restaurado a partir do backup em `~/Desktop/Escola - ISTEC/3º ano/exame história/webapp/data.js` (Phase 1, 385KB, 268/559 imagens).
- **Phase 2 — Imagens completadas:** Adicionadas 289 imagens em falta nos arrays e como `<span>` refs nos textos, distribuídas sequencialmente por secção em cada módulo (m1: 90/90, m2: 45→107, m3: 22→90, m4: 35→101, m5: 52→94, m6: 26→77). Total: 559/559.
- **Labels normalizados:** 276 labels "imagem N" convertidos para "slide N" (numeração global por módulo, N = número do ficheiro).
- **Phase 3 — Fixes factuais reaplicados:**
  - m1: Parafuso sem fim e prensa de Arquimedes adicionados
  - m2: Autómato celular, Sonda de Von Neumann, Singularidade, honras, MANIAC (já presente), teoria dos jogos (já presente), 1928 paper (já presente)
  - m3: Baudot 1874 adicionado
  - m4: ARPANET 1962→1969, INTELSAT/Early Bird, serviços Internet (e-mail, listservers, newsgroups, IRC)
  - m5: Datas biográficas (Bush 1890–1974, Engelbart n.1925, Berners-Lee n.1955, Andreessen n.1971), Netscape Navigator, protocolos XML/DHTML/XHTML/WML, Lippman MIT
  - m6: ELLALINK 2021→2023, ligações Madeira/Canárias, INTELSAT/EUTELSAT/INMARSAT, NMT, potencialidades TIC, GÉANT-2/CLARA/CA.Net, custo Galileu (3,2MM €), HP Planet Partners
- **Phase 4 — Placeholders vazios:** 0 `()` encontrados.
- **Phase 5 — Formatação:** Todos os módulos envolvidos em `<p>` tags, `**bold**` markdown convertido para `<strong>`, termos-chave bolded (nomes, datas, conceitos).
- **Phase 6 — Reconstrução da Arquitetura (m2 s7):** Secção reescrita integralmente (4803 chars) com narrativa coesa integrando todos os 19 slides (66-73, 86-87, 93, 97-98, 101-107): blocos da arquitetura, UNIVAC, Conferências Macy/Cibernética, gargalo/BIT/paridade, autómato celular, Singularidade, honras e legado.
- **Verificação final:** node -c PASS, 559/559 arrays e refs, 0 empty (), 0 markdown **, 0 "imagem" labels, 559 imagens em disco correspondem a 559 em data.js. Total: 438,798 bytes.
- **Separação em ficheiros individuais:** `data.js` foi dividido em 6 ficheiros (`data_m1.js` a `data_m6.js`), cada um com um módulo (~50-90KB). O `index.html` declara `var appData = [];` e carrega os 6 ficheiros sequencialmente. O `data.js` original foi renomeado para `data.js.bak`.
- **Stacked refs resolvidos:** As referências de imagem que estavam empilhadas em parênteses sem contexto narrativo foram distribuídas em parágrafos narrativos com frases contextuais (grupos de 2-3 slides por parágrafo). Zero parágrafos com 4+ spans empilhados.

### 2026-07-08 (Sessão 7): Auditoria cruzada PDF vs data modules + correções
- **PDFs extraídos** com `pdftotext` (poppler) — 6 ficheiros txt para comparação precisa.
- **Auditoria completa** de todos os 6 módulos contra os respetivos PDFs usando subagentes paralelos.
- **Correções aplicadas (total ~30 edições):**
  - **M1:** Slide 1 caption corrigido (não era sobre 5 etapas); explicação das 5→6 máquinas simples corrigida (Parafuso/Cabrestante foram removidos, Roda/Eixo adicionado).
  - **M2:** "na Suíça" removido (PDF não menciona local do diploma); encontro com Turing movido de Princeton 1930 para Cambridge 1935; secção inteira de Monte Carlo removida (não existe no PDF); slides 31-33 recaptionados para Teoria da Informação.
  - **M3:** "catorze tipos de códigos" corrigido para lista exata do PDF; 8 conteúdos removidos por não estarem no PDF (Intel 4004, Faggin/Zilog, Apple II/Wozniak, QDOS, Xerox PARC GUI, UNIX criadores, detalhes Kilby/Noyce, ENIAC decimal/cabos).
  - **M4:** Licklider anos 1969→1962 e Baran 1969→1962 (side-effect do find-and-replace anterior); ARPA 1958→1957; Davies/Kleinrock removidos; secção Browser Wars reescrita para Publicidade (conteúdo do PDF); quiz Ted Nelson removido.
  - **M5:** McLuhan/"Aldeia Global" removido (não está no PDF); CD-ROM creditado apenas à Philips (não Sony/Philips); 4 marcos cronológicos adicionados (1976 MIT video, 1991 MPEG-1, 1992 JPEG, 1998 MP3).
  - **M6:** Galileu descrito como "telecomunicações" (alinhado com PDF); adicionados Japão 1979 1º serviço móvel, NMT antes GSM, ELLALINK capacidade/custo, custo Galileu.
- **Verificação final:** node -c PASS em todos os 6 ficheiros.

---

## Regra de Manutenção do Projeto
> **Sempre que adicionares, removeres ou editares qualquer funcionalidade do código, deves abrir este ficheiro (`MEMORY.md`) e atualizar a descrição e funcionamento da mesma nas secções correspondentes.** Isto garante que as futuras sessões de IA tenham sempre o contexto exato e em tempo real sobre como cada mecanismo funciona sob o capô.

---

### 2026-07-08 (Sessão 8): Reorganização da estrutura de pastas
- **Reorganização completa:** Estrutura antiga (tudo no raiz) → nova estrutura segregada:
  - `src/` — código fonte (HTML, CSS, JS, data)
  - `assets/` — ficheiros estáticos (images, pdfs)
  - `docs/` — documentação (MEMORY.md, README.md, relatórios)
  - `.opencode/` — config opencode (skills)
- **Ficheiros eliminados (junk):** `data.js.bak`, `data_m3.json`, `data_m5.js.bak`, `m5_extracted.json`, `all_secs.txt`, `sec0–sec4.json`, `fix_decl.js`, `parse_and_split.js`, `process_m5.js`, `refactor_m5.js` e a pasta `txt/` (extrações PDF brutas já não necessárias).
- **Paths atualizados:**
  - `index.html` — CSS/JS/data agora em subpastas (`css/`, `js/`, `data/`)
  - `data_m*.js` — imagens agora referenciam `../assets/images/...` em vez de `images/...`
- **docs/README.md criado** com instruções de abertura e mapa de pastas.
- **MEMORY.md atualizado** com nova estrutura (este ficheiro) e novos paths.
- **Verificação:** `node -c` em todos os `data_m*.js` passa; `grep "images/" src/data/*.js` devolve 0 matches (todas as paths atualizadas).

---

### 2026-07-18 (Sessão 9): Correção de bugs + overhaul responsivo completo
*(Nota: algures entre a sessão 8 e esta, o projeto cresceu para 17 módulos e os assets foram movidos para `src/assets/images/` — o histórico dessa migração não foi registado.)*

**Bugs corrigidos (JS):**
1. **`theme-transition` nunca era removida** — após o 1º toggle de tema, `transition: all !important` ficava em todos os elementos para sempre. Agora é removida via `setTimeout` (350ms).
2. **Estatística "Precisão à 1ª" inflacionada** — `recordQuizAnswer` contava acertos após retries como "à 1ª tentativa". Agora só conta quando `attemptsThisQuestion === 0` (quiz e boss).
3. **Reset global apagava TUDO** — `localStorage.clear()` → remoção cirúrgica só de chaves `hct_*`, `passed_v4_*`, `studyTimer_*`.
4. **`switchView` podia congelar** — dependia só de `animationend`; adicionado fallback `setTimeout(250ms)` com guarda `done`.
5. **Leak de listeners** — `setupPopover()` registava um novo listener de clique no document a cada render; agora faz bind uma única vez (flag `_popoverDocBound`).
6. **Loop de erro na imagem** — `activeImage.src = ""` disparava `onerror` em ciclo; agora há guarda `dataset.failed`, `removeAttribute('src')`, e secções sem imagens escondem a coluna (`.image-column.no-images { display: none }`).
7. **Snippets de pesquisa cortavam HTML** — `searchModules` agora faz `stripHtml()` antes de cortar o snippet; resultados renderizados com `textContent` (não `innerHTML`).
8. **Boss nunca era guardado** — `finishBossFight()` agora grava `passed_v4_<mod>_boss`; badge 🏆 aparece no cartão do módulo e na dashboard. `startBossFight` tem guarda para módulos sem `bossFight`.
9. **Flashcards perdiam quebras de linha** — `white-space: pre-line` em `.flashcard-front/.flashcard-back`.
10. **Timer impreciso** — `setInterval` contava ticks (throttled em background); agora é timestamp-based (`Date.now()` delta) + flush em `beforeunload`.
11. **Dead code removido** — `parseMarkdown` (no-op), `labelKey`, `contentIdx`.
12. **`alert()` substituído** por toast não-bloqueante (`showToast` + `.app-toast`).
13. **HTML head** — favicon SVG inline, `theme-color`, `preconnect` fonts, `viewport-fit=cover`.

**Overhaul responsivo (mobile estava "literal trash"):**
- **Header medido por JS** — `setupHeaderHeightVar()` (ResizeObserver + resize + fonts.ready) escreve a altura real na var CSS `--header-h`; as 4 views fazem `padding-top: var(--header-h)` em mobile (flashcards e boss view não tinham padding nenhum → ficavam debaixo do header fixo).
- **Progress bar** usa `top: var(--header-h)` (estava `top: 0; z-index: 101` → renderizava POR CIMA do header).
- **Sidebar mobile reescrita** — antes: `width: 100%` com conteúdo `opacity: 0` (bloco fantasma invisível a ocupar espaço) e `.open` forçava `280px + margin` (overflow horizontal). Agora: fechada = `display: none`; aberta = drawer full-screen fixo com backdrop (clique no backdrop fecha; `body.drawer-open` trava o scroll).
- **Modais de quiz/boss** — overlay com `overflow-y: auto` + padding (conteúdo alto já não fica inalcançável); botões ≥48px.
- **Flashcards** — removido o breakpoint conflitante de 600px em components.css; regra única em style.css (`height: 55dvh`).
- **Dashboard mobile** — `.dt-row` virou grid card de 3 linhas (aula/título/badge → progresso → tempo/precisão).
- **Global** — unidades `dvh`, `env(safe-area-inset-bottom)` nos footers/toast, `@media (hover: none)` mata hover states pegajosos em touch, search modal `100%`+`100dvh` (era `100vw/100vh`), breakpoint tablet (769–1100px), `.glass-btn` mobile com `min-height: 36px`.

**Limpeza:**
- `src/data_backup/` → `backup/data_backup/`; `src/data/build_m10.js` → `tools/build_m10.js` (fora do bundle publicado pelo Netlify).
- 4 JPGs órfãos (`m9/m11/m13/m15_test.jpg`) existem em `src/assets/images/` sem referência — deixados propositadamente (utilizador confirmou que os dados estão corretos).
- `AGENTS.md` atualizado para o estado real (17 módulos, 1562 imagens, convenções atuais).
- Otimização de imagens (WebP) **adiada por decisão do utilizador** — os 641MB de PNGs continuam o maior gargalo de performance mobile.
- **Verificação:** `node --check` OK em todos os JS (3 app + 17 data).
