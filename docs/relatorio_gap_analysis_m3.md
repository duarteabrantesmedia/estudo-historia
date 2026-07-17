# Gap Analysis — Módulo m3 "A Microinformática"

## Sumário Executivo

- **PDF**: 90 slides (txt/11-Microinformática.txt)
- **data_m3.js**: 6 secções narrativas + bossFight (17 perguntas)
- **29 marcadores "Consulte os slides"** (narrativa removida durante auditoria de precisão)
- **Slides com conteúdo não vertido para prosa narrativa**: ~45 slides (de 90) têm informação substantiva sem parágrafo correspondente

---

## Secção 1: "Das Máquinas Mecânicas de Calcular ao Transístor"

### Marcadores placeholder (5)

| # | Bloco exato | Linhas data_m3.js |
|---|-------------|-------------------|
| 1 | `<p>Consulte os slides 10 a 12 (<span class="img-ref" data-img="images/m3_slide10.png" data-caption="A evolução da computação mecânica">slide 10</span>, <span class="img-ref" data-img="images/m3_slide11.png" data-caption="A evolução da computação mecânica">slide 11</span>, <span class="img-ref" data-img="images/m3_slide12.png" data-caption="A evolução da computação mecânica">slide 12</span>) para documentação visual complementar sobre "A evolução da computação mecânica".</p>` | ~linha 8 (2.º parágrafo) |
| 2 | `<p>Consulte os slide 15 (<span class="img-ref" data-img="images/m3_slide15.png" data-caption="A evolução da computação mecânica">slide 15</span>) para documentação visual complementar sobre "A evolução da computação mecânica".</p>` | ~linha 8 |
| 3 | `<p>Consulte o slide 22 (<span class="img-ref" data-img="images/m3_slide22.png" data-caption="Slide 22">slide 22</span>) para documentação visual complementar sobre este tópico.</p>` | ~linha 8 |
| 4 | `<p>Consulte o slide 23 (<span class="img-ref" data-img="images/m3_slide23.png" data-caption="Slide 23">slide 23</span>) para documentação visual complementar sobre este tópico.</p>` | ~linha 8 |
| 5 | `<p>Consulte o slide 42 (<span class="img-ref" data-img="images/m3_slide42.png" data-caption="Slide 42">slide 42</span>) para documentação visual complementar sobre este tópico.</p>` | ~linha 8 |

### Propostas de substituição

#### Substituição 1 (slides 10-12: Outras Descobertas + Período 1500-fim XIX + Importantes Descobertas)

```html
<p>Neste período inicial, o conhecimento permanecia confinado a círculos restritos, mas várias descobertas fundamentais marcaram o caminho: a invenção da <strong>escrita</strong> e do <strong>alfabeto</strong>, a <strong>lógica de Aristóteles</strong>, os primeiros <strong>relógios</strong> e os <strong>ábacos</strong> <span class="img-ref" data-img="images/m3_slide10.png" data-caption="Outras Descobertas Importantes">slide 10</span>. O período que vai de cerca de 1500 até ao fim do século XIX assistiu primeiro a um desenvolvimento lento da imprensa <span class="img-ref" data-img="images/m3_slide11.png" data-caption="Período de 1500 ao fim do século XIX">slide 11</span>, mas acelerou no século XVII com <strong>Blaise Pascal</strong> (1623–1662) e <strong>Gottfried Leibniz</strong> (1646–1716). Graças às suas máquinas de calcular, definiram-se os princípios do <strong>cálculo mecânico</strong>, que conheceu o seu apogeu no século XIX. Foi também neste século que surgiram duas descobertas cruciais: os <strong>logaritmos</strong>, criados por John Napier (1550–1617), e o <strong>cálculo binário</strong>, formalizado por Leibniz <span class="img-ref" data-img="images/m3_slide12.png" data-caption="Pascal, Leibniz e as Descobertas do Século XVII">slide 12</span>.</p>
```

#### Substituição 2 (slide 15: Século XVIII — Novas Ideias: Jacquard, Niépce, Daguerre)

```html
<p>O século XVIII trouxe novas ideias para o tratamento da informação. <strong>Joseph-Marie Jacquard</strong> (1752–1834) inventou o tear mecânico controlado por <strong>cartões perfurados</strong>, um princípio que mais tarde inspiraria a computação. Paralelamente, <strong>Joseph Niépce</strong> (1765–1833) e <strong>Jacques Daguerre</strong> (1787–1851) desenvolveram a <strong>heliografia</strong> — o primeiro processo fotográfico conhecido — e a <strong>daguerreotipia</strong>, criando o primeiro aparelho fotográfico e abrindo caminho para o registo visual da informação <span class="img-ref" data-img="images/m3_slide15.png" data-caption="Jacquard, Niépce e Daguerre: Novas Ideias no Século XVIII">slide 15</span>.</p>
```

#### Substituição 3 (slide 22: Início da Mecanografia — Hollerith e Hertz)

```html
<p>No período de 1890 a 1946, <strong>Hermann Hollerith</strong> desenvolveu a <strong>mecanografia</strong>, construindo em 1890 uma máquina de cartões perfurados para o recenseamento da população dos EUA, mecanizando pela primeira vez o processamento de dados em larga escala <span class="img-ref" data-img="images/m3_slide22.png" data-caption="Hollerith e a Mecanografia">slide 22</span>. Um fenómeno-chave para o desenvolvimento da informática foi a descoberta do <strong>efeito fotoelétrico</strong> por <strong>Heinrich Hertz</strong> em 1887, que mais tarde permitiria os ecrãs de visualização.</p>
```

#### Substituição 4 (slide 23: A Válvula e o Nascimento da Eletrónica)

```html
<p>Em 1903, o inglês <strong>John Fleming</strong> (1894–1945) inventou o <strong>díodo</strong>, uma válvula provida de dois elétrodos que funcionava como retificadora, convertendo corrente alterna em contínua <span class="img-ref" data-img="images/m3_slide23.png" data-caption="A Válvula Díodo e o Nascimento da Eletrónica">slide 23</span>. Em 1907, <strong>Lee De Forest</strong> desenvolveu o <strong>tríodo</strong> (Audion), introduzindo um terceiro elétrodo (a grelha) que permitiu o desenvolvimento da telefonia, do processamento da comunicação e do armazenamento de dados. Com as válvulas nasceu a <strong>eletrónica</strong>, alterando para sempre a forma de tratar a informação.</p>
```

#### Substituição 5 (slide 42: A Informática e o Transístor)

```html
<p>A razão fundamental para o avanço dos computadores e da informática foi a descoberta do <strong>transístor</strong> nos Bell Labs em 1947 <span class="img-ref" data-img="images/m3_slide42.png" data-caption="O Transístor e o Avanço da Informática">slide 42</span>. Os transístores realizavam todas as funções das válvulas eletrónicas, mas com vantagens decisivas: menor consumo energético, melhor fiabilidade, dimensões reduzidas e custos de produção mais baixos. Com o transístor começou uma nova época — a da <strong>miniaturização</strong>.</p>
```

---

## Secção 2: "Alan Turing e a Máquina de Turing"

### Marcadores placeholder (6)

| # | Bloco exato | Linhas |
|---|-------------|--------|
| 6 | `<p>Consulte os slides 17 a 19 (<span ...>) para documentação visual complementar.</p>` | ~linha 96 |
| 7 | `<p>Consulte os slides 21 a 24 (<span ...>) para documentação visual complementar.</p>` | ~linha 96 |
| 8 | `<p>Consulte os slides 25 a 27 (<span ...>) para documentação visual complementar sobre "Alan Turing e a computação teórica".</p>` | ~linha 96 |
| 9 | `<p>Consulte os slides 28 a 30 (<span ...>) para documentação visual complementar sobre "Alan Turing e a computação teórica".</p>` | ~linha 96 |
| 10 | `<p>Consulte o slide 46 (<span ...>) para documentação visual complementar sobre este tópico.</p>` | ~linha 96 |
| 11 | `<p>Consulte o slide 47 (<span ...>) para documentação visual complementar sobre este tópico.</p>` | ~linha 96 |

### Propostas de substituição

#### Substituição 6 (slides 17-19: Ada Lovelace + Boole + Baudot)
*Nota: O conteúdo de Ada/Babbage já está coberto na Secção 1. Estes slides servem de reforço visual.*

```html
<p>Recordamos as figuras de <strong>Ada Lovelace</strong> (1815–1852), que criou os primeiros programas informáticos e cunhou o conceito de <em>algoritmo</em> em homenagem a Al-Khwarizmi <span class="img-ref" data-img="images/m3_slide17.png" data-caption="Ada Lovelace e os Primeiros Programas">slide 17</span>, e de <strong>George Boole</strong> (1815–1864), que introduziu o cálculo algébrico na lógica com as três proposições fundamentais: <em>e</em>, <em>ou</em>, <em>não</em>, operando em sistemas de dois estados (zero-um, verdadeiro-falso) <span class="img-ref" data-img="images/m3_slide19.png" data-caption="Boole e a Lógica Algébrica">slide 19</span>.</p>
```

#### Substituição 7 (slides 21-24: Período 1890-1946 + Mecanografia + Válvulas)

```html
<p>O período de 1890 a 1946 teve como marco <strong>Hermann Hollerith</strong> e a mecanografia, mas foi também a era do surgimento da <strong>eletrónica</strong> com a invenção do díodo por John Fleming (1903) e do tríodo por Lee De Forest (1907) <span class="img-ref" data-img="images/m3_slide23.png" data-caption="A Válvula e a Eletrónica">slide 23</span>. Estas válvulas permitiram o processamento e armazenamento de dados, dando origem a uma nova forma de tratar a informação <span class="img-ref" data-img="images/m3_slide21.png" data-caption="Período 1890-1946">slide 21</span>.</p>
```

#### Substituição 8 (slides 25-27: Válvulas + Whitehead/Russell + Stibitz)

```html
<p>Os matemáticos ingleses <strong>Alfred Whitehead</strong> (1861–1947) e <strong>Bertrand Russell</strong> (1872–1970) deram uma fundamentação lógica à matemática, definindo a <strong>lógica simbólica</strong> que viria a constituir o suporte indispensável da informática e da Inteligência Artificial <span class="img-ref" data-img="images/m3_slide26.png" data-caption="Whitehead e Russell: A Lógica Simbólica">slide 26</span>. Outro passo decisivo foi dado por <strong>George Stibitz</strong> (1904–1995), que desenvolveu um calculador digital que efetuava a adição de 2 bits — o <em>Model-K</em> —, pondo em prática o código binário <span class="img-ref" data-img="images/m3_slide27.png" data-caption="O Calculador Digital de Stibitz">slide 27</span>.</p>
```

#### Substituição 9 (slides 28-30: Stibitz + Turing)

```html
<p>A teoria do matemático <strong>Alan Turing</strong> foi fundamental para o avanço da informática. Na sua obra "On Computable Numbers" (1936), Turing abordou a lógica simbólica e a mecanicidade dos algoritmos <span class="img-ref" data-img="images/m3_slide29.png" data-caption="Turing e a sua Teoria">slide 29</span>. Durante a Segunda Guerra Mundial, Turing liderou a equipa de Bletchley Park que decifrou a máquina <em>Enigma</em>, definindo praticamente todos os conceitos da informática moderna <span class="img-ref" data-img="images/m3_slide30.png" data-caption="Alan Turing">slide 30</span>.</p>
```

#### Substituição 10 (slide 46: Códigos e Compiladores)

```html
<p>Paralelamente ao hardware, o software dava os primeiros passos. Para o EDSAC foi criado um código em 1951, e <strong>John Mauchly</strong> desenvolveu o <em>short code</em>, permitindo à máquina reconhecer códigos matemáticos <span class="img-ref" data-img="images/m3_slide46.png" data-caption="Códigos e Compiladores">slide 46</span>. A grande inovação veio com <strong>Grace Hopper</strong>, que criou o compilador <em>A-0</em>, estabelecendo pela primeira vez uma interface entre a linguagem do informático e a linguagem binária da máquina. Um compilador é um programa que traduz outro programa de uma linguagem para outra — geralmente de linguagem de alto nível para linguagem de máquina.</p>
```

#### Substituição 11 (slide 47: Novas Memórias e o Whirlwind)

```html
<p>Nos anos 50 surgiram as <strong>memórias de toros magnéticos</strong> (toros de ferrite), inventadas por <strong>Jay Forrester</strong> <span class="img-ref" data-img="images/m3_slide47.png" data-caption="Memórias de Toros Magnéticos">slide 47</span>. Em 1951, Forrester construiu o <em>Whirlwind</em>, o primeiro computador a trabalhar em tempo real, permitindo um grande avanço nas memórias e no teletratamento.</p>
```

---

## Secção 3: "A Miniaturização e o Microprocessador"

### Marcadores placeholder (4)

| # | Bloco exato | Linhas |
|---|-------------|--------|
| 12 | `<p>Consulte os slides 31 a 33 (...) para documentação visual complementar sobre "A era do microprocessador".</p>` | ~linha 169 |
| 13 | `<p>Consulte os slides 36 a 38 (...) para documentação visual complementar sobre "A era do microprocessador".</p>` | ~linha 169 |
| 14 | `<p>Consulte os slides 39 a 44 (...) para documentação visual complementar sobre "A era do microprocessador".</p>` | ~linha 169 |
| 15 | `<p>Consulte os slide 45 (...) para documentação visual complementar sobre "A era do microprocessador".</p>` | ~linha 169 |

### Propostas de substituição

*Nota crítica: Os slides 31-33 são sobre Shannon e a sua tese (conteúdo já coberto na Secção 1). A etiqueta "era do microprocessador" está incorreta — estes slides pertencem ao período pré-microprocessador.*

#### Substituição 12 (slides 31-33: Shannon e a Teoria da Informação — reposicionar)

```html
<p><strong>Claude Shannon</strong> deu uma contribuição indispensável ao desenvolvimento da informática com a sua tese universitária sobre a comunicação, formulando a <strong>Teoria da Informação</strong> <span class="img-ref" data-img="images/m3_slide31.png" data-caption="Shannon e a Informática">slide 31</span>. Na sua tese de 1937 no MIT, Shannon propôs a aplicação da Álgebra Booleana e da aritmética binária utilizando circuitos elétricos, sustentando que os valores verdadeiro e falso correspondiam aos estados "aberto" e "fechado" dos circuitos <span class="img-ref" data-img="images/m3_slide32.png" data-caption="A Tese de Shannon">slide 32</span>. Esta abordagem fundou o projeto dos circuitos digitais <span class="img-ref" data-img="images/m3_slide33.png" data-caption="Claude Shannon, Pai da Teoria da Informação">slide 33</span>.</p>
```

#### Substituição 13 (slides 36-38: Atanasoff + Aiken + Período 1946-1956)

```html
<p><strong>John Atanasoff</strong> (1903–1995) e <strong>Clifford Berry</strong> trabalharam no projeto de um computador eletrónico, o <em>ABC</em> (Atanasoff-Berry Computer), que usava centenas de válvulas e memória através de dois tambores magnéticos <span class="img-ref" data-img="images/m3_slide36.png" data-caption="John Atanasoff">slide 36</span>. <strong>Howard Aiken</strong> (1900–1973), com o apoio da IBM e da Marinha dos EUA, construiu o <em>Mark-1</em> em 1943, um computador decimal e eletromecânico <span class="img-ref" data-img="images/m3_slide37.png" data-caption="Howard Aiken e o Mark-1">slide 37</span>. Este período (1946–1956) assistiu ao desenvolvimento e aos limites do eletromagnetismo e ao início da aplicação prática do binário <span class="img-ref" data-img="images/m3_slide38.png" data-caption="Período 1946-1956">slide 38</span>.</p>
```

#### Substituição 14 (slides 39-44: ENIAC + Von Neumann + Transístor + Transístor de Papel + Prémio Nobel)

```html
<p>A história moderna da informática começa em 1946 com o <strong>ENIAC</strong>, encomendado pelo Exército dos EUA à Universidade da Pensilvânia <span class="img-ref" data-img="images/m3_slide39.png" data-caption="História Moderna da Informática">slide 39</span>. A Guerra Fria exponenciou o desenvolvimento da informática, e com o ENIAC o computador impôs-se graças ao paradigma criado por <strong>John von Neumann</strong>: a <strong>Arquitetura de von Neumann</strong>, que consistia no armazenamento das instruções na memória <span class="img-ref" data-img="images/m3_slide40.png" data-caption="Os EUA e a Informática">slide 40</span>, formalizada no "First Draft of a Report on the EDVAC" <span class="img-ref" data-img="images/m3_slide41.png" data-caption="Paradigma Von Neumann">slide 41</span>. A descoberta do <strong>transístor</strong> na Bell Labs em 1947 revolucionou a computação <span class="img-ref" data-img="images/m3_slide42.png" data-caption="A Informática e o Transístor">slide 42</span>. Já no século XXI, <strong>Elvira Fortunato</strong>, na Universidade Nova de Lisboa, criou o <strong>transístor de papel</strong>, permitindo sistemas eletrónicos descartáveis de baixo custo, como ecrãs de papel transparente e etiquetas inteligentes <span class="img-ref" data-img="images/m3_slide43.png" data-caption="O Transístor de Papel">slide 43</span>. Em 1956, <strong>Bardeen, Shockley e Brattain</strong> receberam o Prémio Nobel da Física pela invenção do transístor <span class="img-ref" data-img="images/m3_slide44.png" data-caption="Prémio Nobel da Física 1956">slide 44</span>.</p>
```

#### Substituição 15 (slide 45: Transístor vs Válvula + Silício + Gordon Teal)

```html
<p>Inicialmente, o transístor custava mais do que a válvula, mas a descoberta do <strong>silício</strong> como semicondutor alterou a situação <span class="img-ref" data-img="images/m3_slide45.png" data-caption="Transístor versus Válvula">slide 45</span>. Em 1954, <strong>Gordon Teal</strong> substituiu o germânio pelo silício nos transístores. O transístor tornou-se a base dos microprocessadores e constitui uma das mais importantes descobertas da ciência da informação. Neste período (1946–1956) surgiram também diversos tipos de memórias e linguagens de programação.</p>
```

---

## Secção 4: "A Revolução do Computador Pessoal (Altair ao Apple II)"

### Marcadores placeholder (4)

| # | Bloco exato | Linhas |
|---|-------------|--------|
| 16 | `<p>Consulte os slides 48 a 50 (...) para documentação visual complementar.</p>` | ~linha 213 |
| 17 | `<p>Consulte os slide 52 (...) para documentação visual complementar.</p>` | ~linha 213 |
| 18 | `<p>Consulte o slide 72 (...) para documentação visual complementar sobre este tópico.</p>` | ~linha 213 |
| 19 | `<p>Consulte o slide 53 (...) para mais detalhes sobre "A evolução do armazenamento digital".</p>` | ~linha 213 |

### Propostas de substituição

#### Substituição 16 (slides 48-50: Cartão Perfurado → Transístor + SAGE/SABRE + Período 1956-1968)

```html
<p>A evolução dos suportes de informação ilustra o salto tecnológico: do <strong>cartão perfurado</strong> aos <strong>relés</strong>, passando pelos <strong>tubos de Williams</strong> e finalmente aos <strong>transístores</strong> <span class="img-ref" data-img="images/m3_slide48.png" data-caption="Avanços da Informática: Cartão Perfurado, Relés, Tubos de Williams, Transístores">slide 48</span>. Neste período surgiu a primeira rede de teletratamento, a <strong>SAGE</strong> (Semi-Automatic Ground Environment), composta por vários centros interligados por computadores em tempo real <span class="img-ref" data-img="images/m3_slide49.png" data-caption="A Primeira Rede de Teletratamento: SAGE">slide 49</span>. A SAGE permitiu o surgimento do projeto civil <strong>SABRE</strong> (Semi-Automated Business Related Environment), construído pela IBM para ligar 1200 centros da American Airlines. Inicia-se o período de 1956 a 1968, marcado pela integração do transístor em placas únicas e pelo surgimento do <strong>circuito integrado</strong> <span class="img-ref" data-img="images/m3_slide50.png" data-caption="Período 1956-1968">slide 50</span>.</p>
```

#### Substituição 17 (slide 52: Linguagens de Programação — ALGOL, BASIC, Chip de Noyce)

```html
<p>Em 1960 surgiu a <strong>ALGOL</strong> (ALGOrithmic Language), um projeto europeu e norte-americano que visava criar uma linguagem padrão para ambos os lados do Atlântico <span class="img-ref" data-img="images/m3_slide52.png" data-caption="Linguagens de Programação: ALGOL e BASIC">slide 52</span>. A linguagem de maior impacto e que constituiu uma verdadeira revolução na programação foi a <strong>BASIC</strong> (Beginner's All-purpose Symbolic Instruction Code). Paralelamente, após a criação do chip por Jack Kilby, <strong>Bob Noyce</strong> criou o seu próprio chip, representando um avanço decisivo para o surgimento do microprocessador.</p>
```

#### Substituição 18 (slide 72: Primeiros Clubes e o IMSAI-8080)

```html
<p>O ano de 1975 marcou o aparecimento dos primeiros <strong>clubes de informática</strong>, dos primeiros fabricantes de acessórios e de diversos microcomputadores como o <strong>IMSAI-8080</strong>, o <strong>Sphere</strong> e o <strong>Altair 8800</strong> (considerado o melhor de todos) <span class="img-ref" data-img="images/m3_slide72.png" data-caption="Primeiros Clubes e o IMSAI-8080">slide 72</span>. O IMSAI-8080 era um clone do Altair-8800 criado pela IMS Associates. Em 1976, havia já nos EUA 100 empresas de fabrico de computadores e 132 clubes de entusiastas.</p>
```

#### Substituição 19 (slide 53: ARPANET e Satélites)

```html
<p>Neste período surgiu a <strong>ARPA</strong> (Advanced Research Projects Agency), que criou a <strong>ARPANET</strong>, a antecessora da Internet <span class="img-ref" data-img="images/m3_slide53.png" data-caption="ARPANET e Satélites">slide 53</span>. A ARPANET teve um grande impulso com o diálogo entre computadores através da <strong>comutação por pacotes</strong>. Simultaneamente, surgiram os <strong>satélites</strong>, exponenciando as comunicações intercontinentais.</p>
```

---

## Secção 5: "A Batalha dos Sistemas Operativos (MS-DOS vs. Macintosh)"

### Marcadores placeholder (4)

| # | Bloco exato | Linhas |
|---|-------------|--------|
| 20 | `<p>Consulte os slides 61 a 63 (...) para documentação visual complementar.</p>` | ~linha 270 |
| 21 | `<p>Consulte os slide 64 (...) para documentação visual complementar.</p>` | ~linha 270 |
| 22 | `<p>Consulte o slide 57 (...) para documentação visual complementar sobre este tópico.</p>` | ~linha 270 |
| 23 | `<p>Consulte o slide 65 (...) para mais detalhes sobre "A batalha dos sistemas operativos".</p>` | ~linha 270 |

### Propostas de substituição

#### Substituição 20 (slides 61-63: Surgimento do Windows + Multimédia + Novos Microprocessadores)

```html
<p>Nos anos 70, proliferaram inúmeras linguagens de programação (no Pentágono havia cerca de mil), levando a um concurso para uma linguagem comum <span class="img-ref" data-img="images/m3_slide61.png" data-caption="Surgimento do Windows">slide 61</span>. A partir de 1983, a <strong>ADA</strong> tornou-se a linguagem oficial dos militares dos EUA. Em 1984, a <strong>Philips</strong> e a <strong>Sony</strong> lançaram o <strong>CD-ROM</strong>, com enormes capacidades de armazenamento. Nos anos 80 surgiu o <strong>Windows</strong>, com funcionalidades idênticas às do Macintosh no plano da convivialidade, impondo-se no mercado. Ao longo dos anos 80, os computadores pessoais cresceram e desenvolveram-se com placas de som e ecrãs a cores, mas foi em 1990 com o <strong>Windows 3.0</strong> que a multimédia arrancou realmente <span class="img-ref" data-img="images/m3_slide62.png" data-caption="A Multimédia">slide 62</span>. A partir dos anos 90, a tecnologia dos processadores evoluiu rapidamente, com a Intel a produzir o 8086, 80386 e 80486, e a Motorola a série 68000 para os Macintosh <span class="img-ref" data-img="images/m3_slide63.png" data-caption="Novos Microprocessadores">slide 63</span>.</p>
```

#### Substituição 21 (slides 64-70: Surgimento, Expansão, Linguagens, Crescimento, Primeiros Micros, Altair)

```html
<p>O início da <strong>microinformática</strong> deu-se nos anos 70 do século XX, com os primeiros microprocessadores de 8 bits: Intel 8008, Intel 8080, Motorola 6800 e Zilog Z80 <span class="img-ref" data-img="images/m3_slide64.png" data-caption="Surgimento da Microinformática">slide 64</span>. Com base no chip Intel 8008, a empresa <strong>SCELBI</strong> criou em 1973 o primeiro micro fabricado nos EUA, o <em>Scelbi-8H</em> <span class="img-ref" data-img="images/m3_slide65.png" data-caption="Surgimento da Microinformática">slide 65</span>. Devido ao extraordinário desenvolvimento de semicondutores e circuitos integrados, surgiu a Microinformática. <strong>1976</strong> foi o ano da sua expansão <span class="img-ref" data-img="images/m3_slide66.png" data-caption="Expansão da Informática">slide 66</span>. Surgiram linguagens de alto nível como Fortran, Algol, Cobol, Lisp, Pascal, Basic e Smalltalk <span class="img-ref" data-img="images/m3_slide67.png" data-caption="Linguagens de Alto Nível">slide 67</span>. Autodidatas e engenheiros, após o aparecimento dos microprocessadores, criaram projetos e novas máquinas, financiados por clientes interessados — foi assim que nasceu a microinformática, como atividade marginal à sombra da grande indústria <span class="img-ref" data-img="images/m3_slide68.png" data-caption="Crescimento da Informática">slide 68</span>. Em 1975 apareceu o <strong>Altair-8800</strong>. Os primeiros micros eram vendidos em kits, com uma placa, menos de 1 Kbyte de memória e um teclado, comunicando-se através de chaves no painel ou gravadores de cassetes <span class="img-ref" data-img="images/m3_slide69.png" data-caption="Os Primeiros Micros">slide 69</span>. A MITS lançou o Altair-8800 por 397 dólares, sem monitor, teclado ou software — apenas 16 interruptores, lâmpadas e 2 Kb de memória. Apesar das limitações, foi capa da <em>Popular Electronics</em> e despertou a atenção de Gates e Allen <span class="img-ref" data-img="images/m3_slide70.png" data-caption="Altair 8800">slide 70</span>.</p>
```

#### Substituição 22 (slide 57: Novos Avanços — Z80, Apple, Floppy Disk, Rato)

```html
<p>Surgiu o <strong>Z80</strong> de 8 bits fabricado pela Zilog <span class="img-ref" data-img="images/m3_slide57.png" data-caption="Novos Avanços">slide 57</span>. A <strong>Apple</strong> desempenhou um papel fundamental no desenvolvimento da informática e microinformática com a criação em 1984 do primeiro micro com interface gráfico amigável a preço acessível, o <strong>Macintosh</strong>. Surge o <strong>Floppy Disc</strong> (disco mole/disquete), barato, que viria a constituir o suporte dos micros. <strong>Douglas Engelbart</strong> (Stanford Research Institute) inventou em 1968 o <strong>rato</strong>, mais tarde desenvolvido pela Apple.</p>
```

#### Substituição 23 (slide 75: Próxima Revolução — Internet + Computação Ótica)

```html
<p>A próxima revolução virá com a <strong>Internet</strong>, provocando um entrelaçamento maior de tecnologias como a TV, o telemóvel e as redes de computadores <span class="img-ref" data-img="images/m3_slide75.png" data-caption="Próxima Revolução Microinformática">slide 75</span>. O desenvolvimento da <strong>computação ótica</strong> (utilização de circuitos à base de feixes de luz em vez de eletrões) provocará um maior desenvolvimento tecnológico e um maior entrelaçamento entre dispositivos.</p>
```

---

## Secção 6: "A Popularização e o Futuro do PC"

### Marcadores placeholder (6)

| # | Bloco exato | Linhas |
|---|-------------|--------|
| 24 | `<p>Consulte os slides 76 a 78 (...) para documentação visual complementar sobre "A democratização da informática".</p>` | ~linha 339 |
| 25 | `<p>Consulte os slides 79 a 81 (...) para documentação visual complementar sobre "A democratização da informática".</p>` | ~linha 339 |
| 26 | `<p>Consulte os slides 82 a 84 (...) para documentação visual complementar sobre "A democratização da informática".</p>` | ~linha 339 |
| 27 | `<p>Consulte os slides 85 a 87 (...) para documentação visual complementar sobre "A democratização da informática".</p>` | ~linha 339 |
| 28 | `<p>Consulte os slides 88 a 90 (...) para documentação visual complementar sobre "A democratização da informática".</p>` | ~linha 339 |
| 29 | `<p>Consulte o slide 74 (...) para documentação visual complementar sobre este tópico.</p>` | ~linha 339 |

### Propostas de substituição

#### Substituição 24 (slides 76-78: Corrida Espacial + Guerra + Inglaterra vs EUA)

```html
<p>Foi a <strong>corrida espacial</strong> na década de 1960 que favoreceu a criação de circuitos integrados e o desenvolvimento da computação em geral, levando ao desenvolvimento da microinformática <span class="img-ref" data-img="images/m3_slide76.png" data-caption="A Corrida Espacial">slide 76</span>. Vários centros de pesquisa trabalharam para que a microinformática se tornasse realidade: destacam-se a <strong>ARPA</strong>, o <strong>MIT</strong>, o <strong>SRI</strong> (Stanford Research Institute), os <strong>Bell Labs</strong> e o <strong>PARC</strong> (Palo Alto Research Center). A guerra foi um fator-chave para o desenvolvimento da microinformática com três episódios essenciais: a <strong>Segunda Guerra Mundial</strong>, a <strong>Guerra Fria</strong> e a <strong>IDE</strong> (Iniciativa de Defesa Estratégica) <span class="img-ref" data-img="images/m3_slide77.png" data-caption="A Guerra e a Informática">slide 77</span>. Estes três episódios, ocorridos nos últimos 50 anos do século XX, assentaram em quatro grandes invenções: a <strong>válvula</strong>, o <strong>transístor</strong>, o <strong>circuito integrado</strong> e o <strong>microprocessador</strong>. Na primeira fase da história da informática, com o computador eletrónico, foi a <strong>Inglaterra</strong> que mais contribuiu, com Turing como seu génio; na segunda e terceira fases foram os <strong>EUA</strong> o fator determinante <span class="img-ref" data-img="images/m3_slide78.png" data-caption="Inglaterra, EUA e a Informática">slide 78</span>.</p>
```

#### Substituição 25 (slides 79-81: 4 Pilares + Futuro + Lei de Moore + Lei de Kryder)

```html
<p>Na informática pós-1946, os EUA têm uma posição determinante — 95% das invenções foram feitas nesse país <span class="img-ref" data-img="images/m3_slide79.png" data-caption="Os 4 Pilares da Informática">slide 79</span>. A <strong>ARPA</strong> foi o setor-chave na pesquisa e desenvolvimento informático. O desenvolvimento da informática a partir de 1946 assenta em <strong>4 pilares</strong>: em primeiro lugar o <strong>Departamento de Defesa</strong> dos EUA (o maior consumidor mundial de informática); os outros três pilares são as <strong>universidades</strong>, a <strong>ARPA</strong> e o <strong>setor privado</strong>. O modelo atual de chip chegará dentro de alguns anos ao limite de redução de tamanho <span class="img-ref" data-img="images/m3_slide80.png" data-caption="Futuro da Informática">slide 80</span>. Os pesquisadores buscam alternativas como o <strong>computador de DNA</strong> e o <strong>computador quântico</strong>. A <strong>Lei de Moore</strong> previu que a capacidade de um circuito integrado duplicaria a cada 18 meses (ao mesmo tempo que o preço diminuía) <span class="img-ref" data-img="images/m3_slide81.png" data-caption="Lei de Moore e Lei de Kryder">slide 81</span>. Moore previu que a sua lei seria válida até 1975, mas ainda em 2023 se mantinha. A <strong>Lei de Kryder</strong>, criada pelo engenheiro Mark Kryder, é semelhante mas refere-se à capacidade dos discos de armazenamento.</p>
```

#### Substituição 26 (slides 82-84: Gordon Moore/Mark Kryder + Quadro Lei de Moore + Imagens História)

```html
<p><strong>Gordon Moore</strong> (cofundador da Intel) e <strong>Mark Kryder</strong> (antigo CTO da Seagate) são as figuras associadas às duas leis que descrevem a evolução da capacidade dos circuitos integrados e dos discos de armazenamento, respetivamente <span class="img-ref" data-img="images/m3_slide82.png" data-caption="Gordon Moore e Mark Kryder">slide 82</span>. O quadro da Lei de Moore ilustra graficamente a evolução exponencial do número de transístores nos processadores ao longo das décadas <span class="img-ref" data-img="images/m3_slide83.png" data-caption="Quadro da Lei de Moore">slide 83</span>. As imagens finais do século XX documentam visualmente a história da informática <span class="img-ref" data-img="images/m3_slide84.png" data-caption="Imagens da História da Informática">slide 84</span>.</p>
```

#### Substituição 27 (slides 85-87: Fitas Magnéticas + RCA + Equipamento Lisboa)

```html
<p>A informática utilizou diversos tipos de <strong>fitas magnéticas</strong> para guardar e transmitir informação ao longo do século XX <span class="img-ref" data-img="images/m3_slide85.png" data-caption="Fitas Magnéticas">slide 85</span>. Os serviços radiotelegráficos da <strong>RCA</strong> em Nova Iorque nos anos 20 mostram a dimensão das primeiras infraestruturas de comunicação de dados <span class="img-ref" data-img="images/m3_slide86.png" data-caption="Serviços Radiotelegráficos da RCA">slide 86</span>. O equipamento de transmissão no centro de comutação de <strong>Lisboa</strong> nos anos 80 documenta a presença portuguesa na revolução das telecomunicações <span class="img-ref" data-img="images/m3_slide87.png" data-caption="Centro de Comutação de Lisboa">slide 87</span>.</p>
```

#### Substituição 28 (slides 88-90: Linda a Velha + Comutador NEC + FIM)

```html
<p>O centro de comutação internacional de <strong>Linda a Velha</strong>, nos anos 80, foi um dos nós críticos das comunicações portuguesas com o mundo <span class="img-ref" data-img="images/m3_slide88.png" data-caption="Centro de Comutação de Linda a Velha">slide 88</span>. A banda magnética do comutador <strong>NEC</strong> — o primeiro comutador digital internacional da Europa, também dos anos 80 — representa a transição para a comutação digital <span class="img-ref" data-img="images/m3_slide89.png" data-caption="Comutador NEC">slide 89</span>. Esta viagem pela história da microinformática termina com um agradecimento pela atenção <span class="img-ref" data-img="images/m3_slide90.png" data-caption="Fim">slide 90</span>.</p>
```

#### Substituição 29 (slide 74: As Seis Revoluções da Microinformática — detalhe)

```html
<p>Ao longo do caminho da microinformática podemos considerar <strong>seis revoluções</strong> <span class="img-ref" data-img="images/m3_slide74.png" data-caption="As Seis Revoluções da Microinformática">slide 74</span>: a <strong>1.ª</strong> ocorreu por volta de 1960 com a invenção do <strong>chip</strong> por Jack Kilby (1958); a <strong>2.ª</strong> deu-se quando a miniaturização permitiu colocar a UCP num único chip (1972); a <strong>3.ª</strong> aconteceu com o primeiro microcomputador pessoal baseado no chip Intel 8080; a <strong>4.ª</strong> foi a criação da primeira linguagem de programação popular, a <strong>BASIC</strong> (primeira revolução no <em>software</em>); a <strong>5.ª</strong> foi o uso de janelas, rato e menus, que deu origem aos ambientes operacionais modernos (segunda revolução no <em>software</em>); a <strong>6.ª</strong> foi o aparecimento da <strong>Internet</strong>, apoiada em inovações como modems, fibra ótica e satélites.</p>
```

---

## Slides com Conteúdo Não Vertido para Prosa Narrativa

### Gap A — Slides 3 e 4: Subdivisões da Informática
- **Slide 3**: Lista as 5 subdivisões (teórica, sistemas, tecnológica, metodológica, aplicada)
- **Slide 4**: Explica cada subdivisão em detalhe
- **Impacto**: A narrativa atual diz apenas "várias subdivisões", sem qualquer detalhe

**Proposta de quiz 1:**
```json
{
    "q": "Qual das seguintes NÃO é uma das cinco subdivisões da Informática segundo a classificação apresentada?",
    "options": [
        "Informática teórica",
        "Informática de sistemas",
        "Informática quântica",
        "Informática aplicada"
    ],
    "answer": 2,
    "hint": "São cinco subdivisões clássicas, todas ligadas a aspetos fundamentais.",
    "explanation": "As cinco subdivisões são: informática teórica, de sistemas, tecnológica, metodológica e aplicada."
}
```

### Gap B — Slide 15: Niépce, Daguerre e a Fotografia
- Niépce inventou a heliografia (1.º processo fotográfico)
- Daguerre inventou a daguerreotipia e o primeiro aparelho fotográfico
- **Impacto**: Nenhum dos dois é mencionado na narrativa

**Proposta de quiz 2:**
```json
{
    "q": "Que invenção do século XVIII, da autoria de Joseph Niépce e Jacques Daguerre, contribuiu para o registo visual da informação?",
    "options": [
        "O telégrafo ótico",
        "A heliografia e a daguerreotipia (fotografia)",
        "O tear de cartões perfurados",
        "O calculador graduado"
    ],
    "answer": 1,
    "hint": "É o primeiro processo de registo de imagem conhecido.",
    "explanation": "Niépce criou a heliografia e Daguerre a daguerreotipia, precursoras da fotografia moderna."
}
```

### Gap C — Slide 22: Hollerith, Hertz e a Mecanografia
- Hollerith: máquina de cartões perfurados para o censo de 1890 (mecanização)
- Hertz: descoberta do efeito fotoelétrico (1887) — base dos ecrãs
- **Impacto**: Nada no texto atual

**Proposta de quiz 3:**
```json
{
    "q": "Que inventor desenvolveu em 1890 uma máquina de cartões perfurados para o recenseamento da população dos EUA, marcando o início da mecanografia?",
    "options": [
        "Hermann Hollerith",
        "Heinrich Hertz",
        "Joseph-Marie Jacquard",
        "Howard Aiken"
    ],
    "answer": 0,
    "hint": "A sua empresa viria mais tarde a dar origem à IBM.",
    "explanation": "Hollerith criou a máquina de cartões perfurados para o censo de 1890, mecanizando o processamento de dados."
}
```

### Gap D — Slide 23: Fleming, De Forest e a Válvula
- Díodo de Fleming (1903): válvula retificadora
- Tríodo de De Forest (1907): Audion, 3.º elétrodo (grelha)
- Nascimento da eletrónica
- **Impacto**: Nada no texto atual (só placeholder)

**Proposta de quiz 4:**
```json
{
    "q": "Que componente eletrónico, inventado por John Fleming em 1903 e aperfeiçoado por Lee De Forest em 1907, deu origem à era da eletrónica?",
    "options": [
        "O transístor de silício",
        "A válvula de vácuo (díodo e tríodo)",
        "O circuito integrado",
        "O microprocessador"
    ],
    "answer": 1,
    "hint": "Trabalhava como retificadora de corrente.",
    "explanation": "O díodo de Fleming e o tríodo de De Forest foram as primeiras válvulas eletrónicas, permitindo o controlo de sinais elétricos e dando origem à eletrónica."
}
```

### Gap E — Slide 43: Elvira Fortunato e o Transístor de Papel
- Tecnologia criada na Universidade Nova de Lisboa
- Sistemas eletrónicos descartáveis de baixo custo
- Ecrãs de papel transparente, etiquetas e pacotes inteligentes
- **Impacto**: Não mencionado na narrativa

**Proposta de quiz 5:**
```json
{
    "q": "Que investigadora portuguesa criou o transístor de papel, permitindo sistemas eletrónicos descartáveis de baixo custo?",
    "options": [
        "Ada Lovelace",
        "Grace Hopper",
        "Elvira Fortunato",
        "Klàra von Neumann"
    ],
    "answer": 2,
    "hint": "É portuguesa e desenvolveu o seu trabalho na Universidade Nova de Lisboa.",
    "explanation": "Elvira Fortunato criou o transístor de papel, tecnologia que permite ecrãs transparentes, etiquetas e pacotes inteligentes."
}
```

### Gap F — Slides 49 e 53: Redes SAGE, SABRE e ARPANET
- SAGE (militar, tempo real) → SABRE (civil, IBM, American Airlines)
- ARPANET: comutação por pacotes, 4 nós em 1969, >100 em 10 anos
- TELENET: rede comercial
- **Impacto**: Não mencionado

**Proposta de quiz 6:**
```json
{
    "q": "Qual foi a primeira rede de teletratamento, criada em contexto militar, que mais tarde deu origem ao projeto civil SABRE da IBM?",
    "options": [
        "ARPANET",
        "SAGE",
        "TELENET",
        "ETHERNET"
    ],
    "answer": 1,
    "hint": "Era um sistema Semi-Automático de Defesa.",
    "explanation": "A SAGE (Semi-Automatic Ground Environment) foi a primeira rede de teletratamento, composta por centros interligados em tempo real."
}
```

### Gap G — Slides 56 e 58: UNIX e a Influência da ARPANET
- UNIX: Bell Labs, GNU (Stallman), MINIX (Tanenbaum), Linux (Torvalds)
- ARPANET: crescimento de 4 para >100 nós, satélites, dimensão mundial
- **Impacto**: Não mencionado

**Proposta de quiz 7:**
```json
{
    "q": "Qual das seguintes personalidades NÃO está diretamente associada ao desenvolvimento de sistemas baseados em UNIX?",
    "options": [
        "Richard Stallman (GNU)",
        "Andrew Tanenbaum (MINIX)",
        "Linus Torvalds (Linux)",
        "Bill Gates (MS-DOS)"
    ],
    "answer": 3,
    "hint": "Um deles desenvolveu um sistema operativo de linha de comandos para a IBM.",
    "explanation": "MS-DOS foi desenvolvido pela Microsoft para a IBM e não deriva do UNIX, ao contrário do GNU, MINIX e Linux."
}
```

### Gap H — Slides 68-70: Crescimento da Microinformática e Altair 8800
- Autodidatas em garagens, financiados por clientes
- Altair 8800: MITS, kit de 397 USD, Intel 8080, 2KB RAM
- Capa da Popular Electronics, origem da Microsoft
- **Impacto**: Parcialmente coberto mas com omissões (falta o contexto do movimento de entusiastas)

**Proposta de quiz 8:**
```json
{
    "q": "Como eram geralmente vendidos os primeiros microcomputadores como o Altair 8800 em 1975?",
    "options": [
        "Totalmente montados com monitor e teclado incluídos",
        "Em kits para montagem pelo utilizador, com placa, 2KB de memória e interruptores",
        "Apenas por subscrição mensal com software incluído",
        "Pré-instalados com Windows e software de escritório"
    ],
    "answer": 1,
    "hint": "O utilizador tinha de montar e programar a máquina.",
    "explanation": "O Altair 8800 era vendido em kit, sem monitor, teclado ou software, apenas com 16 interruptores e 2KB de memória."
}
```

### Gap I — Slide 72: Primeiros Clubes de Informática
- 1975: aparecimento dos primeiros clubes e fabricantes de acessórios
- IMSAI-8080 (clone do Altair)
- 1976: 100 empresas e 132 clubes nos EUA
- **Impacto**: Não mencionado

**Proposta de quiz 9:**
```json
{
    "q": "Qual era a relação entre o IMSAI-8080 e o Altair 8800?",
    "options": [
        "O IMSAI era o sucessor da IBM para o Altair",
        "O IMSAI era um clone do Altair 8800 criado pela IMS Associates",
        "O IMSAI era o nome europeu do Altair",
        "O IMSAI era o sistema operativo do Altair"
    ],
    "answer": 1,
    "hint": "Era fabricado por uma empresa diferente mas muito semelhante.",
    "explanation": "O IMSAI-8080 era um clone do Altair-8800, criado pela IMS Associates, e foi um dos primeiros micros populares."
}
```

### Gap J — Slides 76-79: Contexto Geopolítico (Corrida Espacial, Guerra, 4 Pilares)
- Corrida espacial dos anos 60
- Centros: ARPA, MIT, SRI, Bell Labs, PARC
- 3 episódios: 2.ª GM, Guerra Fria, IDE
- 4 pilares: DoD, universidades, ARPA, setor privado
- **Impacto**: Não mencionado

**Proposta de quiz 10:**
```json
{
    "q": "Quais são os quatro pilares que sustentaram o desenvolvimento da informática a partir de 1946?",
    "options": [
        "IBM, Microsoft, Intel e Apple",
        "Departamento de Defesa dos EUA, universidades, ARPA e setor privado",
        "Inglaterra, França, Alemanha e EUA",
        "Válvula, transístor, circuito integrado e microprocessador"
    ],
    "answer": 1,
    "hint": "Um deles é o maior consumidor mundial de informática.",
    "explanation": "O desenvolvimento da informática assenta no Departamento de Defesa dos EUA, nas universidades, na ARPA e no setor privado."
}
```

---

## Mapa Completo de Cobertura Slide-a-Slide

| Slides | Cobertura na Narrativa | Estado |
|--------|----------------------|--------|
| 1 | Título | img-ref |
| 2 | Termo Informática | **OK** |
| 3-4 | Subdivisões | **GAP A** |
| 5-7 | Ciência Informação / Períodos | img-ref |
| 8-9 | Zero / Imprensa | **OK** |
| 10 | Outras Descobertas | **Placeholder 1** |
| 11-12 | Período 1500-fim XIX + Descobertas | **Placeholder 1** |
| 13-14 | Logaritmos / Binário | **OK** |
| 15 | Século XVIII (Niépce, Daguerre) | **Placeholder 2 / GAP B** |
| 16 | Tear Jacquard | img-ref |
| 17-19 | Ada / Boole / Baudot | Placeholder 6 |
| 20 | Boole vs Shannon | img-ref |
| 21 | Período 1890-1946 | Placeholder 7 |
| 22 | Hollerith / Hertz | **Placeholder 3 / GAP C** |
| 23 | Válvula (Fleming/Forest) | **Placeholder 4 / GAP D** |
| 24 | Avanço Válvula | img-ref |
| 25 | Válvulas (imagem) | img-ref |
| 26 | Whitehead/Russell | Placeholder 8 |
| 27 | Stibitz | Placeholder 8 |
| 28-30 | Turing | Placeholder 9 |
| 31-33 | Shannon (deslocados para secção 3) | **Placeholder 12** |
| 34 | Vannevar Bush | **OK** |
| 35 | Atanasoff/Berry | **OK** |
| 36 | Atanasoff (imagem) | Placeholder 13 |
| 37 | Aiken | Placeholder 13 |
| 38 | Período 1946-1956 | Placeholder 13 |
| 39-41 | ENIAC + Von Neumann | Placeholder 14 |
| 42 | Transístor | Placeholder 5 |
| 43 | Transístor Papel (Elvira Fortunato) | **Placeholder 14 / GAP E** |
| 44 | Bardeen/Shockley/Brattain | img-ref |
| 45 | Transístor vs Válvula | Placeholder 15 |
| 46-47 | Compiladores / Memórias | Placeholders 10-11 |
| 48 | Avanços (imagem) | Placeholder 16 |
| 49 | SAGE/SABRE | **Placeholder 16 / GAP F** |
| 50 | Período 1956-1968 | img-ref |
| 51 | Circuito Integrado | **OK** |
| 52 | ALGOL/BASIC | Placeholder 17 |
| 53 | ARPANET/Satélites | **Placeholder 19 / GAP F** |
| 54 | Período 1968-1977 | img-ref |
| 55 | Microprocessador | **OK** |
| 56 | UNIX | **GAP G** |
| 57 | Novos Avanços (Z80, Apple, rato) | Placeholder 22 |
| 58 | Influência ARPANET | **GAP G** |
| 59 | Período 1977-atualidade | img-ref |
| 60 | MS-DOS | **OK** |
| 61-63 | Windows/Multimédia/Processadores | Placeholder 20 |
| 64-67 | Surgimento/Expansão/Linguagens | Placeholder 21 |
| 68-70 | Crescimento/Primeiros Micros/Altair | **Placeholder 21 / GAP H** |
| 71 | Altair (imagem) | img-ref |
| 72 | Clubes + IMSAI | **Placeholder 18 / GAP I** |
| 73 | IBM PC 16 bits | **OK** |
| 74 | 6 Revoluções | Placeholder 29 |
| 75 | Próxima Revolução | Placeholder 23 |
| 76-78 | Corrida Espacial/Guerra/EUA-UK | **Placeholder 24 / GAP J** |
| 79 | 4 Pilares | **Placeholder 25 / GAP J** |
| 80 | Futuro | **OK** (quiz) |
| 81-83 | Lei Moore/Kryder | Placeholder 25 |
| 84-90 | Imagens finais | Placeholders 26-28 |

**Legenda:**
- **OK** = conteúdo presente na narrativa
- **Placeholder N** = apenas referência "Consulte os slides" (narrativa removida)
- **GAP X** = conteúdo substantivo ausente, proposto quiz
- **img-ref** = referência de imagem apenas (sem texto extra)

---

## Resumo de Ações Prioritárias

1. **Substituir 29 placeholders** pelos parágrafos propostos acima, convertendo bullet points em prosa narrativa coesa
2. **Corrigir mapeamento slides-secção**: slides 31-33 (Shannon) estão na secção errada (secção 3 em vez de secção 2)
3. **Adicionar 10 novos quizzes** para as áreas GAP A-J identificadas
4. **Revisitar mapeamento de `data-img`**: várias referências a slides têm legendas genéricas ("Slide 22", "Slide 57") — substituir por legendas descritivas
