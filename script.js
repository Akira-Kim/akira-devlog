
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
      readMore: "Ler mais ↗"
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
      readMore: "Read more ↗"
    }
  };


  // ==========================================
  // PROJETOS
  // ==========================================

  const projects = [
    {
      n: "Bilhares Simpléticos",
      type: "Scientific computing & mathematics",
      tags: ["Python", "Mathematics", "Simulation"],

      readmePage: "https://github.com/Akira-Kim/ProjetoOmega/blob/main/SimuladorBilharesSimpleticos/README.md",

      readmeRaw: "https://raw.githubusercontent.com/Akira-Kim/ProjetoOmega/main/SimuladorBilharesSimpleticos/README.md",

      sections: {
        pt: "Sobre o projeto",
        en: "About the project"
      },

      fallback: {
        pt: [
          "Projeto de computação científica dedicado à simulação e visualização interativa de sistemas dinâmicos envolvendo bilhares elásticos e simpléticos.",
          "O simulador representa trajetórias de partículas em diferentes geometrias, permitindo observar colisões, órbitas e propriedades dinâmicas."
        ],
        en: [
          "Scientific computing project dedicated to the simulation and interactive visualization of dynamic systems involving elastic and symplectic billiards.",
          "The simulator represents particle trajectories in different geometries, allowing the observation of collisions, orbits, and dynamic properties."
        ]
      },

      num: "01"
    },

    {
      n: "Gerenciador de Turmas",
      type: "Educational management",
      tags: ["Python", "Flet", "SQLite"],

      readmePage: "https://github.com/Akira-Kim/ProjetoOmega/blob/main/GerenciadorDeTurmas/README.md",

      readmeRaw: "https://raw.githubusercontent.com/Akira-Kim/ProjetoOmega/main/GerenciadorDeTurmas/README.md",

      sections: {
        pt: "Sobre o projeto",
        en: "About the project"
      },

      fallback: {
        pt: [
          "Sistema desktop desenvolvido para auxiliar professores no planejamento de aulas, gerenciamento de turmas e acompanhamento individual de alunos.",
          "O projeto nasceu de necessidades reais da rotina de sala de aula e evoluiu para uma aplicação funcional utilizada em ambiente de ensino."
        ],
        en: [
          "Desktop application designed to support teachers with lesson planning, classroom management, and individual student tracking.",
          "The project originated from real classroom needs and evolved into a functional application used in a teaching environment."
        ]
      },

      num: "02"
    },

    {
      n: "Sexta-feira",
      type: "Personal AI assistant",
      tags: ["Python", "AI", "Agents"],

      readmePage: "https://github.com/Akira-Kim/Sexta-feira/blob/main/README.md",

      readmeRaw: "https://raw.githubusercontent.com/Akira-Kim/Sexta-feira/main/README.md",

      sections: {
        pt: "Sexta-feira"
      },

      fallback: {
        pt: [
          "Laboratório pessoal para construir e experimentar uma assistente de inteligência artificial própria.",
          "O projeto explora agentes, ferramentas, memória, autonomia controlada e integração com atividades do dia a dia."
        ],
        en: [
          "Personal laboratory for building and experimenting with a custom AI assistant.",
          "The project explores agents, tools, memory, controlled autonomy, and integration with everyday activities."
        ]
      },

      num: "03"
    },

    {
      n: "Ctrl-Play",
      type: "Programming & robotics education",
      tags: ["Programming", "Robotics", "Education"],

      readmePage: "https://github.com/Akira-Kim/Ctrl-Play/blob/main/README.md",

      readmeRaw: "https://raw.githubusercontent.com/Akira-Kim/Ctrl-Play/main/README.md",

      sections: {
        pt: "Sobre o repositório",
        en: "About"
      },

      fallback: {
        pt: [
          "Repositório dedicado ao registro e à organização de experiências, projetos e materiais desenvolvidos no contexto do ensino de programação e robótica.",
          "Reúne aulas, atividades educacionais, projetos profissionais, eventos apresentados e ideias para futuras experiências de aprendizagem."
        ],
        en: [
          "A repository dedicated to documenting educational experiences, projects, and materials related to programming and robotics education.",
          "It brings together lessons, educational activities, professional projects, events, and ideas for future learning experiences."
        ]
      },

      num: "04"
    },

    {
      n: "Smart Wood Studio",
      type: "Model import & lightweight editing",
      tags: ["2D / 3D", "Interoperability", "Nesting"],

      readmePage: "https://github.com/Akira-Kim/Smart_Wood/blob/main/README.md",

      readmeRaw: "https://raw.githubusercontent.com/Akira-Kim/Smart_Wood/main/README.md",

      sections: {
        pt: "Visão geral",
        en: "English"
      },

      fallback: {
        pt: [
          "Plataforma web para importar, visualizar, organizar, ajustar e preparar modelos 2D e 3D.",
          "A proposta é conectar arquivos produzidos em diferentes ferramentas, permitindo edição simples, validação de geometrias e preparação de layouts."
        ],
        en: [
          "Web platform for importing, viewing, organizing, adjusting, and preparing 2D and 3D models.",
          "The project aims to connect files created in different tools through lightweight editing, geometry validation, and layout preparation."
        ]
      },

      num: "05"
    }
  ];


  // ==========================================
  // ESTADO E SELETORES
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


  function normalizeHeading(value) {
    return value
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }


  // ==========================================
  // LIMPEZA DO MARKDOWN
  // ==========================================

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


  // ==========================================
  // EXTRAÇÃO DOS PRIMEIROS PARÁGRAFOS
  // ==========================================

  function extractReadmeParagraphs(markdown, heading, maxParagraphs = 2) {
    if (!heading) return [];

    const lines = markdown.split(/\r?\n/);
    const target = normalizeHeading(heading);

    const start = lines.findIndex((line) => {
      const match = line.match(/^#{1,6}\s+(.+?)\s*#*$/);

      return match &&
        normalizeHeading(match[1]) === target;
    });

    if (start === -1) return [];

    const paragraphs = [];
    let current = [];

    for (let i = start + 1; i < lines.length; i++) {
      const line = lines[i].trim();

      if (!line) {
        if (current.length) {
          paragraphs.push(cleanMarkdown(current.join(" ")));
          current = [];

          if (paragraphs.length >= maxParagraphs) {
            break;
          }
        }

        continue;
      }

      // Encerra ao encontrar outra seção.
      if (/^#{1,6}\s+/.test(line)) {
        if (current.length) {
          paragraphs.push(cleanMarkdown(current.join(" ")));
        }
        break;
      }

      // Encerra em divisores.
      if (/^---+$/.test(line)) {
        if (current.length) {
          paragraphs.push(cleanMarkdown(current.join(" ")));
        }
        break;
      }

      // Ignora imagens, badges, tabelas e HTML.
      if (
        /^!\[/.test(line) ||
        /^\[!\[/.test(line) ||
        /^</.test(line) ||
        /^\|/.test(line) ||
        /^\[!\w/.test(line)
      ) {
        continue;
      }

      // Ignora identificação de idiomas.
      if (/^\*\*Português\s*\|\s*English\*\*/i.test(line)) {
        continue;
      }

      current.push(line);
    }

    if (current.length && paragraphs.length < maxParagraphs) {
      paragraphs.push(cleanMarkdown(current.join(" ")));
    }

    return paragraphs.filter(Boolean).slice(0, maxParagraphs);
  }


  // ==========================================
  // PREPARAÇÃO DO TEXTO DOS CARTÕES
  // ==========================================

  function limitParagraphs(paragraphs, maxLength = 560) {
    const result = [];
    let remaining = maxLength;

    for (const paragraph of paragraphs) {
      if (remaining <= 0) break;

      if (paragraph.length <= remaining) {
        result.push(paragraph);
        remaining -= paragraph.length;
      } else {
        let shortened = paragraph.slice(0, remaining);
        shortened = shortened.replace(/\s+\S*$/, "");

        result.push(shortened.trim() + "…");
        break;
      }
    }

    return result;
  }


  // ==========================================
  // CARREGAMENTO DOS READMEs
  // ==========================================

  async function loadProjectDescriptions() {
    await Promise.all(
      projects.map(async (project) => {
        try {
          const response = await fetch(project.readmeRaw, {
            cache: "no-cache"
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          const markdown = await response.text();

          const pt = extractReadmeParagraphs(
            markdown,
            project.sections.pt,
            2
          );

          const en = project.sections.en
            ? extractReadmeParagraphs(
                markdown,
                project.sections.en,
                2
              )
            : [];

          project.description = {
            pt: limitParagraphs(
              pt.length ? pt : project.fallback.pt
            ),

            en: limitParagraphs(
              en.length ? en : project.fallback.en
            )
          };

        } catch (error) {
          console.warn(
            `Erro ao carregar README de ${project.n}:`,
            error
          );

          project.description = {
            pt: project.fallback.pt,
            en: project.fallback.en
          };
        }
      })
    );

    renderProjects();
  }


  // ==========================================
  // CARDS DE PRÉ-VISUALIZAÇÃO DOS PROJETOS
  // ==========================================

  function renderProjects() {
    $("#projectGrid").innerHTML = projects.map((p) => {
      const paragraphs =
        p.description?.[lang] ||
        p.fallback[lang];

      return `
        <article class="project">

          <div class="project-top">
            <span>${p.num} / PROJECT</span>
            <span>↗</span>
          </div>

          <h3>${esc(p.n)}</h3>

          <p class="project-type">
            ${esc(p.type)}
          </p>

          <div class="project-description">
            ${paragraphs.map((paragraph) => `
              <p>${esc(paragraph)}</p>
            `).join("")}
          </div>

          <div class="stack">
            ${p.tags.map((tag) => `
              <span>${esc(tag)}</span>
            `).join("")}
          </div>

          <a
            href="${esc(p.readmePage)}"
            target="_blank"
            rel="noopener noreferrer"
            class="project-more"
          >
            ${copy[lang].readMore}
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
  // ORDENAÇÃO DE POSTS
  // ==========================================

  function getPostTimestamp(date) {
    const timestamp = Date.parse(`${date}T12:00:00`);

    // Datas inválidas ficam no final da lista.
    return Number.isNaN(timestamp) ? 0 : timestamp;
  }


  // ==========================================
  // ARTIGOS DO DEVLOG
  // ==========================================

  function renderPosts() {
    const q = $("#search").value.trim().toLowerCase();

    const list = DEVLOG_POSTS
      .filter((p) => {
        const title = p.title[lang] || "";
        const excerpt = p.excerpt[lang] || "";

        return (
          (cat === "all" || p.category === cat) &&
          [title, excerpt, p.category]
            .join(" ")
            .toLowerCase()
            .includes(q)
        );
      })

      // Mais recentes primeiro.
      .sort((a, b) => {
        return getPostTimestamp(b.date) -
               getPostTimestamp(a.date);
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
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          go();
        }
      });
    });
  }


  // ==========================================
  // LEITOR DE ARTIGOS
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

    // Textos que contêm HTML.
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

  // Exibe os cartões imediatamente com textos alternativos.
  renderProjects();

  // Busca os primeiros parágrafos dos READMEs.
  loadProjectDescriptions();

  // Inicializa artigos e filtros.
  renderFilters();
  renderPosts();

})();
