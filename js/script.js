const chips = document.querySelectorAll('.chip');
const sections = document.querySelectorAll('.estacao');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');

    const filter = chip.dataset.filter;

    sections.forEach(section => {
      const audiences = section.dataset.audience.split(' ');

      if (filter === 'todos' || audiences.includes(filter)) {
        section.style.display = '';
      } else {
        section.style.display = 'none';
      }
    });
  });
});

// ---------- PERFIS ----------
const botoesPerfil = document.querySelectorAll('.perfil-btn');
const areas = document.querySelectorAll('.area');
const somenteProfessores = document.querySelectorAll('[data-somente="professores"]');

// Partes da página que ficam escondidas na tela do aluno
const partesAdultos = document.querySelectorAll('nav, .hero, .perfis, .filters, main, .about');

function mostrarPerfil(perfil) {
  // Mostra só a área do perfil escolhido
  areas.forEach(area => {
    area.hidden = area.id !== 'area-' + perfil;
  });

  // Marca o botão escolhido
  botoesPerfil.forEach(botao => {
    botao.setAttribute('aria-pressed', botao.dataset.perfil === perfil);
  });

  // Tela do aluno: esconde o restante para ter poucas opções
  partesAdultos.forEach(parte => {
    parte.hidden = perfil === 'aluno';
  });

  // Pais não veem as ferramentas de montar aulas
  somenteProfessores.forEach(cartao => {
    cartao.hidden = perfil === 'pais';
  });
}

botoesPerfil.forEach(botao => {
  botao.addEventListener('click', () => {
    mostrarPerfil(botao.dataset.perfil);
    document.getElementById('area-' + botao.dataset.perfil).scrollIntoView();
  });
});

document.querySelectorAll('.voltar').forEach(botao => {
  botao.addEventListener('click', () => {
    mostrarPerfil('');
    window.scrollTo(0, 0);
  });
});
