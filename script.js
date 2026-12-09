document.addEventListener('DOMContentLoaded', () => {
  // 1. Ano atual no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }

  // 3. Filtro de serviços
  const filterBtns = document.querySelectorAll('.filter-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'todos' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 4. Dados e controle do Modal de Serviços
  const servicesData = {
    vendas: {
      category: 'Treinamento Corporativo',
      title: 'Vendas e Negociação',
      description: 'Capacitação prática voltada para equipes comerciais que desejam aumentar a taxa de conversão e negociar com mais segurança e margem.',
      topics: [
        'Prospecção ativa e abordagem consultiva',
        'Mapeamento de necessidades e geração de valor',
        'Contorno estratégico de objeções',
        'Técnicas de fechamento e fidelização de clientes'
      ],
      selectValue: 'Treinamento de Vendas e Negociação'
    },
    atendimento: {
      category: 'Treinamento Corporativo',
      title: 'Atendimento ao Cliente',
      description: 'Transforme o atendimento da sua empresa em um diferencial competitivo por meio da empatia, agilidade e postura profissional.',
      topics: [
        'Comunicação acolhedora e escuta ativa',
        'Gestão de conflitos e clientes exigentes',
        'Padronização da jornada de atendimento',
        'Pós-venda e encantamento'
      ],
      selectValue: 'Atendimento ao Cliente'
    },
    comunicacao: {
      category: 'Desenvolvimento Comportamental',
      title: 'Comunicação Profissional e Oratória',
      description: 'Desenvolva clareza, confiança e poder de influência em reuniões, apresentações e negociações.',
      topics: [
        'Estruturação de ideias e clareza na fala',
        'Linguagem corporal e presença executiva',
        'Controle da ansiedade ao falar em público',
        'Comunicação assertiva entre equipes'
      ],
      selectValue: 'Comunicação e Oratória'
    },
    lideranca: {
      category: 'Gestão & Liderança',
      title: 'Desenvolvimento de Lideranças',
      description: 'Prepare gestores e novos líderes para conduzir pessoas com equilíbrio entre resultados e humanização.',
      topics: [
        'Papel do líder moderno e inteligência emocional',
        'Delegação eficaz e acompanhamento de metas',
        'Cultura de feedback construtivo',
        'Engajamento e retenção de talentos'
      ],
      selectValue: 'Desenvolvimento de Lideranças'
    },
    consultoria: {
      category: 'Solução Sob Medida',
      title: 'Consultoria Corporativa',
      description: 'Diagnóstico aprofundado dos processos comerciais e comportamentais da organização com plano de intervenção prático.',
      topics: [
        'Mapeamento de competências e gargalos da equipe',
        'Alinhamento de cultura e processos internos',
        'Estruturação de rotinas comerciais e de atendimento',
        'Acompanhamento de indicadores de evolução'
      ],
      selectValue: 'Consultoria Corporativa'
    },
    mentoria: {
      category: 'Acompanhamento Individual',
      title: 'Mentoria Individual',
      description: 'Sessões individuais e direcionadas para acelerar o crescimento profissional de empresários, líderes e especialistas.',
      topics: [
        'Plano de desenvolvimento individual (PDI)',
        'Posicionamento profissional e tomada de decisão',
        'Superação de bloqueios de comunicação e liderança',
        'Acompanhamento próximo com metas quinzenais'
      ],
      selectValue: 'Mentoria Individual'
    }
  };

  const modal = document.getElementById('serviceModal');
  const closeModalBtn = document.getElementById('closeModal');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalTopics = document.getElementById('modalTopics');
  const modalCta = document.getElementById('modalCta');
  const interestSelect = document.getElementById('interesse');

  document.querySelectorAll('.open-modal').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-service');
      const data = servicesData[key];
      if (!data) return;

      modalCategory.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDescription.textContent = data.description;
      modalTopics.innerHTML = data.topics.map(item => `<li>${item}</li>`).join('');

      modalCta.onclick = () => {
        if (interestSelect) interestSelect.value = data.selectValue;
        modal.classList.remove('open');
      };

      modal.classList.add('open');
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  // 5. Validação do formulário de contato
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome').value.trim();
      const email = document.getElementById('email').value.trim();
      const telefone = document.getElementById('telefone').value.trim();
      const interesse = document.getElementById('interesse').value;

      if (!nome || !email || !telefone || !interesse) {
        formFeedback.textContent = 'Por favor, preencha todos os campos obrigatórios (*).';
        formFeedback.className = 'form-feedback error';
        return;
      }

      formFeedback.textContent = `Obrigado, ${nome}! Sua solicitação sobre "${interesse}" foi registrada. Em breve entraremos em contato.`;
      formFeedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }

  // 6. Animação suave ao rolar a página
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
});