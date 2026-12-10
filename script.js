(() => {
  // ==========================================
  // TEXTOS DO SITE
  // ==========================================

  const copy = {
    pt: {
      navProjects: "Projetos",
      navJournal: "Devlog",
      navAbout: "Sobre",
      kicker: "DESENVOLVIMENTO · CIÊNCIA · TECNOLOGIA",
      heroTitle: 'Ideias em movimento.<br><span>Conhecimento em construção.</span>',
      heroText: "Um espaço para registrar projetos, experimentos e aprendizados — da programação à computação científica, da robótica à educação tecnológica.",
      explore: "Explorar projetos",
      projectsTitle: "Projetos em destaque",
      journalTitle: "Do laboratório ao devlog",
      aboutTitle: 'Construir é uma forma<br>de <span>investigar.</span>',
      aboutText: "Sou Akira, técnica em informática, estudante de Licenciatura em Química e desenvolvedora em constante aprendizado. Tenho interesse em programação, computação científica, inteligência artificial, robótica e educação tecnológica. Este espaço documenta o caminho entre uma ideia, seus testes e aquilo que aprendo ao construir.",
      search: "Buscar no devlog...",
      empty: "Nenhum artigo encontrado.",
      all: "Todos",
      read: "Ler artigo ↗",
      viewProject: "Ver repositório ↗"
    },

    en: {
      navProjects: "Projects",
      navJournal: "Devlog",
      navAbout: "About",
      kicker: "DEVELOPMENT · SCIENCE · TECHNOLOGY",
      heroTitle: 'Ideas in motion.<br><span>Knowledge in progress.</span>',
      heroText: "A space to document projects, experiments, and learning — from programming to scientific computing, robotics, and technology education.",
      explore: "Explore projects",
      projectsTitle: "Featured projects",
      journalTitle: "From lab to devlog",
      aboutTitle: 'Building is a way<br>to <span>investigate.</span>',
      aboutText: "I’m Akira, an IT technician, a Chemistry Education undergraduate, and a developer continuously learning. My interests include programming, scientific computing, artificial intelligence, robotics, and technology education. This space documents the path from an idea, through testing, to what I learn by building.",
      search: "Search the devlog...",
      empty: "No articles found.",
      all: "All",
      read: "Read article ↗",
      viewProject: "View repository ↗"
    }
  };


  // ==========================================
  // PROJETOS
  // ==========================================
  // As descrições são extraídas dos READMEs.
  // Os campos fallback são usados caso o GitHub
  // não esteja disponível ou a seção não exista.
  // ==========================================

  const projects = [
    {
      n: "Gerenciador de Turmas",
      type: "Educational management & software engineering",

      tags: ["Python", "Flet", "SQLite"],

      url: "https://github.com/Akira-Kim/ProjetoOmega/tree/main/GerenciadorDeTurmas",

      readme: "https://raw.githubusercontent.com/Akira-Kim/ProjetoOmega/main/GerenciadorDeTurmas/README.md",

      sections: {
        pt: "Sobre o projeto",
        en: "About the project"
      },

      fallback: {
        pt: "Sistema desktop para planejamento de aulas, gestão de turmas, acompanhamento individual de alunos e documentação das atividades pedagógicas.",
        en: "Desktop application for lesson planning, classroom management, individual student tracking, and educational documentation."
      },

      num: "01"
    },

    {
      n: "Bilhares Simpléticos",
      type: "Scientific computing & mathematics",

      tags: ["Python", "Mathematics", "Simulation"],

      url: "https://github.com/Akira-Kim/ProjetoOmega/tree/main/SimuladorBilharesSimpleticos",

      readme: "https://raw.githubusercontent.com/Akira-Kim/ProjetoOmega/main/SimuladorBilharesSimpleticos/README.md",

      sections: {
        pt: "Sobre o projeto",
        en: "About the project"
      },

      fallback: {
        pt: "Projeto de computação científica dedicado à simulação e visualização interativa de sistemas dinâmicos envolvendo bilhares elásticos e simpléticos.",
        en: "Scientific computing project dedicated to the simulation and interactive visualization of dynamic systems involving elastic and symplectic billiards."
      },

      num: "02"
    },

    {
      n: "Sexta-feira",
      type: "AI experimentation & personal assistant",

      tags: ["Python", "AI", "Agents"],

      url: "https://github.com/Akira-Kim/Sexta-feira",

      readme: "https://raw.githubusercontent.com/Akira-Kim/Sexta-feira/main/README.md",

      sections: {
        pt: "Sexta-feira"
      },

      fallback: {
        pt: "Laboratório pessoal para desenvolver e experimentar uma assistente de IA com ferramentas, memória, autonomia controlada e integração com a rotina.",
        en: "Personal laboratory for developing and experimenting with an AI assistant featuring tools, memory, controlled autonomy, and workflow integration."
      },

      num: "03"
    },

    {
      n: "Ctrl-Play",
      type: "Programming & robotics education",

      tags: ["Programming", "Robotics", "Education"],

      url: "https://github.com/Akira-Kim/Ctrl-Play",

      readme: "https://raw.githubusercontent.com/Akira-Kim/Ctrl-Play/main/README.md",

      sections: {
        pt: "Ctrl-Play",
        en: "English Version"
      },

      fallback: {
        pt: "Portfólio de aulas, projetos, eventos e experiências desenvolvidos no ensino de programação e robótica.",
        en: "Portfolio of lessons, projects, events, and experiences in programming and robotics education."
      },

      num: "04"
    },

    {
      n: "Smart Wood Studio",
      type: "Model import & lightweight editing",

      tags: ["3D Models", "Interoperability", "Nesting"],

      url: "https://github.com/Akira-Kim/Smart_Wood",

      readme: "https://raw.githubusercontent.com/Akira-Kim/Smart_Wood/main/README.md",

      sections: {
        pt: "Visão geral",
        en: "English"
      },

      fallback: {
        pt: "Plataforma web planejada para importar, visualizar, organizar, ajustar e preparar modelos 2D e 3D.",
        en: "Planned web platform for importing, viewing, organizing, editing, and preparing 2D and 3D models."
      },

      num: "05"
    }
  ];


  // ==========================================
  // ESTADO DO SITE
  // ==========================================

  let lang = "pt";
  let cat = "all";

  const $ = (selector) =>
    document.querySelector(selector);


  // ==========================================
  // FUNÇÕES AUXILIARES
  // ==========================================

  function esc(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[char]));
  }


  // ==========================================
  // LEITURA DOS READMEs
  // ==========================================

  function normalizeHeading(value) {
    return value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }


  // Remove formatação Markdown e HTML simples.
  function cleanMarkdown(text) {
    return text
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&quot;/gi, '"')
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/\*\*(.*?)\*\*/g, "$1")
      .replace(/__(.*?)__/g, "$1")
      .replace(/\*(.*?)\*/g, "$1")
      .replace(/_(.*?)_/g, "$1")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\s+/g, " ")
      .trim();
  }


  // Encontra o primeiro parágrafo após uma seção.
  function extractReadmeDescription(markdown, heading) {
    if (!heading) return "";

    const lines = markdown.split(/\r?\n/);
    const target = normalizeHeading(heading);

    const start = lines.findIndex((line) => {
      const match = line.match(/^#{1,6}\s+(.+?)\s*#*$/);

      return match &&
        normalizeHeading(match[1]) === target;
    });

    if (start === -1) return "";

    const paragraph = [];

    for (let i = start + 1; i < lines.length; i++) {
      const line = lines[i].trim();

      if (!line) {
        if (paragraph.length > 0) break;
        continue;
      }

      if (/^---+$/.test(line)) {
        if (paragraph.length > 0) break;
        continue;
      }

      // Ignora subtítulos até encontrar o primeiro parágrafo.
      if (/^#{1,6}\s+/.test(line)) continue;

      // Ignora imagens, HTML e tabelas.
      if (/^!\[|^<|^\|/.test(line)) continue;

      paragraph.push(line);
    }

    return cleanMarkdown(paragraph.join(" "));
  }


  // Limita o tamanho das descrições nos cartões.
  function limitDescription(text, maxLength = 260) {
    if (!text || text.length <= maxLength) {
      return text;
    }

    const shortened = text.slice(0, maxLength);

    const sentenceEnd = Math.max(
      shortened.lastIndexOf(". "),
      shortened.lastIndexOf("! "),
      shortened.lastIndexOf("? ")
    );

    if (sentenceEnd > 120) {
      return shortened.slice(0, sentenceEnd + 1);
    }

    return shortened.replace(/\s+\S*$/, "") + "…";
  }


  // Busca todos os READMEs e prepara as descrições.
  async function loadProjectDescriptions() {
    await Promise.all(
      projects.map(async (project) => {
        try {
          const response = await fetch(project.readme, {
            cache: "no-cache"
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const markdown = await response.text();

          const pt = extractReadmeDescription(
            markdown,
            project.sections.pt
          );

          const en = project.sections.en
            ? extractReadmeDescription(
                markdown,
                project.sections.en
              )
            : "";

          project.description = {
            pt: limitDescription(
              pt || project.fallback.pt
            ),

            en: limitDescription(
              en || project.fallback.en
            )
          };

        } catch (error) {
          console.warn(
            `Não foi possível carregar o README de ${project.n}:`,
            error
          );

          project.description = {
            pt: project.fallback.pt,
            en: project.fallback.en
          };
        }
      })
    );

    // Atualiza os cartões depois de carregar os projetos.
    renderProjects();
  }


  // ==========================================
  // RENDERIZAÇÃO DOS PROJETOS
  // ==========================================

  function renderProjects() {
    $("#projectGrid").innerHTML = projects.map((p) => {
      const description =
        p.description?.[lang] ||
        p.fallback[lang];

      return `
        <article class="project">
          <div class="project-top">
            <span>${p.num} / PROJECT</span>
            <span>↗</span>
          </div>

          <h3>${esc(p.n)}</h3>

          <p>${esc(description)}</p>

          <div class="stack">
            ${p.tags.map((tag) => `
              <span>${esc(tag)}</span>
            `).join("")}
          </div>

          <a
            href="${esc(p.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${copy[lang].viewProject}
          </a>
        </article>
      `;
    }).join("");
  }


  // ==========================================
  // FILTROS DO DEVLOG
  // ==========================================

  function renderFilters() {
    const cats = [
      "all",
      ...new Set(DEVLOG_POSTS.map((p) => p.category))
    ];

    $("#filters").innerHTML = cats.map((c) => `
      <button
        class="filter ${c === cat ? "active" : ""}"
        data-cat="${esc(c)}"
      >
        ${c === "all" ? copy[lang].all : esc(c)}
      </button>
    `).join("");

    document.querySelectorAll(".filter").forEach((button) => {
      button.addEventListener("click", () => {
        cat = button.dataset.cat;

        renderFilters();
        renderPosts();
      });
    });
  }


  // ==========================================
  // ARTIGOS DO DEVLOG
  // ==========================================

  function renderPosts() {
    const q = $("#search").value.trim().toLowerCase();

    const list = DEVLOG_POSTS.filter((p) => {
      const title = p.title[lang] || "";
      const excerpt = p.excerpt[lang] || "";

      return (
        (cat === "all" || p.category === cat) &&
        [title, excerpt, p.category]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    });

    $("#posts").innerHTML = list.map((p) => `
      <article
        class="post"
        role="button"
        tabindex="0"
        data-id="${esc(p.id)}"
      >
        <div class="post-meta">
          <span>
            ${new Date(p.date + "T12:00:00").toLocaleDateString(
              lang === "pt" ? "pt-BR" : "en-US",
              {
                day: "2-digit",
                month: "short",
                year: "numeric"
              }
            )}
          </span>

          <span class="post-tag">
            ${esc(p.category)}
          </span>
        </div>

        <h3>
          ${esc(p.title[lang] || p.title.pt || "")}
        </h3>

        <p>
          ${esc(p.excerpt[lang] || p.excerpt.pt || "")}
        </p>

        <span class="more">
          ${copy[lang].read}
        </span>
      </article>
    `).join("");

    $("#empty").classList.toggle(
      "hidden",
      list.length > 0
    );

    $("#postCount").textContent =
      String(list.length).padStart(2, "0") + " ARTICLES";

    document.querySelectorAll(".post").forEach((element) => {
      const go = () => openPost(element.dataset.id);

      element.addEventListener("click", go);

      element.addEventListener("keydown", (event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          go();
        }
      });
    });
  }


  // ==========================================
  // LEITURA DE UM ARTIGO
  // ==========================================

  function openPost(id) {
    const p = DEVLOG_POSTS.find(
      (post) => post.id === id
    );

    if (!p) return;

    $("#readerContent").innerHTML = `
      <div class="reader-meta">
        ${esc(p.category)} · ${esc(p.date)}
      </div>

      <h2 class="reader-title">
        ${esc(p.title[lang] || p.title.pt || "")}
      </h2>

      <div class="reader-body">
        ${p.body[lang] || p.body.pt || ""}
      </div>
    `;

    $("#reader").showModal();
  }


  // ==========================================
  // TROCA DE IDIOMA
  // ==========================================

  function setLang(next) {
    lang = next;

    document.documentElement.lang =
      lang === "pt" ? "pt-BR" : "en";

    // Textos simples.
    document.querySelectorAll("[data-t]").forEach((element) => {
      const value = copy[lang][element.dataset.t];

      if (value) {
        element.textContent = value;
      }
    });

    // Textos que possuem HTML.
    document.querySelectorAll("[data-t-html]").forEach((element) => {
      const value = copy[lang][element.dataset.tHtml];

      if (value) {
        element.innerHTML = value;
      }
    });

    // Placeholders.
    document.querySelectorAll("[data-t-placeholder]").forEach((element) => {
      const value = copy[lang][element.dataset.tPlaceholder];

      if (value) {
        element.placeholder = value;
      }
    });

    // Texto do botão de idioma.
    $("#language").textContent =
      lang === "pt" ? "EN" : "PT";

    renderProjects();
    renderFilters();
    renderPosts();
  }


  // ==========================================
  // EVENTOS
  // ==========================================

  $("#language").addEventListener("click", () => {
    setLang(lang === "pt" ? "en" : "pt");
  });

  $("#search").addEventListener("input", renderPosts);

  $("#close").addEventListener("click", () => {
    $("#reader").close();
  });

  $("#reader").addEventListener("click", (event) => {
    if (event.target === $("#reader")) {
      $("#reader").close();
    }
  });


  // ==========================================
  // INICIALIZAÇÃO
  // ==========================================

  $("#year").textContent = new Date().getFullYear();

  // Renderiza imediatamente usando descrições alternativas.
  renderProjects();

  // Atualiza os cartões assim que os READMEs forem carregados.
  loadProjectDescriptions();

  renderFilters();
  renderPosts();

})();