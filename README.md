# 🎄 La Grande Natal — 2026

![Versão](https://img.shields.io/badge/versão-1.1.0-green)
![HTML5](https://img.shields.io/badge/HTML5-E34F26)
![CSS3](https://img.shields.io/badge/CSS3-1572B6)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E)

Uma experiência natalina interativa desenvolvida especialmente para os integrantes do grupo **La Grande Família**, celebrando a amizade, as memórias e os momentos compartilhados ao longo dos anos.

## 📖 Motivação

A ideia deste projeto surgiu espontaneamente no dia 24 de dezembro de 2026, enquanto eu navegava pelo Instagram e encontrava publicações de desenvolvedores criando projetos temáticos de Natal utilizando programação.

Inspirada por essas publicações, pensei: por que não utilizar meus conhecimentos em Ciência da Computação para desejar um Feliz Natal aos meus amigos de uma maneira diferente?

Durante muitos anos, tive o costume de produzir vídeos e edições de aniversário para pessoas especiais. Desta vez, decidi unir essa forma de demonstrar carinho à minha área de formação, transformando uma tradicional mensagem natalina em uma experiência digital personalizada.

O projeto foi idealizado, desenvolvido com auxílio de inteligência artificial, testado e publicado na própria véspera de Natal.

Após a primeira publicação, surgiram novas ideias para tornar a experiência ainda mais especial. Assim, foram incorporados recursos sonoros, incluindo uma trilha natalina, efeitos de suspense durante os sorteios e efeitos de revelação dos homenageados.

Mais do que uma aplicação web, este projeto representa uma maneira de preservar lembranças e demonstrar carinho por pessoas que fazem parte da minha história.

## 🎯 Objetivo

Proporcionar uma experiência divertida, nostálgica, interativa e afetiva aos integrantes da La Grande Família, utilizando fotografias antigas e atuais, animações e recursos sonoros para celebrar a passagem do tempo e a continuidade da nossa amizade.

## 👥 Homenageados

- Victor
- Hernane
- Sabrina
- Henrique
- Isabella
- Ryan
- Dayane
- João Vitor

## ✨ Funcionalidades

### Interface e interatividade

- Interface temática de Natal.
- Árvore de Natal animada.
- Animação de neve.
- Sorteio aleatório dos integrantes, sem repetições.
- Indicador de progresso das homenagens.
- Exibição de fotografias antigas acompanhadas de frases humorísticas.
- Transição para fotografias atuais.
- Mensagens individuais de Feliz Natal.
- Animação de confetes.
- Acesso direto à homenagem de um integrante.
- Encerramento com uma montagem coletiva de Natal.
- Possibilidade de reiniciar a apresentação.
- Interface responsiva para computadores e dispositivos móveis.

### 🔊 Recursos sonoros

- Música natalina de fundo com reprodução contínua.
- Efeito sonoro de suspense durante o sorteio.
- Efeito sonoro de revelação do integrante sorteado.
- Pausa automática da trilha natalina durante os efeitos sonoros.
- Retomada da música natalina após a revelação.
- Controle de ativação e desativação do áudio.
- Configuração individual do volume de cada áudio.
- Tratamento de falhas na reprodução dos arquivos sonoros.
- Respeito às restrições de reprodução automática dos navegadores.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização, responsividade e animações |
| JavaScript | Interatividade, sorteio e controle da apresentação |
| HTML Audio API | Reprodução e gerenciamento dos recursos sonoros |
| Git | Controle de versionamento |
| GitHub | Armazenamento do código-fonte |
| GitHub Pages | Hospedagem da aplicação |
| CapCut | Produção da montagem coletiva de Natal |
| ChatGPT | Auxílio no planejamento e desenvolvimento |

A aplicação foi desenvolvida utilizando tecnologias web nativas, sem frameworks, bibliotecas externas, banco de dados ou back-end.

## 📂 Estrutura do projeto

```text
la-grande-natal/
│
├── assets/
│   ├── audio/
│   │   ├── natal.mp3
│   │   ├── suspense.mp3
│   │   └── revelacao.mp3
│   │
│   ├── fotografias individuais (.webp)
│   └── felizNatal.webp
│
├── css/
│   └── style.css
│
├── js/
│   ├── amigos.js
│   └── script.js
│
├── index.html
└── README.md
```

### Organização dos arquivos

| Arquivo ou diretório | Responsabilidade |
|---|---|
| `index.html` | Estrutura principal da aplicação |
| `css/style.css` | Estilização, responsividade e animações |
| `js/amigos.js` | Dados dos integrantes e referências às fotografias |
| `js/script.js` | Lógica, sorteios, navegação e gerenciamento de áudio |
| `assets/` | Fotografias individuais e montagem coletiva |
| `assets/audio/` | Trilha sonora e efeitos sonoros |
| `README.md` | Documentação e histórico do projeto |

## 🎵 Configuração dos áudios

| Arquivo | Volume configurado | Finalidade |
|---|---:|---|
| `natal.mp3` | 35% | Música de fundo |
| `suspense.mp3` | 65% | Suspense durante o sorteio |
| `revelacao.mp3` | 75% | Anúncio do integrante sorteado |

A trilha natalina é reproduzida em loop, enquanto os demais áudios são executados conforme os eventos da aplicação.

A reprodução sonora depende de uma interação inicial do visitante, conforme as políticas de reprodução automática dos navegadores modernos.

## 🔄 Fluxo da aplicação

1. Apresentação do menu inicial.
2. Ativação opcional da trilha natalina.
3. Início da experiência ou seleção direta de um integrante.
4. Sorteio aleatório acompanhado de efeito sonoro de suspense.
5. Revelação do integrante sorteado com efeito sonoro comemorativo.
6. Apresentação da fotografia antiga.
7. Apresentação da fotografia atual e da mensagem natalina.
8. Repetição do processo até a conclusão das homenagens.
9. Exibição da montagem coletiva e da mensagem final.
10. Possibilidade de reiniciar a experiência.

## 💻 Boas práticas de desenvolvimento

Durante o desenvolvimento, foram adotadas práticas voltadas à organização, legibilidade e manutenção do código:

- Separação de responsabilidades entre HTML, CSS e JavaScript.
- Organização dos recursos multimídia em diretórios específicos.
- Padronização dos nomes dos arquivos.
- Indentação consistente do código-fonte.
- Reutilização de funções.
- Versionamento com Git.
- Utilização de Conventional Commits.
- Documentação das funcionalidades.
- Testes locais antes da publicação.
- Respeito às preferências de movimento reduzido do usuário.

## ⚙️ Execução local

1. Clone o repositório:

```bash
git clone https://github.com/julianaapborges/la-grande-natal.git
```

2. Acesse o diretório do projeto:

```bash
cd la-grande-natal
```

3. Abra a pasta no Visual Studio Code:

```bash
code .
```

4. Execute o arquivo `index.html` diretamente no navegador ou utilize a extensão Live Server.

5. Ative o áudio na interface para experimentar os recursos sonoros.

Não é necessário instalar dependências adicionais.

Após o repositório se tornar privado, sua clonagem dependerá das permissões de acesso à conta do GitHub.

## 🚀 Publicação

A aplicação foi publicada utilizando o GitHub Pages em 24 de dezembro de 2026, permitindo que os integrantes do grupo acessassem a homenagem por meio de um link compartilhado.

**Endereço original da aplicação:**

https://julianaapborges.github.io/la-grande-natal/

A publicação foi planejada para permanecer disponível temporariamente durante o período natalino.

## 🔒 Privacidade

Este projeto possui caráter exclusivamente pessoal e afetivo, contendo fotografias e lembranças dos integrantes do grupo.

Por esse motivo, foi definido que o repositório seria tornado privado em 30 de dezembro de 2026, com o objetivo de encerrar sua disponibilização pública.

O projeto será preservado como uma recordação pessoal, não sendo destinado à divulgação comercial ou à composição de portfólio profissional.

Os direitos sobre os recursos sonoros utilizados permanecem com seus respectivos titulares, conforme suas licenças de utilização.

## 📦 Histórico de versões

### Versão 1.0.0 — 24/12/2026

- Desenvolvimento da primeira versão da aplicação.
- Implementação da interface natalina.
- Implementação do sorteio aleatório.
- Inclusão das fotografias antigas e atuais.
- Criação das homenagens individuais e coletivas.
- Implementação das animações.
- Publicação inicial no GitHub Pages.

### Versão 1.1.0 — 24/12/2026

- Adição da trilha sonora natalina.
- Implementação do efeito sonoro de suspense.
- Implementação do efeito sonoro de revelação.
- Adição do controle global de áudio.
- Integração dos recursos sonoros ao fluxo das homenagens.
- Organização e padronização do código-fonte.
- Atualização da documentação do projeto.

## 📅 Histórico do projeto

| Data | Marco |
|---|---|
| 24/12/2026 | Surgimento da ideia |
| 24/12/2026 | Seleção das fotografias |
| 24/12/2026 | Criação da montagem coletiva |
| 24/12/2026 | Desenvolvimento e testes da primeira versão |
| 24/12/2026 | Publicação inicial no GitHub Pages |
| 24/12/2026 | Organização e documentação do código-fonte |
| 24/12/2026 | Implementação dos recursos sonoros |
| 24/12/2026 | Desenvolvimento da versão 1.1.0 |
| 30/12/2026 | Encerramento previsto da publicação pública |

## 💭 Considerações pessoais

Nem todo projeto de software precisa resolver um problema complexo, atender a uma demanda profissional ou possuir grandes objetivos acadêmicos.

Às vezes, programar também pode ser uma maneira de demonstrar carinho, criar memórias e fazer alguém sorrir.

Este projeto nasceu sem planejamento prévio, sem grandes pretensões e com um único propósito: proporcionar um momento especial para pessoas especiais.

O mais divertido foi perceber que, mesmo após concluir e publicar a primeira versão, continuei pensando espontaneamente em novas funcionalidades e possibilidades de melhoria.

O entusiasmo em adicionar músicas, efeitos sonoros e aprimorar a experiência dos meus amigos me fez lembrar o quanto gosto de programar e de transformar ideias em realidade.

Que este repositório permaneça como uma lembrança do Natal de 2026, da minha trajetória na computação e de uma amizade que atravessou diferentes fases da vida.

## 👩‍💻 Autoria

**Juliana Aparecida Borges (Ju)**

Graduanda em Ciência da Computação — Universidade Federal de Ouro Preto (UFOP).

Idealização, curadoria das fotografias, edição da montagem coletiva, seleção dos recursos sonoros, testes e publicação realizados por Juliana, com auxílio do ChatGPT no planejamento e na implementação da aplicação.

---

🎄 **Feliz Natal, La Grande Família!**

*Desenvolvido com HTML, CSS, JavaScript e uma quantidade questionável de amor por vocês.*

**Ouro Preto — MG, dezembro de 2026.**