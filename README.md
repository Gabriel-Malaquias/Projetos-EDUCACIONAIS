<div align="center">
  <h1>💻 Projetos Integradores — Técnico em Desenvolvimento de Sistemas</h1>
  <p>
    <strong>Ensino Médio (1º ao 3º Ano) • SESI SENAI Luziânia & SEDUC-GO</strong>
  </p>
  <p>
    Repositório institucional dedicado à apresentação, documentação e hospedagem das soluções tecnológicas desenvolvidas pelos estudantes do curso <strong>Técnico em Desenvolvimento de Sistemas</strong> para desafios reais nas áreas de educação, inclusão digital e bem-estar escolar.
  </p>
  <p>
    <a href="#-projetos-no-repositório">📂 Visão Geral</a> •
    <a href="#-1-projeto-farol">🚨 Projeto F.A.R.O.L.</a> •
    <a href="#-2-projeto-senai-tech">💻 SENAI TECH</a> •
    <a href="#-estrutura-do-repositório">📁 Estrutura</a> •
    <a href="#-como-executar">🚀 Execução</a>
  </p>
</div>

<hr>

<h2>📂 Projetos no Repositório</h2>

<p>
  Atualmente, o repositório reúne <strong>2 aplicações Front-End</strong> desenvolvidas e apresentadas em eventos institucionais como o <strong>Mundo SENAI</strong>:
</p>

<table>
  <thead>
    <tr>
      <th align="left">Projeto</th>
      <th align="left">Foco Principal</th>
      <th align="left">Turma / Contexto</th>
      <th align="left">Tecnologias Base</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="#-1-projeto-farol"><strong>🚨 F.A.R.O.L.</strong></a></td>
      <td>Acolhimento socioemocional escolar e triagem preventiva</td>
      <td>1º Ano EM — TDS (Mundo SENAI)</td>
      <td>HTML5, CSS3, JavaScript (ES6+)</td>
    </tr>
    <tr>
      <td><a href="#-2-projeto-senai-tech"><strong>💻 SENAI TECH</strong></a></td>
      <td>Educação inclusiva em tecnologia, acessibilidade e gamificação</td>
      <td>1º e 2º Ano EM — TDS (SESI SENAI / SEDUC-GO)</td>
      <td>HTML5, Tailwind CSS, CSS3, JS, Web Speech API</td>
    </tr>
  </tbody>
</table>

<hr>

<h2>🚨 1. Projeto F.A.R.O.L.</h2>
<p><strong>Ferramenta de Acolhimento, Resguardo e Orientação Livre</strong> • <em>1º Ano do Ensino Médio (Mundo SENAI)</em></p>

<p>
  Plataforma de escuta ativa e acolhimento socioemocional projetada para quebrar o isolamento silencioso no ambiente escolar. A arquitetura equilibra o <strong>sigilo absoluto do estudante</strong> (com simulação de criptografia ponta a ponta e sessões descartáveis por hash) com a <strong>ação preventiva da rede de proteção</strong> (equipe pedagógica, psicologia escolar e Conselho Tutelar).
</p>

<details open>
  <summary><strong>✨ Funcionalidades Principais (Clique para expandir/recolher)</strong></summary>
  <br>
  <ul>
    <li><strong>Landing Page Institucional:</strong> Apresentação do propósito do projeto, detalhamento da sigla <em>F.A.R.O.L.</em> e pilares da solução (Resguardo E2EE, Radar Semântico e Sinais Luminosos).</li>
    <li><strong>Porto Seguro (Chat Anônimo):</strong> Canal de desabafo com geração dinâmica de Hash de sessão (<code>#FRL-XXXX-X</code>), descarte automático de histórico e botões de simulação rápida para demonstrações em banca.</li>
    <li><strong>Radar Semântico Automatizado:</strong> Motor de análise léxica em JavaScript que identifica padrões de linguagem em tempo real e classifica o atendimento em três níveis:
      <ul>
        <li>🟢 <strong>Normal:</strong> Escuta acolhedora contínua.</li>
        <li>🟡 <strong>Sinal Âmbar (Moderado):</strong> Indicadores de ansiedade, sobrecarga acadêmica ou isolamento silencioso.</li>
        <li>🔴 <strong>Sinal Vermelho (Severo):</strong> Indicadores de vulnerabilidade aguda ou risco severo.</li>
      </ul>
    </li>
    <li><strong>Torre de Monitoramento (Painel Gestor):</strong> Dashboard com indicadores (KPIs) e histórico de alertas padronizados com protocolos de ação recomendados, <strong>sem nunca expor a identidade ou o texto original</strong> digitado pelo aluno.</li>
  </ul>
</details>

<p>
  <strong>🛠️ Tecnologias Utilizadas:</strong>
  <code>HTML5 Semântico (SPA por Abas)</code> •
  <code>CSS3 (Grid, Flexbox & Variáveis)</code> •
  <code>JavaScript ES6+ (Vanilla)</code>
</p>

<hr>

<h2>💻 2. Projeto SENAI TECH</h2>
<p><strong>Plataforma Educacional Inclusiva de Tecnologia</strong> • <em>1º e 2º Ano do Ensino Médio (SESI SENAI / SEDUC-GO)</em></p>

<p>
  Ambiente virtual de aprendizagem (AVA) desenvolvido para democratizar o ensino de computação e programação — da informática básica ao desenvolvimento de sistemas — removendo barreiras de acesso por meio de recursos nativos de acessibilidade, gamificação e assistência virtual.
</p>

<details open>
  <summary><strong>✨ Funcionalidades Principais (Clique para expandir/recolher)</strong></summary>
  <br>
  <ul>
    <li><strong>Barra Global de Acessibilidade:</strong>
      <ul>
        <li><strong>Zoom Dinâmico:</strong> Controle global de ampliação (<code>A+</code>, <code>A-</code> e restauração <code>100%</code>).</li>
        <li><strong>Alto Contraste:</strong> Inversão inteligente de cores preservando mídias e imagens.</li>
        <li><strong>Leitor de Tela Integrado:</strong> Sintetizador de voz nativo utilizando a <strong>Web Speech API</strong> (<code>speechSynthesis</code>) em <code>pt-BR</code>, com leitura sob demanda (ao passar o mouse ou clicar) e leitura completa da página ativa.</li>
        <li><strong>Intérprete de Libras:</strong> Janela flutuante integrada ao player de videoaulas com ativação global ou individual.</li>
      </ul>
    </li>
    <li><strong>Trilha do Conhecimento & Sala de Aula Interativa:</strong> Três níveis progressivos (<em>Informática Básica</em>, <em>Lógica & Algoritmos</em> e <em>Desenvolvimento de Sistemas</em>), com player acompanhado de <strong>transcrição em linguagem simples</strong> e desafios de fixação com pontuação em XP.</li>
    <li><strong>Jogos Educativos (Gamificação):</strong> Quiz interativo de tecnologia com contagem de pontos e feedback imediato.</li>
    <li><strong>Guia Virtual (Chatbot Flutuante):</strong> Assistente de estudos integrado com respostas rápidas para dúvidas conceituais (Algoritmos, HTML, ativação de Libras) e suporte ao leitor de tela.</li>
    <li><strong>Área do Professor (Dashboard Docente):</strong> Tela de autenticação institucional que dá acesso ao painel de acompanhamento de turmas (1º e 2º Ano TDS), exibindo progresso individual e recursos de acessibilidade utilizados pelos alunos.</li>
  </ul>
</details>

<p>
  <strong>🛠️ Tecnologias Utilizadas:</strong>
  <code>HTML5 & FontAwesome</code> •
  <code>Tailwind CSS (CDN) & CSS3</code> •
  <code>JavaScript ES6+</code> •
  <code>Web Speech API</code>
</p>

<hr>

<h2>📁 Estrutura do Repositório</h2>

<pre><code>📦 repositorio-projetos-tds
 ┣ 📂 farol
 ┃ ┣ 📜 index.html
 ┃ ┣ 📜 style.css
 ┃ ┗ 📜 script.js
 ┣ 📂 senai-tech
 ┃ ┣ 📜 index.html
 ┃ ┣ 📜 style.css
 ┃ ┣ 📜 script.js
 ┃ ┗ 🖼️ logo_pacto_secretaria_governo_minima.png
 ┗ 📜 README.md</code></pre>

<hr>

<h2>🚀 Como Executar</h2>

<p>
  Por serem aplicações desenvolvidas em tecnologias Web Front-End puras (sem necessidade de build ou instalação de dependências externas), basta seguir os passos abaixo:
</p>

<ol>
  <li>Clone este repositório:
    <pre><code>git clone https://github.com/seu-usuario/repositorio-projetos-tds.git</code></pre>
  </li>
  <li>Acesse a pasta do projeto desejado (<code>farol/</code> ou <code>senai-tech/</code>).</li>
  <li>Abra o arquivo <code>index.html</code> diretamente no navegador de sua preferência ou utilize a extensão <strong>Live Server</strong> no VS Code.</li>
</ol>

<blockquote>
  <strong>💡 Credenciais de Demonstração (SENAI TECH — Área do Professor):</strong><br>
  Utilize os dados disponíveis na própria tela de login para testes em banca: E-mail <code>prof.gabriel@senai.br</code> | Senha <code>123</code>
</blockquote>

<hr>

<div align="center">
  <p>
    <strong>Ensino Médio — Técnico em Desenvolvimento de Sistemas</strong><br>
    SESI SENAI Luziânia & Secretaria de Estado da Educação de Goiás (SEDUC-GO)
  </p>
</div>
