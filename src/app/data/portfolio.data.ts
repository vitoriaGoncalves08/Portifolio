import { PortfolioData } from '../models/portfolio.models';

/**
 * Todo o conteúdo do portfólio (dados do CV de Vitória Gonçalves Passos).
 * Campos { pt, en, es } são traduzidos; o resto é comum aos três idiomas.
 * Para editar textos, projetos, certificações etc., altere apenas este arquivo.
 */
export const DATA: PortfolioData = {
  i18n: {
    pt: {
      welcome: '// bem-vindo à minha jornada como desenvolvedora.',
      hero_role: 'Dev Full Stack',
      search_ph: 'Buscar por nome, descrição ou tag…', f_cat: 'Categoria', f_tech: 'Tecnologia', clear: 'Limpar filtros',
      no_results: 'Nenhum projeto encontrado. Tente outro termo.', found: 'projetos',
      statement: 'Transformo ideias complexas em sistemas simples, rápidos e prontos para crescer.',
      lp_title: 'Do papel ao vetor', lp_open: 'Ver como a logo nasceu', lp_close: 'Fechar', lp_play: 'animar', pb_k: '// sobre este portfólio', pb_text: 'Este site foi feito por mim do zero, do código ao visual, e a marca também. A logo junta as iniciais de Vitória Gonçalves Passos em uma peça só, com as letras se encaixando como as partes de um sistema bem construído. Desenhei à mão e vetorizei linha por linha.', lp_lead: 'A logo VGP foi desenhada do zero, linha por linha. Este é o histórico dela.', lp_anchors: 'pontos de âncora', lp_colors: 'cores', lp_vector: 'vetorial',
      cmd_projects: './projetos', cmd_certs: './certificados', svc_dir: 'servicos', svc_deliver: 'o que eu entrego', fx_explorer: 'Explorador', fx_preview: 'pré-visualização',
      about_tab_pro: 'Profissional', about_tab_me: 'Pessoal', about_cmd_pro: 'trabalho', about_cmd_me: 'vida-pessoal',
      expo_k: '// fora do expediente', expo_lead: 'O que faço quando fecho o editor, separado por temas, e o que cada um traz para o meu código.',
      expo_take: 'O que levo para o código', expo_tech: 'técnica', expo_photos: 'fotos', expo_close: 'Fechar',
      skip: 'Ir para o conteúdo', nav_about: 'Sobre', nav_skills: 'Skills', nav_projects: 'Projetos',
      nav_journey: 'Trajetória', nav_services: 'Serviços', nav_certs: 'Certificações', nav_testi: 'Depoimentos',
      nav_contact: 'Contato',
      theme_t: 'Tema', theme_light: 'Claro', theme_dark: 'Escuro', accent_t: 'Cor dos detalhes',
      accent_neutral: 'Grafite', accent_wine: 'Bordô', accent_brown: 'Marrom', accent_denim: 'Azul jeans', accent_purple: 'Roxo',
      role: 'Java · Spring Boot · Angular · React · Microsserviços',
      tagline: 'Construo microsserviços em Java e Spring Boot e interfaces em React, com arquitetura limpa e foco em qualidade.',
      cta_projects: 'Ver projetos', cta_cv: 'Baixar CV',
      about_pro_t: 'Profissional', about_hobby_t: 'Fora do código',
      about_pro: 'Sou desenvolvedora fullstack em São Paulo e construo software para ambientes onde errar custa caro. Hoje, como Consultora de Soluções na Capgemini, crio microsserviços em Java do zero e interfaces em Angular para um cliente do setor financeiro e de seguros. Na Muralis Tecnologia, cresci de estagiária a desenvolvedora fullstack e entreguei integrações em produção com bancos (Itaú e Banco do Brasil) e órgãos públicos (Receita Federal e Prefeitura de Guarulhos), da especificação à sustentação. Também atendo clientes como freelancer, com landing pages, protótipos no Figma e identidades visuais.',
      about_hobby: 'O que me recarrega quando fecho o editor.', hobby_hint: 'Passe o mouse (ou toque) nos cards para ver o que cada hobby traz para o meu trabalho.', hobby_gains: 'O que isso traz para o meu trabalho:',
      proj_wip: 'Em construção', certs_certifications: 'Certificações', tl_more: 'Saiba mais', tl_less: 'Ver menos', tl_featured: 'Experiência principal', tl_worked: 'Integrações em produção', skill_level: 'nível',
      langs_t: 'Idiomas',
      tl_work: 'Experiência', tl_edu: 'Educação', tl_all: 'Tudo', tl_cmd_all: 'main', tl_cmd_work: 'experiencia', tl_cmd_edu: 'educacao', more: 'Ver detalhes →', all: 'Todos',
      certs_badges: 'Badges', certs_courses: 'Certificados e cursos', badge_soon: 'Próxima badge',
      contact_lead: 'Tem um projeto, vaga ou dúvida? Me escreva.',
      f_name: 'Nome', f_email: 'E-mail', f_msg: 'Mensagem', f_send: 'Enviar',
      rights: 'Todos os direitos reservados.', top: 'Voltar ao topo ↑',
      chat_fab: 'Dúvidas?', chat_title: 'Assistente do portfólio', chat_ph: 'Digite sua dúvida…',
      // assistente "Dúvidas?" (respostas montadas a partir dos dados; {chaves} são preenchidas pelo motor)
      chat_typing: 'digitando…',
      ans_greet: 'Oi! 👋 Sou o assistente do portfólio da Vitória. Pergunte sobre projetos, experiência, tecnologias, certificações ou contato.',
      ans_thanks: 'Por nada! Se quiser falar direto com ela, os contatos estão no fim da página.',
      ans_who: 'Sou um assistente simples: respondo com base nas informações deste portfólio, direto no seu navegador, sem IA paga e sem guardar suas perguntas.',
      ans_help: 'Posso falar sobre projetos, experiência, formação, tecnologias, certificações, idiomas, hobbies, serviços e contato. Tente, por exemplo: "trabalha com Spring Boot?"',
      ans_project: '{title} ({cat}) — {desc}\nTecnologias: {tags}.',
      ans_projects: 'Ela tem {n} projetos no portfólio:\n{list}\nQuer saber de algum?',
      ans_tech_skill: 'Sim! {name} faz parte da stack dela, em {group}.',
      ans_tech_used: 'Aparece nos projetos: {projects}.',
      ans_tech_only: 'Ela usou {name} em: {projects}.',
      ans_skills: 'A stack dela:\n{list}',
      ans_unknown_tech: '{name} não aparece no portfólio dela. A stack principal é {stack}. Se for importante para você, vale perguntar direto.',
      ans_job: '{role} — {org} ({when}).\n{d}',
      ans_work: 'Experiência profissional:\n{list}',
      ans_edu_item: '{course} — {org} ({when}).\n{d}',
      ans_edu: 'Formação:\n{list}',
      ans_cert: '{title} — {org}, {date}.',
      ans_certs: 'Badges: {badges}.\nCertificados e cursos: {certs}.',
      ans_langs: 'Idiomas: {list}.',
      ans_hobbies: 'Fora do código: {list}.',
      ans_hobby: '{t}: {d}',
      ans_services: 'Serviços que ela oferece:\n{list}',
      ans_location: 'Ela mora em São Paulo, Brasil, e também trabalha de forma remota.',
      ans_avail: 'Ela atua como freelancer e está aberta a conversas sobre oportunidades. O melhor caminho é o contato:',
      ans_contact: 'Você pode falar com ela pelo LinkedIn, GitHub ou WhatsApp, ou pelo formulário de contato.',
      ans_cv: 'Aqui está o CV dela:',
      ans_guess: 'Acho que você quer saber sobre {label}:',
      ans_tie: 'Encontrei mais de um assunto parecido:',
      ans_closest: 'Não achei exatamente isso, mas estes assuntos parecem próximos:',
      ans_passage: 'Encontrei isto no portfólio:',
      ans_code: 'O código de {title} está no GitHub.',
      ans_no_code: '{title} ainda não tem link de código publicado.',
      ans_demo: 'A demo de {title} está online.',
      ans_no_demo: '{title} ainda não tem demo online.',
      ans_when: '{title}: {when}.',
      act_details: 'Ver detalhes', act_code: 'Ver código', act_demo: 'Abrir demo', act_cv: 'Baixar CV', act_contact: 'Ir para contato', act_section: 'Ver seção',
      fu_tech: 'Quais tecnologias?', fu_code: 'Tem o código?', fu_when: 'Quando foi?', fu_projects: 'Quais projetos ela tem?', fu_work: 'Onde ela trabalha?', fu_contact: 'Como falo com ela?',
      topic_location: 'localização', topic_avail: 'disponibilidade', topic_contact: 'contato',
      chat_hi: 'Oi! Posso responder sobre experiência, projetos e formação da Vitória.',
      chat_fallback: 'Não tenho certeza sobre isso. Use o formulário de contato e ela responderá pessoalmente.',
      m_problem: 'Problema', m_solution: 'Solução', m_arch: 'Arquitetura', m_challenges: 'Desafios', m_result: 'Resultado',
      m_demo: 'Ver demo', m_code: 'Código', cert_view: 'Ver credencial →'
    },
    en: {
      welcome: '// welcome to my journey as a developer.',
      hero_role: 'Full Stack Dev',
      search_ph: 'Search by name, description or tag…', f_cat: 'Category', f_tech: 'Technology', clear: 'Clear filters',
      no_results: 'No projects found. Try another term.', found: 'projects',
      statement: 'I turn complex ideas into simple, fast systems that are ready to grow.',
      lp_title: 'From paper to vector', lp_open: 'See how the logo was made', lp_close: 'Close', lp_play: 'play', pb_k: '// about this portfolio', pb_text: 'I built this site from scratch, from the code to the visuals, and the brand too. The logo combines the initials of Vitória Gonçalves Passos into a single piece, with the letters fitting together like the parts of a well-built system. I drew it by hand and vectorized it line by line.', lp_lead: 'The VGP logo was drawn from scratch, line by line. This is its history.', lp_anchors: 'anchor points', lp_colors: 'colors', lp_vector: 'vector',
      cmd_projects: './projects', cmd_certs: './certificates', svc_dir: 'services', svc_deliver: 'what I deliver', fx_explorer: 'Explorer', fx_preview: 'preview',
      about_tab_pro: 'Professional', about_tab_me: 'Personal', about_cmd_pro: 'work', about_cmd_me: 'personal-life',
      expo_k: '// off the clock', expo_lead: 'What I do when I close the editor, grouped by theme, and what each one brings to my code.',
      expo_take: 'What I bring to code', expo_tech: 'technique', expo_photos: 'photos', expo_close: 'Close',
      skip: 'Skip to content', nav_about: 'About', nav_skills: 'Skills', nav_projects: 'Projects',
      nav_journey: 'Journey', nav_services: 'Services', nav_certs: 'Certifications', nav_testi: 'Testimonials',
      nav_contact: 'Contact',
      theme_t: 'Theme', theme_light: 'Light', theme_dark: 'Dark', accent_t: 'Accent color',
      accent_neutral: 'Graphite', accent_wine: 'Burgundy', accent_brown: 'Brown', accent_denim: 'Denim blue', accent_purple: 'Purple',
      role: 'Java · Spring Boot · Angular · React · Microservices',
      tagline: 'I build Java and Spring Boot microservices and React interfaces, with clean architecture and a focus on quality.',
      cta_projects: 'View projects', cta_cv: 'Download CV',
      about_pro_t: 'Professional', about_hobby_t: 'Beyond code',
      about_pro: 'I’m a full stack developer based in São Paulo, building software for environments where mistakes are expensive. Today, as a Solutions Consultant at Capgemini, I build Java microservices from scratch and Angular interfaces for a client in the financial and insurance sector. At Muralis Tecnologia I grew from intern to full stack developer and shipped production integrations with banks (Itaú and Banco do Brasil) and public agencies (Receita Federal and the City of Guarulhos), from specification to ongoing support. I also take on freelance clients, with landing pages, Figma prototypes and visual identities.',
      about_hobby: 'What recharges me when I close the editor.', hobby_hint: 'Hover (or tap) the cards to see what each hobby brings to my work.', hobby_gains: 'What it brings to my work:',
      proj_wip: 'Under construction', certs_certifications: 'Certifications', tl_more: 'Learn more', tl_less: 'Show less', tl_featured: 'Main experience', tl_worked: 'Production integrations', skill_level: 'level',
      langs_t: 'Languages',
      tl_work: 'Experience', tl_edu: 'Education', tl_all: 'All', tl_cmd_all: 'main', tl_cmd_work: 'experience', tl_cmd_edu: 'education', more: 'See details →', all: 'All',
      certs_badges: 'Badges', certs_courses: 'Certificates & courses', badge_soon: 'Next badge',
      contact_lead: 'Got a project, a role or a question? Get in touch.',
      f_name: 'Name', f_email: 'E-mail', f_msg: 'Message', f_send: 'Send',
      rights: 'All rights reserved.', top: 'Back to top ↑',
      chat_fab: 'Questions?', chat_title: 'Portfolio assistant', chat_ph: 'Type your question…',
      // "Questions?" assistant (answers built from the data; {keys} are filled in by the engine)
      chat_typing: 'typing…',
      ans_greet: "Hi! 👋 I'm the assistant of Vitória's portfolio. Ask about projects, experience, technologies, certifications or contact.",
      ans_thanks: "You're welcome! If you want to talk to her directly, the contacts are at the end of the page.",
      ans_who: "I'm a simple assistant: I answer from the information in this portfolio, right in your browser, with no paid AI and without storing your questions.",
      ans_help: 'I can talk about projects, experience, education, technologies, certifications, languages, hobbies, services and contact. Try, for example: "does she work with Spring Boot?"',
      ans_project: '{title} ({cat}) — {desc}\nTechnologies: {tags}.',
      ans_projects: 'She has {n} projects in the portfolio:\n{list}\nWant to know about one of them?',
      ans_tech_skill: 'Yes! {name} is part of her stack, under {group}.',
      ans_tech_used: 'It shows up in: {projects}.',
      ans_tech_only: 'She used {name} in: {projects}.',
      ans_skills: 'Her stack:\n{list}',
      ans_unknown_tech: "{name} doesn't appear in her portfolio. Her main stack is {stack}. If it matters to you, it's worth asking her directly.",
      ans_job: '{role} — {org} ({when}).\n{d}',
      ans_work: 'Work experience:\n{list}',
      ans_edu_item: '{course} — {org} ({when}).\n{d}',
      ans_edu: 'Education:\n{list}',
      ans_cert: '{title} — {org}, {date}.',
      ans_certs: 'Badges: {badges}.\nCertificates and courses: {certs}.',
      ans_langs: 'Languages: {list}.',
      ans_hobbies: 'Beyond code: {list}.',
      ans_hobby: '{t}: {d}',
      ans_services: 'Services she offers:\n{list}',
      ans_location: 'She lives in São Paulo, Brazil, and also works remotely.',
      ans_avail: 'She freelances and is open to conversations about opportunities. The best way is the contact section:',
      ans_contact: 'You can reach her on LinkedIn, GitHub or WhatsApp, or through the contact form.',
      ans_cv: 'Here is her CV:',
      ans_guess: 'I think you want to know about {label}:',
      ans_tie: 'I found more than one similar topic:',
      ans_closest: "I couldn't find exactly that, but these topics look close:",
      ans_passage: 'I found this in the portfolio:',
      ans_code: 'The code for {title} is on GitHub.',
      ans_no_code: "{title} doesn't have a published code link yet.",
      ans_demo: 'The {title} demo is online.',
      ans_no_demo: "{title} doesn't have an online demo yet.",
      ans_when: '{title}: {when}.',
      act_details: 'See details', act_code: 'See code', act_demo: 'Open demo', act_cv: 'Download CV', act_contact: 'Go to contact', act_section: 'Go to section',
      fu_tech: 'Which technologies?', fu_code: 'Is there code?', fu_when: 'When was it?', fu_projects: 'What projects does she have?', fu_work: 'Where does she work?', fu_contact: 'How do I reach her?',
      topic_location: 'location', topic_avail: 'availability', topic_contact: 'contact',
      chat_hi: "Hi! I can answer about Vitória's experience, projects and education.",
      chat_fallback: "I'm not sure about that. Please use the contact form and she'll reply personally.",
      m_problem: 'Problem', m_solution: 'Solution', m_arch: 'Architecture', m_challenges: 'Challenges', m_result: 'Result',
      m_demo: 'Live demo', m_code: 'Source code', cert_view: 'View credential →'
    },
    es: {
      welcome: '// bienvenido a mi trayectoria como desarrolladora.',
      hero_role: 'Dev Full Stack',
      search_ph: 'Buscar por nombre, descripción o etiqueta…', f_cat: 'Categoría', f_tech: 'Tecnología', clear: 'Limpiar filtros',
      no_results: 'No se encontraron proyectos. Prueba con otro término.', found: 'proyectos',
      statement: 'Convierto ideas complejas en sistemas simples, rápidos y listos para crecer.',
      lp_title: 'Del papel al vector', lp_open: 'Ver cómo nació el logo', lp_close: 'Cerrar', lp_play: 'animar', pb_k: '// sobre este portafolio', pb_text: 'Hice este sitio desde cero, del código a lo visual, y la marca también. El logo une las iniciales de Vitória Gonçalves Passos en una sola pieza, con las letras encajando como las partes de un sistema bien construido. Lo dibujé a mano y lo vectoricé línea por línea.', lp_lead: 'El logo VGP fue dibujado desde cero, línea por línea. Este es su historial.', lp_anchors: 'puntos de anclaje', lp_colors: 'colores', lp_vector: 'vectorial',
      cmd_projects: './proyectos', cmd_certs: './certificados', svc_dir: 'servicios', svc_deliver: 'lo que entrego', fx_explorer: 'Explorador', fx_preview: 'vista previa',
      about_tab_pro: 'Profesional', about_tab_me: 'Personal', about_cmd_pro: 'trabajo', about_cmd_me: 'vida-personal',
      expo_k: '// fuera del horario', expo_lead: 'Lo que hago cuando cierro el editor, separado por temas, y lo que cada uno aporta a mi código.',
      expo_take: 'Lo que llevo al código', expo_tech: 'técnica', expo_photos: 'fotos', expo_close: 'Cerrar',
      skip: 'Ir al contenido', nav_about: 'Sobre mí', nav_skills: 'Skills', nav_projects: 'Proyectos',
      nav_journey: 'Trayectoria', nav_services: 'Servicios', nav_certs: 'Certificaciones', nav_testi: 'Testimonios',
      nav_contact: 'Contacto',
      theme_t: 'Tema', theme_light: 'Claro', theme_dark: 'Oscuro', accent_t: 'Color de detalles',
      accent_neutral: 'Grafito', accent_wine: 'Burdeos', accent_brown: 'Marrón', accent_denim: 'Azul vaquero', accent_purple: 'Morado',
      role: 'Java · Spring Boot · Angular · React · Microservicios',
      tagline: 'Construyo microservicios en Java y Spring Boot e interfaces en React, con arquitectura limpia y foco en la calidad.',
      cta_projects: 'Ver proyectos', cta_cv: 'Descargar CV',
      about_pro_t: 'Profesional', about_hobby_t: 'Fuera del código',
      about_pro: 'Soy desarrolladora fullstack en São Paulo y construyo software para entornos donde equivocarse sale caro. Hoy, como Consultora de Soluciones en Capgemini, creo microservicios en Java desde cero e interfaces en Angular para un cliente del sector financiero y de seguros. En Muralis Tecnologia pasé de pasante a desarrolladora fullstack y entregué integraciones en producción con bancos (Itaú y Banco do Brasil) y organismos públicos (Receita Federal y la Alcaldía de Guarulhos), desde la especificación hasta el soporte. También atiendo clientes como freelancer, con landing pages, prototipos en Figma e identidades visuales.',
      about_hobby: 'Lo que me recarga cuando cierro el editor.', hobby_hint: 'Pasa el mouse (o toca) las tarjetas para ver lo que cada hobby aporta a mi trabajo.', hobby_gains: 'Lo que aporta a mi trabajo:',
      proj_wip: 'En construcción', certs_certifications: 'Certificaciones', tl_more: 'Saber más', tl_less: 'Ver menos', tl_featured: 'Experiencia principal', tl_worked: 'Integraciones en producción', skill_level: 'nivel',
      langs_t: 'Idiomas',
      tl_work: 'Experiencia', tl_edu: 'Educación', tl_all: 'Todo', tl_cmd_all: 'main', tl_cmd_work: 'experiencia', tl_cmd_edu: 'educacion', more: 'Ver detalles →', all: 'Todos',
      certs_badges: 'Insignias', certs_courses: 'Certificados y cursos', badge_soon: 'Próxima insignia',
      contact_lead: '¿Tienes un proyecto, una vacante o una duda? Escríbeme.',
      f_name: 'Nombre', f_email: 'Correo', f_msg: 'Mensaje', f_send: 'Enviar',
      rights: 'Todos los derechos reservados.', top: 'Volver arriba ↑',
      chat_fab: '¿Dudas?', chat_title: 'Asistente del portafolio', chat_ph: 'Escribe tu duda…',
      // asistente "¿Dudas?" (respuestas armadas a partir de los datos; el motor completa las {claves})
      chat_typing: 'escribiendo…',
      ans_greet: '¡Hola! 👋 Soy el asistente del portafolio de Vitória. Pregunta sobre proyectos, experiencia, tecnologías, certificaciones o contacto.',
      ans_thanks: '¡De nada! Si quieres hablar directamente con ella, los contactos están al final de la página.',
      ans_who: 'Soy un asistente simple: respondo con la información de este portafolio, en tu navegador, sin IA de pago y sin guardar tus preguntas.',
      ans_help: 'Puedo hablar de proyectos, experiencia, formación, tecnologías, certificaciones, idiomas, hobbies, servicios y contacto. Prueba, por ejemplo: "¿trabaja con Spring Boot?"',
      ans_project: '{title} ({cat}) — {desc}\nTecnologías: {tags}.',
      ans_projects: 'Tiene {n} proyectos en el portafolio:\n{list}\n¿Quieres saber de alguno?',
      ans_tech_skill: '¡Sí! {name} es parte de su stack, en {group}.',
      ans_tech_used: 'Aparece en los proyectos: {projects}.',
      ans_tech_only: 'Usó {name} en: {projects}.',
      ans_skills: 'Su stack:\n{list}',
      ans_unknown_tech: '{name} no aparece en su portafolio. Su stack principal es {stack}. Si es importante para ti, vale la pena preguntarle directamente.',
      ans_job: '{role} — {org} ({when}).\n{d}',
      ans_work: 'Experiencia profesional:\n{list}',
      ans_edu_item: '{course} — {org} ({when}).\n{d}',
      ans_edu: 'Formación:\n{list}',
      ans_cert: '{title} — {org}, {date}.',
      ans_certs: 'Insignias: {badges}.\nCertificados y cursos: {certs}.',
      ans_langs: 'Idiomas: {list}.',
      ans_hobbies: 'Fuera del código: {list}.',
      ans_hobby: '{t}: {d}',
      ans_services: 'Servicios que ofrece:\n{list}',
      ans_location: 'Vive en São Paulo, Brasil, y también trabaja de forma remota.',
      ans_avail: 'Trabaja como freelancer y está abierta a conversar sobre oportunidades. El mejor camino es el contacto:',
      ans_contact: 'Puedes hablar con ella por LinkedIn, GitHub o WhatsApp, o por el formulario de contacto.',
      ans_cv: 'Aquí está su CV:',
      ans_guess: 'Creo que quieres saber sobre {label}:',
      ans_tie: 'Encontré más de un tema parecido:',
      ans_closest: 'No encontré exactamente eso, pero estos temas parecen cercanos:',
      ans_passage: 'Encontré esto en el portafolio:',
      ans_code: 'El código de {title} está en GitHub.',
      ans_no_code: '{title} todavía no tiene un enlace de código publicado.',
      ans_demo: 'La demo de {title} está online.',
      ans_no_demo: '{title} todavía no tiene demo online.',
      ans_when: '{title}: {when}.',
      act_details: 'Ver detalles', act_code: 'Ver código', act_demo: 'Abrir demo', act_cv: 'Descargar CV', act_contact: 'Ir a contacto', act_section: 'Ver sección',
      fu_tech: '¿Qué tecnologías?', fu_code: '¿Tiene el código?', fu_when: '¿Cuándo fue?', fu_projects: '¿Qué proyectos tiene?', fu_work: '¿Dónde trabaja?', fu_contact: '¿Cómo hablo con ella?',
      topic_location: 'ubicación', topic_avail: 'disponibilidad', topic_contact: 'contacto',
      chat_hi: '¡Hola! Puedo responder sobre la experiencia, los proyectos y la formación de Vitória.',
      chat_fallback: 'No estoy segura de eso. Usa el formulario de contacto y ella te responderá personalmente.',
      m_problem: 'Problema', m_solution: 'Solución', m_arch: 'Arquitectura', m_challenges: 'Desafíos', m_result: 'Resultado',
      m_demo: 'Ver demo', m_code: 'Código', cert_view: 'Ver credencial →'
    }
  },

  /* CV para download conforme o idioma. Se o arquivo de um idioma não existir, baixa o em português. */
  cv: { pt: 'assets/cv-pt.pdf', en: 'assets/cv-en.pdf', es: 'assets/cv-es.pdf' },

  stats: [
    { n: '4+', l: { pt: 'anos entregando software em produção', en: 'years shipping software to production', es: 'años entregando software en producción' } },
    { n: '8+', l: { pt: 'cursos e certificações', en: 'courses and certifications', es: 'cursos y certificaciones' } }
  ],
  languages: [
    { pt: 'Português — nativo', en: 'Portuguese — native', es: 'Portugués — nativo' },
    { pt: 'Inglês — B2 (New York Institute of Technology · ELS)', en: 'English — B2 (New York Institute of Technology · ELS)', es: 'Inglés — B2 (New York Institute of Technology · ELS)' },
    { pt: 'Espanhol — A2', en: 'Spanish — A2', es: 'Español — A2' }
  ],

  /* Hobbies: cada um vira um livro na estante do Sobre.
     t = título na lombada · d = frase mostrada ao passar o mouse ou tocar */
  /* "Fora do código": cada hobby vira um quadro da galeria na aba Pessoal (fotos em public/assets/personal) */
  hobbies: [
    {
      t: { pt: 'Exposições', en: 'Exhibitions', es: 'Exposiciones' },
      tech: { pt: 'museus e mostras imersivas', en: 'museums and immersive shows', es: 'museos y muestras inmersivas' },
      d: { pt: 'De mostras imersivas, como a do Van Gogh, a museus de história natural e de cultura japonesa: é onde recarrego a criatividade e o repertório visual.', en: 'From immersive shows, like the Van Gogh one, to natural history and Japanese culture museums: this is where I recharge my creativity and visual references.', es: 'De muestras inmersivas, como la de Van Gogh, a museos de historia natural y de cultura japonesa: es donde recargo la creatividad y el repertorio visual.' },
      gains: [
        { pt: 'Repertório visual', en: 'Visual references', es: 'Repertorio visual' },
        { pt: 'Criatividade', en: 'Creativity', es: 'Creatividad' }
      ],
      photos: ['assets/personal/exposicao-van-gogh.webp', 'assets/personal/museu-dinossauro.webp', 'assets/personal/museu-gorila.webp', 'assets/personal/exposicao-samurai.webp']
    },
    {
      t: { pt: 'Arte e cerâmica', en: 'Art & ceramics', es: 'Arte y cerámica' },
      tech: { pt: 'argila, tinta acrílica, lápis de cor e caneta digital', en: 'clay, acrylic paint, colored pencils and digital pen', es: 'arcilla, pintura acrílica, lápices de colores y lápiz digital' },
      d: { pt: 'Modelar peças à mão e desenhar, do papel ao tablet, treina o olhar para proporção, luz e composição, e a paciência de refazer até ficar bom.', en: 'Hand-building pieces and drawing, from paper to tablet, trains my eye for proportion, light and composition, and the patience to redo it until it is right.', es: 'Modelar piezas a mano y dibujar, del papel a la tableta, entrena la mirada para la proporción, la luz y la composición, y la paciencia de rehacer hasta que quede bien.' },
      gains: [
        { pt: 'Paciência', en: 'Patience', es: 'Paciencia' },
        { pt: 'Olhar de design', en: 'Design eye', es: 'Ojo de diseño' },
        { pt: 'Melhorar a cada versão', en: 'Improving with every version', es: 'Mejorar con cada versión' }
      ],
      photos: ['assets/personal/ceramica-pratos.webp', 'assets/personal/desenhos.webp', 'assets/personal/ceramica-paleta-controle.webp', 'assets/personal/ceramica-tentaculo.webp']
    },
    {
      t: { pt: 'Livros', en: 'Books', es: 'Libros' },
      tech: { pt: 'Clarice, Kafka, Hawking e Susan Cain', en: 'Clarice, Kafka, Hawking and Susan Cain', es: 'Clarice, Kafka, Hawking y Susan Cain' },
      d: { pt: 'Ler mantém o aprendizado contínuo e melhora a forma como me comunico.', en: 'Reading keeps me learning and improves the way I communicate.', es: 'Leer mantiene el aprendizaje continuo y mejora la forma en que me comunico.' },
      gains: [
        { pt: 'Aprendizado contínuo', en: 'Continuous learning', es: 'Aprendizaje continuo' },
        { pt: 'Comunicação', en: 'Communication', es: 'Comunicación' },
        { pt: 'Criatividade', en: 'Creativity', es: 'Creatividad' }
      ],
      photos: ['assets/personal/livro-hawking.webp', 'assets/personal/livro-hora-da-estrela.webp', 'assets/personal/livro-metamorfose.webp', 'assets/personal/livro-o-poder-dos-quietos.webp']
    },
    {
      t: { pt: 'Movimento', en: 'Movement', es: 'Movimiento' },
      tech: { pt: 'academia, corrida e pilates', en: 'gym, running and pilates', es: 'gimnasio, carrera y pilates' },
      d: { pt: 'Academia, corrida e pilates me ensinam disciplina e constância, até nas semanas difíceis. Na estante, uma medalha do Ayrton Senna Racing Day, em Interlagos.', en: 'Gym, running and pilates teach me discipline and consistency, even in tough weeks. On the shelf, a medal from the Ayrton Senna Racing Day, at Interlagos.', es: 'Gimnasio, carrera y pilates me enseñan disciplina y constancia, incluso en las semanas difíciles. En el estante, una medalla del Ayrton Senna Racing Day, en Interlagos.' },
      gains: [
        { pt: 'Disciplina', en: 'Discipline', es: 'Disciplina' },
        { pt: 'Constância', en: 'Consistency', es: 'Constancia' },
        { pt: 'Foco em metas', en: 'Goal focus', es: 'Enfoque en metas' }
      ],
      photos: ['assets/personal/corrida.webp', 'assets/personal/medalha-senna-racing-day.webp', 'assets/personal/academia.webp', 'assets/personal/pilates.webp']
    },
    {
      t: { pt: 'Jogos', en: 'Games', es: 'Videojuegos' },
      tech: { pt: 'PS5 e PC', en: 'PS5 and PC', es: 'PS5 y PC' },
      d: { pt: 'Jogar exercita estratégia, resolução de problemas e trabalho em equipe.', en: 'Gaming exercises strategy, problem solving and teamwork.', es: 'Jugar ejercita la estrategia, la resolución de problemas y el trabajo en equipo.' },
      gains: [
        { pt: 'Resolução de problemas', en: 'Problem solving', es: 'Resolución de problemas' },
        { pt: 'Pensamento estratégico', en: 'Strategic thinking', es: 'Pensamiento estratégico' },
        { pt: 'Trabalho em equipe', en: 'Teamwork', es: 'Trabajo en equipo' }
      ],
      photos: ['assets/personal/jogo-the-last-of-us.webp', 'assets/personal/jogo-the-last-of-us-2.webp', 'assets/personal/jogo-cyberpunk.webp', 'assets/personal/jogo-pc.webp']
    },
    {
      t: { pt: 'Cinema', en: 'Movies', es: 'Cine' },
      tech: { pt: 'estreias na tela grande', en: 'premieres on the big screen', es: 'estrenos en la pantalla grande' },
      d: { pt: 'Ver filmes na tela grande é como eu desligo de verdade, e boas histórias mostram como cada detalhe de imagem e som constrói uma experiência.', en: 'Watching movies on the big screen is how I truly switch off, and good stories show how every detail of image and sound builds an experience.', es: 'Ver películas en la pantalla grande es como desconecto de verdad, y las buenas historias muestran cómo cada detalle de imagen y sonido construye una experiencia.' },
      gains: [
        { pt: 'Narrativa', en: 'Storytelling', es: 'Narrativa' },
        { pt: 'Foco na experiência', en: 'Experience focus', es: 'Enfoque en la experiencia' },
        { pt: 'Atenção aos detalhes', en: 'Attention to detail', es: 'Atención a los detalles' }
      ],
      photos: ['assets/personal/cinema-x-men.webp', 'assets/personal/cinema-jogos-vorazes.webp', 'assets/personal/cinema-epico.webp', 'assets/personal/cinema-deserto.webp']
    }
  ],

  /* Títulos dos grupos ficam iguais nos três idiomas (não são traduzidos). */
  skills: [
    { t: 'Linguagens', items: ['Java', 'JavaScript', 'TypeScript', 'Node.js', 'Python'] },
    { t: 'Front-end', items: ['Angular', 'React.js', 'HTML/CSS', 'SASS', 'Material UI'] },
    { t: 'Back-end', items: ['Spring Boot', 'Hibernate', 'REST', 'CI/CD'] },
    { t: 'Banco de dados', items: ['MySQL', 'SQL Server', 'PostgreSQL'] },
    { t: 'Ferramentas', items: ['Git', 'Figma', 'Scrum', 'DevOps'] }
  ],

  /* Nível de cada skill, de 0 a 10: pinta essa fração da tag com o tom mais escuro da cor escolhida.
     Ex.: 5 = metade da tag. Skill sem número fica sem preenchimento. */
  skillLevels: {
    'Java': 9, 'JavaScript': 7, 'TypeScript': 7, 'Node.js': 6, 'Python': 6,
    'Angular': 8, 'React.js': 8, 'HTML/CSS': 9, 'SASS': 6, 'Material UI': 7,
    'Spring Boot': 9, 'Hibernate': 7, 'REST': 9, 'CI/CD': 6,
    'MySQL': 8, 'SQL Server': 7, 'PostgreSQL': 8,
    'Git': 8, 'Figma': 8, 'Scrum': 8, 'DevOps': 6
  },

  /* Tecnologias que aparecem no filtro de projetos (as demais continuam nos cards). */
  projectFilterTags: ['Java', 'Spring Boot', 'React.js', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Python', 'PostgreSQL', 'MySQL', 'Figma'],

  projects: [
    {
      tone: ['#7c5cf0', '#24185c', '#c4b5ff'], id: 'bewear', title: 'E-commerce Bewear', img: 'assets/projects/bewear.svg',
      tags: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Drizzle ORM', 'Stripe'],
      cat: 'Full Stack', emoji: '🛒',
      desc: {
        pt: 'Loja virtual completa em Next.js: catálogo, busca e filtros, carrinho, checkout com Stripe e tema claro/escuro.',
        en: 'Full-featured online store in Next.js: catalog, search and filters, cart, Stripe checkout and light/dark mode.',
        es: 'Tienda online completa en Next.js: catálogo, búsqueda y filtros, carrito, checkout con Stripe y modo claro/oscuro.'
      },
      problem: {
        pt: 'Construir uma loja virtual de ponta a ponta, da vitrine de produtos ao pagamento, rápida e funcionando bem em qualquer dispositivo.',
        en: 'Build an end-to-end online store, from the product showcase to payment, fast and working well on any device.',
        es: 'Construir una tienda online de punta a punta, desde la vitrina de productos hasta el pago, rápida y que funcione bien en cualquier dispositivo.'
      },
      solution: {
        pt: 'Next.js 13+ com App Router e React 19, listagem e detalhes de produtos, busca e filtros, carrinho de compras, checkout seguro com Stripe, autenticação com Better Auth e formulários validados com React Hook Form + Zod.',
        en: 'Next.js 13+ with the App Router and React 19, product listing and details, search and filters, shopping cart, secure Stripe checkout, Better Auth authentication and forms validated with React Hook Form + Zod.',
        es: 'Next.js 13+ con App Router y React 19, listado y detalle de productos, búsqueda y filtros, carrito de compras, checkout seguro con Stripe, autenticación con Better Auth y formularios validados con React Hook Form + Zod.'
      },
      arch: {
        pt: 'Front-end em Next.js (App Router), Tailwind CSS e componentes Radix UI; dados com TanStack Query; back-end com API Routes do Next.js, Drizzle ORM e PostgreSQL; pagamentos pelo Stripe.',
        en: 'Next.js (App Router) front-end with Tailwind CSS and Radix UI components; data with TanStack Query; back-end with Next.js API Routes, Drizzle ORM and PostgreSQL; payments through Stripe.',
        es: 'Front-end en Next.js (App Router), Tailwind CSS y componentes Radix UI; datos con TanStack Query; back-end con API Routes de Next.js, Drizzle ORM y PostgreSQL; pagos con Stripe.'
      },
      challenges: {
        pt: 'Integrar o pagamento com o Stripe de forma segura, manter o carrinho e os dados sincronizados em tempo real e validar os formulários do checkout.',
        en: 'Integrating Stripe payments securely, keeping the cart and data in sync in real time and validating the checkout forms.',
        es: 'Integrar el pago con Stripe de forma segura, mantener el carrito y los datos sincronizados en tiempo real y validar los formularios del checkout.'
      },
      result: {
        pt: 'Uma loja completa e responsiva, com carregamento rápido, tema claro/escuro e código organizado com ESLint, Prettier e Husky.',
        en: 'A complete, responsive store with fast page loads, light/dark mode and code kept tidy with ESLint, Prettier and Husky.',
        es: 'Una tienda completa y responsiva, con carga rápida, modo claro/oscuro y código organizado con ESLint, Prettier y Husky.'
      },
      code: 'https://github.com/vitoriaGoncalves08/E-commerce-Bewear', demo: ''
    },
    {
      tone: ['#2a303f', '#0b0d12', '#f09242'], id: 'sorria-acene', title: 'Sorria e Acene', img: 'assets/projects/sorria-acene-capa.webp',
      imgs: ['assets/projects/sorria-acene.webp'],
      tags: ['JavaScript', 'Python', 'MediaPipe', 'scikit-learn', 'Chrome Extension'],
      cat: 'Full Stack', emoji: '🐧',
      desc: {
        pt: 'Extensão do Chrome que reconhece o alfabeto de Libras pela webcam, em tempo real e 100% no navegador. Você faz a letra com a mão e sorri para confirmar.',
        en: 'Chrome extension that recognizes the Brazilian Sign Language (Libras) alphabet through the webcam, in real time and 100% in the browser. You sign the letter and smile to confirm.',
        es: 'Extensión de Chrome que reconoce el alfabeto de Libras (lengua de señas brasileña) por la webcam, en tiempo real y 100% en el navegador. Haces la letra con la mano y sonríes para confirmar.'
      },
      problem: {
        pt: 'Reconhecer as letras de Libras em tempo real sem enviar nenhum quadro de vídeo para servidor, incluindo as 5 letras que têm movimento (H, J, K, X e Z), e confirmar a letra sem tirar a mão da posição.',
        en: 'Recognize Libras letters in real time without sending any video frame to a server, including the 5 letters that involve movement (H, J, K, X and Z), and confirm the letter without moving the hand.',
        es: 'Reconocer las letras de Libras en tiempo real sin enviar ningún cuadro de video a un servidor, incluidas las 5 letras con movimiento (H, J, K, X y Z), y confirmar la letra sin mover la mano.'
      },
      solution: {
        pt: 'O MediaPipe extrai os 21 pontos da mão; dois classificadores (redes MLP) decidem a letra, um para poses paradas e outro para gestos com movimento. A confirmação é pelo sorriso, lido dos blendshapes do rosto, e a letra é falada em voz alta e entra na palavra soletrada.',
        en: 'MediaPipe extracts the 21 hand landmarks; two classifiers (MLP networks) decide the letter, one for static poses and another for movement gestures. Confirmation comes from a smile, read from the face blendshapes, and the letter is spoken aloud and added to the spelled word.',
        es: 'MediaPipe extrae los 21 puntos de la mano; dos clasificadores (redes MLP) deciden la letra, uno para poses estáticas y otro para gestos con movimiento. La confirmación es con una sonrisa, leída de los blendshapes del rostro, y la letra se dice en voz alta y entra en la palabra deletreada.'
      },
      arch: {
        pt: 'Extensão Manifest V3 com MediaPipe Tasks Vision rodando em WASM local; modelos treinados em Python com scikit-learn e exportados como JSON; inferência em JavaScript puro, sem backend e sem telemetria.',
        en: 'Manifest V3 extension with MediaPipe Tasks Vision running locally in WASM; models trained in Python with scikit-learn and exported as JSON; inference in plain JavaScript, with no backend and no telemetry.',
        es: 'Extensión Manifest V3 con MediaPipe Tasks Vision ejecutándose en WASM local; modelos entrenados en Python con scikit-learn y exportados como JSON; inferencia en JavaScript puro, sin backend y sin telemetría.'
      },
      challenges: {
        pt: 'Separar pose de gesto medindo pulso e dedos em "tamanhos de mão por segundo", impedir que o fim de um gesto vire outra letra, manter idênticas as 60 características do gesto em Python e JavaScript (com teste de paridade) e normalizar a taxa de quadros da câmera.',
        en: 'Telling poses from gestures by measuring wrist and fingers in "hand sizes per second", stopping the end of a gesture from turning into another letter, keeping the 60 gesture features identical in Python and JavaScript (with a parity test) and normalizing the camera frame rate.',
        es: 'Separar pose de gesto midiendo muñeca y dedos en "tamaños de mano por segundo", evitar que el final de un gesto se convierta en otra letra, mantener idénticas las 60 características del gesto en Python y JavaScript (con prueba de paridad) y normalizar la tasa de cuadros de la cámara.'
      },
      result: {
        pt: 'Alfabeto completo mapeado, com cerca de 99% de acurácia nas letras paradas e 87% nas de movimento (medidas na mesma sessão de gravação), soletração de palavras, fala em pt-BR e testes automatizados. Nenhuma imagem sai da máquina.',
        en: 'Full alphabet mapped, with about 99% accuracy on static letters and 87% on movement letters (measured on the same recording session), word spelling, pt-BR speech and automated tests. No image ever leaves the machine.',
        es: 'Alfabeto completo mapeado, con cerca de 99% de precisión en las letras estáticas y 87% en las de movimiento (medidas en la misma sesión de grabación), deletreo de palabras, voz en pt-BR y pruebas automatizadas. Ninguna imagen sale de la máquina.'
      },
      code: 'https://github.com/vitoriaGoncalves08/Sorria-Acene', demo: 'https://lnkd.in/p/dejXym6R'
    },
    {
      tone: ['#4f86ff', '#132f8c', '#9cc6ff'], id: 'futurize', title: 'Futurize', img: 'assets/projects/futurize-home.webp',
      imgs: ['assets/projects/futurize.webp', 'assets/projects/futurize-trabalhos.webp', 'assets/projects/futurize-casos-de-uso.webp', 'assets/projects/futurize-classes.webp', 'assets/projects/futurize-logico.webp'],
      tags: ['Java', 'Spring Boot', 'React.js', 'MySQL', 'Material UI', 'JWT'],
      cat: 'Full Stack', emoji: '📋',
      desc: {
        pt: 'Plataforma de gestão de trabalhos em equipe com quadro Kanban, alocação de integrantes, cronômetro das atividades e dashboards de desempenho.',
        en: 'Team project management platform with a Kanban board, member allocation, activity timers and performance dashboards.',
        es: 'Plataforma de gestión de trabajos en equipo con tablero Kanban, asignación de integrantes, cronómetro de actividades y dashboards de rendimiento.'
      },
      problem: {
        pt: 'Grupos de trabalho acadêmico precisavam organizar tarefas, responsáveis e prazos num só lugar e enxergar o andamento de cada integrante.',
        en: 'Academic project groups needed to organize tasks, owners and deadlines in one place and see how each member was doing.',
        es: 'Los grupos de trabajos académicos necesitaban organizar tareas, responsables y plazos en un solo lugar y ver el avance de cada integrante.'
      },
      solution: {
        pt: 'Quem cria o trabalho vira o gestor e aloca os integrantes; as atividades têm prioridade, dificuldade, responsável, comentários e cronômetro, e andam por um Kanban (Backlog → Sprint → Development → Test). Dashboards pessoais e do projeto mostram o desempenho.',
        en: 'Whoever creates the project becomes its manager and allocates members; activities have priority, difficulty, owner, comments and a timer, and move across a Kanban (Backlog → Sprint → Development → Test). Personal and project dashboards show performance.',
        es: 'Quien crea el trabajo se convierte en el gestor y asigna a los integrantes; las actividades tienen prioridad, dificultad, responsable, comentarios y cronómetro, y avanzan por un Kanban (Backlog → Sprint → Development → Test). Dashboards personales y del proyecto muestran el rendimiento.'
      },
      arch: {
        pt: 'API REST em Java 17 com Spring Boot 3, Spring Data JPA, Spring Security com JWT e MySQL versionado pelo Flyway; front-end em React com Vite, Material UI, gráficos com Recharts e arrastar e soltar no Kanban.',
        en: 'REST API in Java 17 with Spring Boot 3, Spring Data JPA, Spring Security with JWT and MySQL versioned with Flyway; React front-end with Vite, Material UI, Recharts charts and drag and drop on the Kanban.',
        es: 'API REST en Java 17 con Spring Boot 3, Spring Data JPA, Spring Security con JWT y MySQL versionado con Flyway; front-end en React con Vite, Material UI, gráficos con Recharts y arrastrar y soltar en el Kanban.'
      },
      challenges: {
        pt: 'Garantir que só os integrantes vejam os dados do trabalho e só o gestor o altere, calcular as métricas dos dashboards (atividades refeitas, não iniciadas, concluídas por integrante) e manter o Kanban sincronizado.',
        en: 'Ensuring only members see a project\'s data and only the manager can change it, computing dashboard metrics (reworked, not started and completed activities per member) and keeping the Kanban in sync.',
        es: 'Garantizar que solo los integrantes vean los datos del trabajo y solo el gestor lo modifique, calcular las métricas de los dashboards (actividades rehechas, no iniciadas, completadas por integrante) y mantener el Kanban sincronizado.'
      },
      result: {
        pt: 'Sistema completo desenvolvido em equipe, com modelagem documentada (casos de uso, classes, lógico e sequência) e requisitos funcionais e não funcionais para web e mobile.',
        en: 'Complete system built as a team, with documented modeling (use cases, classes, logical and sequence diagrams) and functional and non-functional requirements for web and mobile.',
        es: 'Sistema completo desarrollado en equipo, con modelado documentado (casos de uso, clases, lógico y secuencia) y requisitos funcionales y no funcionales para web y móvil.'
      },
      code: 'https://github.com/vitoriaGoncalves08/Futurize', demo: ''
    },
    {
      tone: ['#f29bbd', '#7a2c4d', '#ffd1e1'], id: 'fatima-bolos', title: 'Fátima Bolos', img: 'assets/projects/fatima-bolos-home.webp',
      imgs: ['assets/projects/fatima-bolos.webp'],
      tags: ['React.js', 'TypeScript', 'Vite', 'Material UI', 'Framer Motion'],
      cat: 'Front-end', emoji: '🎂',
      desc: {
        pt: 'Site de uma confeitaria com catálogo de bolos, salgados e tortas, carrinho e encomenda enviada direto pelo WhatsApp.',
        en: 'Website for a bakery with a catalog of cakes, savory snacks and pies, a cart and orders sent straight to WhatsApp.',
        es: 'Sitio de una pastelería con catálogo de pasteles, bocadillos y tartas, carrito y pedidos enviados directo por WhatsApp.'
      },
      problem: {
        pt: 'A confeitaria recebia pedidos só por conversa no WhatsApp, sem um lugar para mostrar os produtos, tamanhos e sabores.',
        en: 'The bakery took orders only through WhatsApp chats, with no place to show its products, sizes and flavors.',
        es: 'La pastelería recibía pedidos solo por WhatsApp, sin un lugar para mostrar sus productos, tamaños y sabores.'
      },
      solution: {
        pt: 'Site com seções Sobre nós, Produtos (com categorias como Festa, Salgados e Tortas), formulário de encomenda, dúvidas frequentes e contato. Os itens vão para um carrinho e o pedido é montado e enviado como mensagem no WhatsApp.',
        en: 'Website with About, Products (with categories such as Party, Savory and Pies), an order form, FAQ and contact sections. Items go to a cart and the order is built and sent as a WhatsApp message.',
        es: 'Sitio con secciones Sobre nosotros, Productos (con categorías como Fiesta, Salados y Tartas), formulario de pedido, preguntas frecuentes y contacto. Los productos van a un carrito y el pedido se arma y se envía como mensaje de WhatsApp.'
      },
      arch: {
        pt: 'React 19 com TypeScript e Vite, componentes organizados em Atomic Design (átomos, moléculas, organismos e templates), Material UI e animações com Framer Motion e animate.css.',
        en: 'React 19 with TypeScript and Vite, components organized with Atomic Design (atoms, molecules, organisms and templates), Material UI and animations with Framer Motion and animate.css.',
        es: 'React 19 con TypeScript y Vite, componentes organizados con Atomic Design (átomos, moléculas, organismos y plantillas), Material UI y animaciones con Framer Motion y animate.css.'
      },
      challenges: {
        pt: 'Montar a mensagem do pedido com os itens do carrinho e os dados da encomenda de forma legível no WhatsApp, e deixar o catálogo bonito e leve em qualquer tela.',
        en: 'Building the order message from the cart items and order details in a readable way on WhatsApp, and keeping the catalog beautiful and light on any screen.',
        es: 'Armar el mensaje del pedido con los productos del carrito y los datos del pedido de forma legible en WhatsApp, y mantener el catálogo bonito y liviano en cualquier pantalla.'
      },
      result: {
        pt: 'Uma vitrine online com a identidade da marca, que facilita o pedido para o cliente e organiza as encomendas para a confeitaria.',
        en: 'An online showcase with the brand identity that makes ordering easier for customers and organizes orders for the bakery.',
        es: 'Una vitrina online con la identidad de la marca, que facilita el pedido al cliente y organiza los encargos de la pastelería.'
      },
      code: 'https://github.com/vitoriaGoncalves08/FatimaBolos', demo: ''
    },
    {
      tone: ['#15a3aa', '#05363a', '#7fe0e4'], id: 'farma-co', title: 'Farma.co', img: 'assets/projects/farma-co-splash.webp',
      imgs: ['assets/projects/farma-co.webp', 'assets/projects/farma-co-cadastros.webp', 'assets/projects/farma-co-catalogo.webp'],
      tags: ['Figma', 'UX/UI', 'Mobile'],
      cat: 'UX/UI', emoji: '💊',
      desc: {
        pt: 'Protótipo de aplicativo de farmácia: catálogo, carrinho, pagamento, envio de receita e acompanhamento da entrega.',
        en: 'Pharmacy app prototype: catalog, cart, payment, prescription upload and delivery tracking.',
        es: 'Prototipo de aplicación de farmacia: catálogo, carrito, pago, envío de receta y seguimiento de la entrega.'
      },
      problem: {
        pt: 'Comprar medicamentos pelo celular, incluindo os que exigem receita, e saber em que etapa está a entrega.',
        en: 'Buying medicines on the phone, including prescription ones, and knowing which stage the delivery is in.',
        es: 'Comprar medicamentos por el celular, incluidos los que requieren receta, y saber en qué etapa está la entrega.'
      },
      solution: {
        pt: 'Fluxo completo desenhado no Figma: splash, cadastro e login; catálogo com busca e categorias; página do produto; carrinho; pagamento (cartão, Pix ou boleto); envio da receita pelo WhatsApp; endereço; rota e status da entrega; e histórico de pedidos.',
        en: 'Complete flow designed in Figma: splash, sign-up and login; catalog with search and categories; product page; cart; payment (card, Pix or bank slip); prescription upload via WhatsApp; address; delivery route and status; and order history.',
        es: 'Flujo completo diseñado en Figma: splash, registro e inicio de sesión; catálogo con búsqueda y categorías; página del producto; carrito; pago (tarjeta, Pix o boleto); envío de la receta por WhatsApp; dirección; ruta y estado de la entrega; e historial de pedidos.'
      },
      arch: {
        pt: 'Protótipo navegável no Figma, dividido em Cadastros (incluindo a área do administrador, que adiciona produtos e valida pedidos) e Catálogo, com barra de navegação inferior fixa.',
        en: 'Clickable Figma prototype, split into Sign-up (including the admin area, which adds products and validates orders) and Catalog, with a fixed bottom navigation bar.',
        es: 'Prototipo navegable en Figma, dividido en Registro (incluida el área del administrador, que agrega productos y valida pedidos) y Catálogo, con barra de navegación inferior fija.'
      },
      challenges: {
        pt: 'Tratar a compra de remédios com receita sem travar o fluxo e mostrar o andamento da entrega de forma clara, da receita enviada ao pedido entregue.',
        en: 'Handling prescription purchases without blocking the flow and showing delivery progress clearly, from prescription sent to order delivered.',
        es: 'Manejar la compra de medicamentos con receta sin trabar el flujo y mostrar el avance de la entrega con claridad, desde la receta enviada hasta el pedido entregado.'
      },
      result: {
        pt: 'Um protótipo completo, com identidade visual em verde-petróleo, pronto para guiar o desenvolvimento do aplicativo.',
        en: 'A complete prototype with a teal visual identity, ready to guide the app development.',
        es: 'Un prototipo completo, con identidad visual en verde petróleo, listo para guiar el desarrollo de la aplicación.'
      },
      code: '', demo: ''
    },
    {
      id: 'saga', title: 'Microservice SAGA Orquestrado', art: 'saga', tags: ['Java', 'Spring Boot', 'Kafka', 'Docker'],
      cat: 'Back-end', emoji: '🧩',
      desc: { pt: 'Sistema de microsserviços com padrão SAGA orquestrado.', en: 'Microservices system using the orchestrated SAGA pattern.', es: 'Sistema de microservicios con el patrón SAGA orquestado.' },
      problem: { pt: 'Garantir consistência entre serviços sem transação distribuída.', en: 'Ensure consistency across services without distributed transactions.', es: 'Garantizar la consistencia entre servicios sin transacciones distribuidas.' },
      solution: { pt: 'Orquestrador central com eventos no Kafka e compensações.', en: 'Central orchestrator with Kafka events and compensating actions.', es: 'Orquestador central con eventos en Kafka y compensaciones.' },
      arch: { pt: 'Order → Orchestrator → Product/Payment/Inventory via Kafka.', en: 'Order → Orchestrator → Product/Payment/Inventory via Kafka.', es: 'Order → Orchestrator → Product/Payment/Inventory vía Kafka.' },
      challenges: { pt: 'Idempotência, ordenação de eventos e rollback.', en: 'Idempotency, event ordering and rollback.', es: 'Idempotencia, orden de eventos y rollback.' },
      result: { pt: 'Fluxo resiliente com rastreabilidade ponta a ponta.', en: 'Resilient flow with end-to-end traceability.', es: 'Flujo resiliente con trazabilidad de punta a punta.' },
      code: 'https://github.com/vitoriaGoncalves08/microservice-saga-orquestrado', demo: ''
    },
    {
      id: 'passeios', title: 'Passeios App', status: 'wip', art: 'route', tags: ['Angular', 'TypeScript'],
      cat: 'Front-end', emoji: '🗺️',
      desc: { pt: 'Aplicação Angular para gestão de passeios.', en: 'Angular app for managing tours.', es: 'Aplicación Angular para la gestión de paseos.' },
      problem: { pt: 'Descreva o problema.', en: 'Describe the problem.', es: 'Describe el problema.' },
      solution: { pt: 'Descreva a solução.', en: 'Describe the solution.', es: 'Describe la solución.' },
      arch: { pt: 'Descreva a arquitetura.', en: 'Describe the architecture.', es: 'Describe la arquitectura.' },
      challenges: { pt: 'Descreva os desafios.', en: 'Describe the challenges.', es: 'Describe los desafíos.' },
      result: { pt: 'Descreva o resultado.', en: 'Describe the result.', es: 'Describe el resultado.' },
      code: 'https://github.com/vitoriaGoncalves08/Passeios-App', demo: ''
    },
    {
      id: 'mfe', title: 'Micro-frontends Vendas', art: 'mfe', tags: ['Angular', 'Module Federation', 'Micro-frontends'],
      cat: 'Front-end', emoji: '🧱',
      desc: { pt: 'Front-end modular com micro-frontends.', en: 'Modular front-end using micro-frontends.', es: 'Front-end modular con micro-frontends.' },
      problem: { pt: 'Descreva o problema.', en: 'Describe the problem.', es: 'Describe el problema.' },
      solution: { pt: 'Descreva a solução.', en: 'Describe the solution.', es: 'Describe la solución.' },
      arch: { pt: 'Descreva a arquitetura.', en: 'Describe the architecture.', es: 'Describe la arquitectura.' },
      challenges: { pt: 'Descreva os desafios.', en: 'Describe the challenges.', es: 'Describe los desafíos.' },
      result: { pt: 'Descreva o resultado.', en: 'Describe the result.', es: 'Describe el resultado.' },
      code: 'https://github.com/vitoriaGoncalves08/micro-frontends-vendas', demo: ''
    },
    {
      id: 'patterns', title: 'Java Patterns', art: 'patterns', tags: ['Java', 'Design Patterns', 'Maven'],
      cat: 'Estudo', emoji: '📐',
      desc: {
        pt: 'Os 23 padrões de projeto do GoF implementados em Java puro, cada um com um exemplo concreto do problema antes e depois do padrão.',
        en: 'The 23 GoF design patterns implemented in plain Java, each with a concrete example of the problem before and after the pattern.',
        es: 'Los 23 patrones de diseño del GoF implementados en Java puro, cada uno con un ejemplo concreto del problema antes y después del patrón.'
      },
      problem: {
        pt: 'Entender não só como cada padrão é escrito, mas por que ele existe: que acoplamento ou repetição ele resolve.',
        en: 'Understanding not only how each pattern is written, but why it exists: which coupling or repetition it solves.',
        es: 'Entender no solo cómo se escribe cada patrón, sino por qué existe: qué acoplamiento o repetición resuelve.'
      },
      solution: {
        pt: 'Cada padrão tem um domínio concreto (caixa eletrônico, iPhone, Alexa, PacMan, cafeteria…) com as versões "antes" e "depois", além de variações como Builder fluente e funcional, Singleton monostate e Adapter na arquitetura hexagonal.',
        en: 'Each pattern has a concrete domain (ATM, iPhone, Alexa, PacMan, coffee shop…) with "before" and "after" versions, plus variations such as fluent and functional Builder, monostate Singleton and Adapter in hexagonal architecture.',
        es: 'Cada patrón tiene un dominio concreto (cajero automático, iPhone, Alexa, PacMan, cafetería…) con las versiones "antes" y "después", además de variaciones como Builder fluido y funcional, Singleton monostate y Adapter en arquitectura hexagonal.'
      },
      arch: {
        pt: '6 projetos Maven independentes, separados em padrões criacionais, estruturais e comportamentais (referência do curso e reprodução própria). Java 8, sem frameworks; cada exemplo roda por uma classe Client.',
        en: '6 independent Maven projects, split into creational, structural and behavioral patterns (course reference and my own reproduction). Java 8, no frameworks; each example runs from a Client class.',
        es: '6 proyectos Maven independientes, divididos en patrones creacionales, estructurales y de comportamiento (referencia del curso y reproducción propia). Java 8, sin frameworks; cada ejemplo se ejecuta desde una clase Client.'
      },
      challenges: {
        pt: 'Escolher, para cada padrão, um exemplo em que o problema fique evidente e comparar as variações sem misturar conceitos.',
        en: 'Choosing, for each pattern, an example where the problem is obvious, and comparing variations without mixing concepts.',
        es: 'Elegir, para cada patrón, un ejemplo donde el problema sea evidente y comparar las variaciones sin mezclar conceptos.'
      },
      result: {
        pt: 'Um repositório de consulta com os 23 padrões documentados em catálogo, que uso como referência no dia a dia.',
        en: 'A reference repository with all 23 patterns documented in a catalog, which I use day to day.',
        es: 'Un repositorio de consulta con los 23 patrones documentados en un catálogo, que uso como referencia en el día a día.'
      },
      code: 'https://github.com/vitoriaGoncalves08/Java-Patterns', demo: ''
    },
    /* ===== Em construção: ideias em andamento (textos de exemplo — troque pelos seus) =====
       status 'wip' deixa o card mais apagado, com o selo "Em construção", e ele não abre o modal. */
    {
      id: 'conciliacao', title: 'Conciliação bancária em tempo real', status: 'wip', art: 'flow', tags: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL'],
      cat: 'Back-end', emoji: '🔁', tone: ['#5b2a86', '#1a0f2b', '#c3a5ef'],
      desc: { pt: 'Eventos de pagamento chegando por Kafka e conciliados com o extrato do banco, com alerta de divergência.', en: 'Payment events arriving through Kafka and reconciled with the bank statement, with mismatch alerts.', es: 'Eventos de pago que llegan por Kafka y se concilian con el extracto del banco, con alerta de divergencia.' },
      problem: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, solution: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, arch: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, challenges: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, result: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }
    },
    {
      id: 'design-system-angular', title: 'Design system em Angular', status: 'wip', art: 'blocks', tags: ['Angular', 'TypeScript', 'Figma'],
      cat: 'Front-end', emoji: '🧩', tone: ['#2f4a6b', '#0f1a2a', '#93b3d8'],
      desc: { pt: 'Tokens, componentes acessíveis e documentação, do Figma ao código, compartilhados entre aplicações.', en: 'Tokens, accessible components and docs, from Figma to code, shared across apps.', es: 'Tokens, componentes accesibles y documentación, de Figma al código, compartidos entre aplicaciones.' },
      problem: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, solution: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, arch: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, challenges: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, result: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }
    },
    {
      id: 'observabilidade', title: 'Painel de saúde dos microsserviços', status: 'wip', art: 'chart', tags: ['Spring Boot', 'Docker', 'Angular'],
      cat: 'Full Stack', emoji: '📈', tone: ['#1f6f5c', '#08211b', '#8fe0c6'],
      desc: { pt: 'Latência, erros e filas de cada serviço num só lugar, para achar o gargalo antes do cliente.', en: 'Latency, errors and queues for every service in one place, to find the bottleneck before the client does.', es: 'Latencia, errores y colas de cada servicio en un solo lugar, para encontrar el cuello de botella antes que el cliente.' },
      problem: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, solution: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, arch: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, challenges: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }, result: { pt: 'Em planejamento.', en: 'In planning.', es: 'En planificación.' }
    }
  ],

  /* Trajetória: "d" é o resumo de uma linha; "points" são os destaques (até 5), abertos em "Saiba mais".
     "logos" mostra selos de empresas/órgãos com que houve integração; "featured" fixa no topo com destaque. */
  timeline: {
    work: [
      {
        when: { pt: '2026 — hoje', en: '2026 — present', es: '2026 — hoy' },
        t: { pt: 'Consultora de Soluções III (Pleno)', en: 'Solutions Consultant III (Mid-level)', es: 'Consultora de Soluciones III (Semi-senior)' }, org: 'Capgemini · São Paulo, SP',
        d: { pt: 'Desenvolvimento fullstack para um grande cliente do setor financeiro e de seguros: front-end em Angular e microsserviços em Java.', en: 'Full stack development for a major client in the financial and insurance sector: Angular front-end and Java microservices.', es: 'Desarrollo fullstack para un gran cliente del sector financiero y de seguros: front-end en Angular y microservicios en Java.' },
        logos: ['bradesco'], logosTitle: { pt: 'Cliente', en: 'Client', es: 'Cliente' },
        points: [
          { pt: 'Microsserviços em Java/Spring Boot criados do zero, integrados ao BFF (Backend for Frontend) e a sistemas externos, em um ambiente de alto volume e regras de negócio rígidas.', en: 'Java/Spring Boot microservices built from scratch, integrated with the BFF (Backend for Frontend) and external systems, in a high-volume environment with strict business rules.', es: 'Microservicios en Java/Spring Boot creados desde cero, integrados al BFF (Backend for Frontend) y a sistemas externos, en un entorno de alto volumen y reglas de negocio estrictas.' },
          { pt: 'Telas web e mobile em Angular fiéis ao design, com foco em acessibilidade e testes em dispositivos reais no Mobile Center.', en: 'Angular web and mobile screens true to the design, focused on accessibility and tested on real devices in Mobile Center.', es: 'Pantallas web y móviles en Angular fieles al diseño, con foco en accesibilidad y pruebas en dispositivos reales en Mobile Center.' },
          { pt: 'Atuação de ponta a ponta nas demandas: entendimento da regra de negócio, implementação, testes e acompanhamento da implantação.', en: 'End-to-end ownership of each task: understanding the business rule, implementation, testing and deployment follow-up.', es: 'Actuación de punta a punta en cada demanda: comprensión de la regla de negocio, implementación, pruebas y seguimiento del despliegue.' },
          { pt: 'Sustentação em produção: análise de incidentes, correção de bugs e melhorias contínuas junto ao time.', en: 'Production support: incident analysis, bug fixing and continuous improvements with the team.', es: 'Soporte en producción: análisis de incidentes, corrección de bugs y mejoras continuas junto al equipo.' }
        ]
      },
      {
        when: { pt: '2024 — 2026', en: '2024 — 2026', es: '2024 — 2026' },
        t: { pt: 'Desenvolvedora de Software Fullstack', en: 'Full Stack Software Developer', es: 'Desarrolladora de Software Fullstack' }, org: 'Muralis Tecnologia · São Paulo, SP',
        d: { pt: 'Sistemas em produção para bancos e órgãos públicos: microsserviços em Java/Spring Boot, integrações críticas e interfaces em React.', en: 'Production systems for banks and public agencies: Java/Spring Boot microservices, critical integrations and React interfaces.', es: 'Sistemas en producción para bancos y organismos públicos: microservicios en Java/Spring Boot, integraciones críticas e interfaces en React.' },
        logos: ['itau', 'bb', 'receita', 'guarulhos'],
        points: [
          { pt: 'Integrações bancárias em produção com Itaú e Banco do Brasil, com várias entregas e evoluções ao longo do projeto.', en: 'Production banking integrations with Itaú and Banco do Brasil, with many deliveries and improvements over the project.', es: 'Integraciones bancarias en producción con Itaú y Banco do Brasil, con varias entregas y mejoras a lo largo del proyecto.' },
          { pt: 'Integrações com órgãos públicos: evolução de APIs ligadas à Receita Federal e integração em produção com a Prefeitura de Guarulhos.', en: 'Public sector integrations: evolving APIs connected to the Federal Revenue Service (Receita Federal) and a production integration with the City of Guarulhos.', es: 'Integraciones con organismos públicos: evolución de APIs conectadas a la Receita Federal y una integración en producción con la Alcaldía de Guarulhos.' },
          { pt: 'Microsserviços em Java e Spring Boot com arquitetura hexagonal e APIs REST: novas funcionalidades, correções e evolução contínua.', en: 'Java and Spring Boot microservices with hexagonal architecture and REST APIs: new features, fixes and continuous improvement.', es: 'Microservicios en Java y Spring Boot con arquitectura hexagonal y APIs REST: nuevas funcionalidades, correcciones y evolución continua.' },
          { pt: 'Interfaces em React.js com componentes reutilizáveis, conectadas às APIs do back-end.', en: 'React.js interfaces with reusable components, connected to the back-end APIs.', es: 'Interfaces en React.js con componentes reutilizables, conectadas a las APIs del back-end.' },
          { pt: 'Participação nas decisões técnicas e na rotina ágil: refinamentos, estimativas e entregas por sprint.', en: 'Part of technical decisions and the agile routine: refinements, estimates and sprint deliveries.', es: 'Participación en las decisiones técnicas y en la rutina ágil: refinamientos, estimaciones y entregas por sprint.' }
        ]
      },
      {
        when: { pt: '2025 — hoje', en: '2025 — present', es: '2025 — hoy' },
        t: { pt: 'Desenvolvedora Web e Designer', en: 'Web Developer & Designer', es: 'Desarrolladora Web y Diseñadora' }, org: 'Freelancer · Remoto',
        d: { pt: 'Projetos sob medida para clientes, do design à publicação: sites, protótipos e identidade visual.', en: 'Tailor-made client projects, from design to launch: websites, prototypes and visual identity.', es: 'Proyectos a medida para clientes, del diseño a la publicación: sitios, prototipos e identidad visual.' },
        points: [
          { pt: 'Landing pages responsivas com formulários integrados e automação de e-mails, do layout à publicação.', en: 'Responsive landing pages with integrated forms and e-mail automation, from layout to launch.', es: 'Landing pages responsivas con formularios integrados y automatización de correos, del diseño a la publicación.' },
          { pt: 'Protótipos UX/UI no Figma com design system, fluxos de navegação e boas práticas de usabilidade.', en: 'UX/UI prototypes in Figma with a design system, navigation flows and usability best practices.', es: 'Prototipos UX/UI en Figma con design system, flujos de navegación y buenas prácticas de usabilidad.' },
          { pt: 'Identidades visuais e logotipos vetorizados do zero, incluindo a própria marca VGP.', en: 'Visual identities and logos vectorized from scratch, including my own VGP brand.', es: 'Identidades visuales y logotipos vectorizados desde cero, incluida mi propia marca VGP.' },
          { pt: 'Atendimento direto ao cliente: levantamento de necessidades, proposta e ajustes até a entrega.', en: 'Working directly with clients: gathering needs, proposals and adjustments through delivery.', es: 'Atención directa al cliente: relevamiento de necesidades, propuesta y ajustes hasta la entrega.' }
        ]
      },
      {
        when: { pt: '2022 — 2023', en: '2022 — 2023', es: '2022 — 2023' },
        t: { pt: 'Desenvolvedora de Software (Estágio)', en: 'Software Developer (Intern)', es: 'Desarrolladora de Software (Pasantía)' }, org: 'Muralis Tecnologia · São Paulo, SP',
        d: { pt: 'Primeiros projetos reais, em aplicações web e mobile, banco de dados e documentação: o começo que levou à vaga de desenvolvedora fullstack na mesma empresa.', en: 'First real projects, in web and mobile apps, databases and documentation: the start that led to a full stack developer role at the same company.', es: 'Primeros proyectos reales, en aplicaciones web y móviles, bases de datos y documentación: el comienzo que llevó al puesto de desarrolladora fullstack en la misma empresa.' },
        points: [
          { pt: 'Novas funcionalidades e correção de bugs em aplicações web e mobile de clientes.', en: 'New features and bug fixes in client web and mobile applications.', es: 'Nuevas funcionalidades y corrección de bugs en aplicaciones web y móviles de clientes.' },
          { pt: 'Consultas, análise e manutenção de bancos de dados relacionais.', en: 'Queries, analysis and maintenance of relational databases.', es: 'Consultas, análisis y mantenimiento de bases de datos relacionales.' },
          { pt: 'Documentação técnica e funcional a partir das necessidades do negócio.', en: 'Technical and functional documentation based on business needs.', es: 'Documentación técnica y funcional a partir de las necesidades del negocio.' },
          { pt: 'Primeiro contato com a rotina ágil e o versionamento com Git em projetos reais.', en: 'First contact with the agile routine and Git version control on real projects.', es: 'Primer contacto con la rutina ágil y el versionado con Git en proyectos reales.' }
        ]
      }
    ],
    edu: [
      {
        when: { pt: '2021 — 2024', en: '2021 — 2024', es: '2021 — 2024' }, t: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis and Development', es: 'Análisis y Desarrollo de Sistemas' }, org: 'FATEC Ferraz de Vasconcelos · São Paulo, SP',
        d: { pt: 'Graduação tecnológica em desenvolvimento de software, do levantamento de requisitos ao sistema em funcionamento.', en: 'Technology degree in software development, from gathering requirements to a working system.', es: 'Carrera tecnológica en desarrollo de software, del relevamiento de requisitos al sistema en funcionamiento.' },
        hl: { pt: 'Destaque acadêmico 2x com bolsa de intercâmbio internacional (EUA)', en: 'Two-time academic highlight with an international exchange scholarship (USA)', es: 'Destacada académicamente 2 veces con beca de intercambio internacional (EE. UU.)' },
        points: [
          { pt: 'Base em programação e engenharia de software: algoritmos, estruturas de dados, programação orientada a objetos e engenharia de software.', en: 'Grounding in programming and software engineering: algorithms, data structures, object-oriented programming and software engineering.', es: 'Base en programación e ingeniería de software: algoritmos, estructuras de datos, programación orientada a objetos e ingeniería de software.' },
          { pt: 'Banco de dados, sistemas operacionais, redes de computadores e segurança da informação.', en: 'Databases, operating systems, computer networks and information security.', es: 'Bases de datos, sistemas operativos, redes de computadoras y seguridad de la información.' },
          { pt: 'Aplicações web e mobile fullstack em equipe, com Scrum, interação humano-computador e inteligência artificial.', en: 'Full stack web and mobile applications built in teams with Scrum, plus human-computer interaction and artificial intelligence.', es: 'Aplicaciones web y móviles fullstack en equipo, con Scrum, interacción humano-computadora e inteligencia artificial.' },
          { pt: 'Análise de requisitos, modelagem de sistemas (UML), gestão de projetos e seis semestres de inglês.', en: 'Requirements analysis, systems modeling (UML), project management and six semesters of English.', es: 'Análisis de requisitos, modelado de sistemas (UML), gestión de proyectos y seis semestres de inglés.' }
        ]
      },
      {
        when: { pt: '2019 — 2021', en: '2019 — 2021', es: '2019 — 2021' }, t: { pt: 'Técnico em Desenvolvimento de Sistemas', en: 'Systems Development Technician', es: 'Técnico en Desarrollo de Sistemas' }, org: 'ETEC Guaianases · São Paulo, SP',
        d: { pt: 'Curso técnico com a base do desenvolvimento: lógica, programação web e mobile, banco de dados e projeto de sistemas.', en: 'Technical course covering the foundations of development: logic, web and mobile programming, databases and systems design.', es: 'Curso técnico con la base del desarrollo: lógica, programación web y móvil, bases de datos y diseño de sistemas.' },
        points: [
          { pt: 'Lógica e técnicas de programação, algoritmos e fundamentos da informática.', en: 'Programming logic and techniques, algorithms and computing fundamentals.', es: 'Lógica y técnicas de programación, algoritmos y fundamentos de informática.' },
          { pt: 'Programação web e desenvolvimento de aplicativos mobile.', en: 'Web programming and mobile app development.', es: 'Programación web y desarrollo de aplicaciones móviles.' },
          { pt: 'Banco de dados, análise e projeto de sistemas, qualidade e testes de software.', en: 'Databases, systems analysis and design, software quality and testing.', es: 'Bases de datos, análisis y diseño de sistemas, calidad y pruebas de software.' },
          { pt: 'Design digital e TCC desenvolvido em equipe, do planejamento à apresentação.', en: 'Digital design and a team capstone project, from planning to presentation.', es: 'Diseño digital y TCC desarrollado en equipo, de la planificación a la presentación.' }
        ]
      }
    ]
  },

  /* O que eu ofereço: m = número em destaque (use só números reais), res = resultados, stack = tecnologias */
  services: [
    {
      file: 'back-end.md',
      t: { pt: 'Back-end, APIs e integrações', en: 'Back-end, APIs & integrations', es: 'Back-end, APIs e integraciones' },
      d: { pt: 'APIs e microsserviços em Java/Spring Boot feitos para produção: seguros, testáveis e fáceis de evoluir. Experiência em integrações críticas com bancos e órgãos públicos, onde cada dado precisa chegar certo.', en: 'Java/Spring Boot APIs and microservices built for production: secure, testable and easy to evolve. Experience with critical integrations with banks and public agencies, where every piece of data has to arrive right.', es: 'APIs y microservicios en Java/Spring Boot hechos para producción: seguros, testeables y fáciles de evolucionar. Experiencia en integraciones críticas con bancos y organismos públicos, donde cada dato tiene que llegar bien.' },
      res: [
        { pt: 'Segurança: autenticação e autorização, validação de dados e proteção de informações sensíveis', en: 'Security: authentication and authorization, data validation and protection of sensitive information', es: 'Seguridad: autenticación y autorización, validación de datos y protección de información sensible' },
        { pt: 'APIs REST claras, documentadas e versionadas', en: 'Clear, documented and versioned REST APIs', es: 'APIs REST claras, documentadas y versionadas' },
        { pt: 'Integração com sistemas externos (bancos como Itaú e Banco do Brasil, órgãos públicos como Receita Federal e Prefeitura de Guarulhos, envio de e-mails e serviços de terceiros), com tratamento de falhas', en: 'Integration with external systems (banks such as Itaú and Banco do Brasil, public agencies such as Receita Federal and the City of Guarulhos, e-mail delivery and third-party services), with failure handling', es: 'Integración con sistemas externos (bancos como Itaú y Banco do Brasil, organismos públicos como la Receita Federal y la Alcaldía de Guarulhos, envío de correos y servicios de terceros), con manejo de fallas' },
        { pt: 'Arquitetura hexagonal e código limpo, pronto para crescer', en: 'Hexagonal architecture and clean code, ready to grow', es: 'Arquitectura hexagonal y código limpio, listo para crecer' },
        { pt: 'Mensageria (filas e Kafka) e padrão SAGA para processos distribuídos', en: 'Messaging (queues and Kafka) and the SAGA pattern for distributed processes', es: 'Mensajería (colas y Kafka) y patrón SAGA para procesos distribuidos' },
        { pt: 'Modelagem de banco de dados, testes automatizados e CI/CD', en: 'Database modeling, automated tests and CI/CD', es: 'Modelado de bases de datos, pruebas automatizadas y CI/CD' },
        { pt: 'Implantação acompanhada e sustentação em produção', en: 'Supported deployments and production maintenance', es: 'Despliegues acompañados y soporte en producción' }
      ],
      stack: ['Java', 'Spring Boot', 'Hibernate', 'Kafka', 'PostgreSQL', 'Docker']
    },
    {
      file: 'front-end.md',
      t: { pt: 'Front-end web e mobile', en: 'Web & mobile front-end', es: 'Front-end web y móvil' },
      d: { pt: 'Interfaces em Angular e React fiéis ao design, rápidas e acessíveis, com componentes reutilizáveis que deixam as próximas entregas mais rápidas. Experiência em produtos do setor financeiro e de seguros.', en: 'Angular and React interfaces true to the design, fast and accessible, with reusable components that speed up every next delivery. Experience with products in the financial and insurance sector.', es: 'Interfaces en Angular y React fieles al diseño, rápidas y accesibles, con componentes reutilizables que agilizan las próximas entregas. Experiencia en productos del sector financiero y de seguros.' },
      m: { n: '4+', l: { pt: 'anos de interfaces em produção', en: 'years of interfaces in production', es: 'años de interfaces en producción' } },
      res: [
        { pt: 'Telas fiéis ao Figma, responsivas de verdade, na web e no mobile', en: 'Screens true to Figma, truly responsive, on web and mobile', es: 'Pantallas fieles a Figma, realmente responsivas, en web y móvil' },
        { pt: 'Acessibilidade e testes em dispositivos reais (Mobile Center)', en: 'Accessibility and testing on real devices (Mobile Center)', es: 'Accesibilidad y pruebas en dispositivos reales (Mobile Center)' },
        { pt: 'Componentes reutilizáveis e design system no código', en: 'Reusable components and a design system in code', es: 'Componentes reutilizables y design system en el código' },
        { pt: 'Formulários e validações à prova de erro', en: 'Error-proof forms and validation', es: 'Formularios y validaciones a prueba de errores' },
        { pt: 'Integração com APIs e BFF, com estados de carregamento e erro bem tratados', en: 'API and BFF integration, with loading and error states handled well', es: 'Integración con APIs y BFF, con estados de carga y error bien resueltos' },
        { pt: 'Performance: carregamento rápido e código organizado', en: 'Performance: fast loading and organized code', es: 'Rendimiento: carga rápida y código organizado' }
      ],
      stack: ['Angular', 'React.js', 'TypeScript', 'SASS', 'Material UI']
    },
    {
      file: 'landing-pages.md',
      t: { pt: 'Landing pages e sites', en: 'Landing pages & websites', es: 'Landing pages y sitios web' },
      d: { pt: 'Sites rápidos e pensados para converter: do layout à publicação, com formulários conectados e e-mails automáticos para nenhum contato se perder.', en: 'Fast websites designed to convert: from layout to launch, with connected forms and automatic e-mails so no lead gets lost.', es: 'Sitios rápidos y pensados para convertir: del diseño a la publicación, con formularios conectados y correos automáticos para que ningún contacto se pierda.' },
      res: [
        { pt: 'Layout pensado para conversão, com chamadas claras', en: 'Conversion-focused layout with clear calls to action', es: 'Diseño enfocado en conversión, con llamados claros' },
        { pt: 'Responsivas, do celular ao desktop', en: 'Responsive, from phone to desktop', es: 'Responsivas, del móvil al escritorio' },
        { pt: 'Carregamento rápido e SEO técnico', en: 'Fast loading and technical SEO', es: 'Carga rápida y SEO técnico' },
        { pt: 'Formulários integrados e automação de e-mails', en: 'Integrated forms and e-mail automation', es: 'Formularios integrados y automatización de correos' },
        { pt: 'Identidade visual e logotipo, se o projeto pedir', en: 'Visual identity and logo, if the project needs it', es: 'Identidad visual y logotipo, si el proyecto lo pide' },
        { pt: 'Publicação e domínio configurados', en: 'Launch and domain set up', es: 'Publicación y dominio configurados' }
      ],
      stack: ['HTML/CSS', 'JavaScript', 'Angular', 'Figma']
    },
    {
      file: 'ux-ui.md',
      t: { pt: 'UX/UI, protótipos e identidade visual', en: 'UX/UI, prototypes & visual identity', es: 'UX/UI, prototipos e identidad visual' },
      d: { pt: 'Do problema à tela validada: fluxos, wireframes e protótipos navegáveis no Figma, com um design system pronto para o desenvolvimento. E, como quem desenha também programa, o que é aprovado vira código sem perder nada no caminho.', en: 'From the problem to a validated screen: flows, wireframes and clickable Figma prototypes, with a design system ready for development. And since the person designing also codes, what gets approved becomes code without losing anything along the way.', es: 'Del problema a la pantalla validada: flujos, wireframes y prototipos navegables en Figma, con un design system listo para el desarrollo. Y como quien diseña también programa, lo aprobado se vuelve código sin perder nada en el camino.' },
      res: [
        { pt: 'Fluxos e jornada do usuário mapeados', en: 'Mapped user flows and journeys', es: 'Flujos y recorrido del usuario mapeados' },
        { pt: 'Wireframes e protótipos navegáveis', en: 'Wireframes and clickable prototypes', es: 'Wireframes y prototipos navegables' },
        { pt: 'Design system documentado: cores, tipografia e componentes', en: 'Documented design system: colors, typography and components', es: 'Design system documentado: colores, tipografía y componentes' },
        { pt: 'Logotipos vetorizados do zero, linha por linha', en: 'Logos vectorized from scratch, line by line', es: 'Logotipos vectorizados desde cero, línea por línea' },
        { pt: 'Entrega sem ruído entre design e código', en: 'Smooth handoff between design and code', es: 'Entrega sin ruido entre diseño y código' }
      ],
      stack: ['Figma']
    }
  ],

  /* Badges digitais (ex.: Credly). img: imagem da badge (png/svg) · url: link de verificação. */
  badges: [
    { t: 'AWS Partner: Technical Accreditation', ab: 'AWS', org: 'Amazon Web Services · 5h', date: 'Mar/2025', img: 'assets/badges/aws-technical-accredited.webp', url: 'https://www.credly.com/badges/c86f5925-1193-4916-bdfa-4706c6258b1e' },
    { t: 'Google Cloud Computing Foundations: Cloud Computing Fundamentals', ab: 'GCP', org: 'Google Cloud', date: 'Out/2023', img: 'assets/badges/google-cloud-computing-fundamentals.webp', url: 'https://www.skills.google/public_profiles/c527336d-917f-4982-a083-40e03664a136' }
  ],
  badgeSlots: 0, // espaços "próxima badge" (0 = nenhum)

  /* kind: 'certification' (certificação, com prova) ou 'course' (certificado de curso).
     img: imagem do certificado em assets/certs/ · url: link de verificação (opcional).
     Grupos sem itens não aparecem no site. */
  certs: [
    { kind: 'certification', t: 'OCI 2025 Certified AI Foundations Associate', org: 'Oracle', date: 'Abr/2026 · válida até Abr/2028', img: 'assets/badges/oci-ai-foundations.webp', url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=4BD1DB715DCE11849C15EA17F5FA1C6AA015051C4FE1A2CC71BA1F8AEA6190E5' },
    { kind: 'course', t: 'Angular 19/20 — Curso Completo do Iniciante ao Avançado', org: 'Udemy · 15h', date: 'Set/2026', img: 'assets/certs/angular-udemy.webp', url: 'https://www.udemy.com/certificate/UC-54fc14d4-2e78-441c-b0b1-8ddf2a4efd8d/' },
    { kind: 'course', t: 'Padrões de Projeto em Java na Prática', org: 'Udemy · 14h', date: 'Ago/2026', img: 'assets/certs/java-patterns-udemy.webp', url: 'https://www.udemy.com/certificate/UC-55f8285c-feb9-47f5-958d-d2d92513d136/' },
    { kind: 'course', t: 'Clean Code e Clean Architecture', org: 'Rodrigo Branas · 24h', date: 'Jan/2026', img: 'assets/certs/clean-code-branas.webp', url: '' },
    { kind: 'course', t: 'Acelerando Projetos de Sucesso', org: 'MBA USP/Esalq · extensão universitária', date: 'Out/2025', img: 'assets/certs/acelerando-projetos-usp.webp', url: '' },
    { kind: 'course', t: 'App Development', org: 'MadCode · Estação Hack (Facebook) · 32h', date: 'Out/2019', img: 'assets/certs/app-development-madcode.webp', url: '' }
  ],

  /* Depoimentos: a seção foi tirada do site; os dados ficam aqui para voltar quando houver depoimentos reais. */
  testimonials: [
    { q: { pt: 'Depoimento de um colega ou líder (copie do LinkedIn, com permissão).', en: 'Testimonial from a colleague or lead (copy from LinkedIn, with permission).', es: 'Testimonio de un colega o líder (cópialo de LinkedIn, con permiso).' }, who: 'Nome Sobrenome', role: 'Tech Lead, Muralis Tecnologia' },
    { q: { pt: 'Outro depoimento.', en: 'Another testimonial.', es: 'Otro testimonio.' }, who: 'Nome Sobrenome', role: 'Cliente freelancer' }
  ],

  contacts: [
    { n: 'LinkedIn', slug: 'linkedin', h: '/in/vitória-gonçalves-passos', url: 'https://www.linkedin.com/in/vit%C3%B3ria-gon%C3%A7alves-passos/' },
    { n: 'GitHub', slug: 'github', h: '@vitoriaGoncalves08', url: 'https://github.com/vitoriaGoncalves08' },
    { n: 'WhatsApp', slug: 'whatsapp', h: '+55 11 94365-8985', url: 'https://wa.me/5511943658985' },
    { n: 'Instagram', slug: 'instagram', h: '@vigoncalves_p', url: 'https://www.instagram.com/vigoncalves_p/' }
  ],

  /* Base do assistente "Dúvidas?" (modo offline, por palavras-chave). Para IA real, defina CHAT_ENDPOINT em main.js. */
  faq: [
    { k: ['microsserviço', 'microservice', 'microservicio', 'saga', 'kafka', 'hexagonal'], a: { pt: 'Vitória cria microsserviços em Java e Spring Boot: hoje na Capgemini, com integração ao BFF e a sistemas externos, e antes na Muralis Tecnologia, com arquitetura hexagonal e integrações em produção com bancos (Itaú e Banco do Brasil) e órgãos públicos (Receita Federal e Prefeitura de Guarulhos). Também tem projetos próprios com Kafka e o padrão SAGA.', en: 'Vitória builds Java and Spring Boot microservices: today at Capgemini, integrated with the BFF and external systems, and before at Muralis Tecnologia, with hexagonal architecture and production integrations with banks (Itaú and Banco do Brasil) and public agencies (Receita Federal and the City of Guarulhos). She also has personal projects with Kafka and the SAGA pattern.', es: 'Vitória crea microservicios en Java y Spring Boot: hoy en Capgemini, integrados al BFF y a sistemas externos, y antes en Muralis Tecnologia, con arquitectura hexagonal e integraciones en producción con bancos (Itaú y Banco do Brasil) y organismos públicos (Receita Federal y la Alcaldía de Guarulhos). También tiene proyectos propios con Kafka y el patrón SAGA.' } },
    { k: ['disponível', 'disponivel', 'disponible', 'available', 'vaga', 'vacante', 'freela', 'hire', 'contrat'], a: { pt: 'Ela atua como freelancer e está aberta a conversas. Fale pelo formulário de contato.', en: 'She freelances and is open to conversations. Reach out via the contact form.', es: 'Trabaja como freelancer y está abierta a conversar. Escríbele por el formulario de contacto.' } },
    { k: ['react', 'front', 'angular'], a: { pt: 'No front-end ela usa React.js, HTML, CSS/SASS e Material UI, com foco em componentes reutilizáveis e performance.', en: 'On the front-end she uses React.js, HTML, CSS/SASS and Material UI, focusing on reusable components and performance.', es: 'En el front-end usa React.js, HTML, CSS/SASS y Material UI, con foco en componentes reutilizables y rendimiento.' } },
    { k: ['stack', 'tecnologia', 'tecnología', 'skill', 'technolog'], a: { pt: 'Java, Spring Boot, Hibernate, React.js, JavaScript, Node.js, MySQL, SQL Server, PostgreSQL, Git e CI/CD, entre outras.', en: 'Java, Spring Boot, Hibernate, React.js, JavaScript, Node.js, MySQL, SQL Server, PostgreSQL, Git and CI/CD, among others.', es: 'Java, Spring Boot, Hibernate, React.js, JavaScript, Node.js, MySQL, SQL Server, PostgreSQL, Git y CI/CD, entre otras.' } },
    { k: ['formação', 'formacao', 'formación', 'faculdade', 'universidad', 'fatec', 'education', 'study', 'estud'], a: { pt: 'Tecnóloga em Análise e Desenvolvimento de Sistemas pela FATEC Ferraz de Vasconcelos e técnica em Desenvolvimento de Sistemas pela ETEC Guaianases.', en: 'Systems Analysis and Development degree from FATEC Ferraz de Vasconcelos and a Systems Development technical diploma from ETEC Guaianases.', es: 'Tecnóloga en Análisis y Desarrollo de Sistemas por FATEC Ferraz de Vasconcelos y técnica en Desarrollo de Sistemas por ETEC Guaianases.' } },
    { k: ['inglês', 'ingles', 'inglés', 'english', 'idioma', 'language', 'espanhol', 'español'], a: { pt: 'Inglês B2 (New York Institute of Technology · ELS) e espanhol básico.', en: 'English B2 (New York Institute of Technology · ELS) and basic Spanish.', es: 'Inglés B2 (New York Institute of Technology · ELS) y español básico.' } },
    { k: ['design', 'figma', 'ux', 'logo'], a: { pt: 'Ela também cria protótipos UX/UI no Figma e identidades visuais com logotipos vetorizados.', en: 'She also creates UX/UI prototypes in Figma and visual identities with vector logos.', es: 'También crea prototipos UX/UI en Figma e identidades visuales con logotipos vectorizados.' } },
    { k: ['hobby', 'hobbies', 'pasatiempo', 'academia', 'gym', 'gimnasio', 'jogo', 'game', 'juego', 'cerâmica', 'ceramic', 'cerámica', 'livro', 'book', 'libro', 'arte', 'art', 'desenho', 'drawing', 'dibujo', 'cinema', 'filme', 'movie', 'película', 'cine', 'museu', 'museum', 'museo'], a: { pt: 'Fora do código: academia, jogos, cinema, museus, arte, cerâmica e livros.', en: 'Beyond code: the gym, games, movies, museums, art, ceramics and books.', es: 'Fuera del código: gimnasio, videojuegos, cine, museos, arte, cerámica y libros.' } }
  ],
  suggestions: {
    pt: ['Qual a experiência com microsserviços?', 'Trabalha como freelancer?', 'Qual a stack principal?'],
    en: ['Experience with microservices?', 'Does she freelance?', 'What is her main stack?'],
    es: ['¿Experiencia con microservicios?', '¿Trabaja como freelancer?', '¿Cuál es su stack principal?']
  }
};
