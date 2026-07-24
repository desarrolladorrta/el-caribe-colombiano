const flows = {
  hispanico: { index: '01', title: 'Aporte hispánico', copy: 'Lengua castellana, religión católica, sistema jurídico-político y estructura urbana. Un modelo hegemónico que fue resignificado localmente.' },
  africano: { index: '02', title: 'Matriz africana', copy: 'Cosmovisiones, polirritmia, oralidad y prácticas culinarias y religiosas. Un vector de resistencia y re-existencia cultural.' },
  indigena: { index: '03', title: 'Sustrato indígena', copy: 'Conocimiento del territorio, técnicas agrícolas, toponimia y elementos míticos. Su legado pervive en la cultura material e inmaterial.' },
  levantino: { index: '04', title: 'Migración sirio-libanesa', copy: 'Influencia en el comercio, la gastronomía y el léxico. Una hibridación tardía, pero significativa, en el Caribe colombiano.' },
};

const timelines = {
  1886: { officialTitle: 'Constitución de la Regeneración', officialCopy: 'La consolidación del centralismo político reorganiza el país desde una lógica institucional.', oralTitle: 'Décimas y cantos vallenatos', oralCopy: 'Lamentan la pérdida de autonomía regional y preservan una lectura afectiva, situada y colectiva del acontecimiento.' },
  1928: { officialTitle: 'Masacre de las Bananeras', officialCopy: 'Un hito de violencia laboral y política en la zona bananera, documentado desde los registros del Estado y la economía.', oralTitle: 'Relatos, corridos y memoria literaria', oralCopy: 'Las voces populares y la literatura mantienen una versión no oficial de los hechos, transmitida entre generaciones.' },
  1948: { officialTitle: 'El Bogotazo', officialCopy: 'El asesinato de Jorge Eliécer Gaitán marca una fractura nacional y el inicio de un ciclo de violencia política.', oralTitle: 'Narraciones locales de la violencia', oralCopy: 'Los relatos populares interpretan el acontecimiento desde la experiencia caribeña, con elementos míticos, afectivos o fatalistas.' },
};

const forceDetails = {
  hegemonia: '<b>Fuerzas hegemónicas.</b> Patrocinios de marcas, transmisión televisiva estandarizada, reglamentación de desfiles y reinados pueden ordenar la fiesta desde intereses institucionales y comerciales.',
  contrahegemonia: '<b>Fuerzas contrahegemónicas.</b> Letanías con crítica política, disfraces que parodian al poder, verbenas no oficiales y el Joselito Carnaval afirman una voz popular, crítica y colectiva.',
};

const figureDetails = {
  marimonda: '<b>Marimonda:</b> su gesto burlón y corporal parodia la respetabilidad y subvierte las figuras de autoridad mediante la risa.',
  monocuco: '<b>Monocuco:</b> la capucha habilita el anonimato; permite transgredir, observar y criticar sin quedar fijado a una identidad social visible.',
  congos: '<b>Danza de Congos:</b> activa una memoria histórica de resistencia, fuerza guerrera y herencia afrodescendiente en el espacio festivo.',
};

const networkDetails = {
  cultura: '<b>Cultura Caribe.</b> Un sistema de relaciones, tensiones y creaciones que no puede reducirse a un origen único.',
  hibridacion: '<b>Hibridación.</b> Relaciona transculturación y criollización para explicar cómo los encuentros culturales producen nuevas prácticas y significados.',
  oralidad: '<b>Oralidad.</b> Conecta memoria colectiva y resistencia epistémica: la palabra hablada preserva y produce saberes situados.',
  fiesta: '<b>Fiesta.</b> Articula carnavalización y cuerpo social: el orden cotidiano puede invertirse de forma temporal y crítica.',
  poder: '<b>Poder.</b> Hace visible la tensión entre hegemonía y contrahegemonía que atraviesa las prácticas culturales.',
};

function setText(id, value) {
  document.getElementById(id).textContent = value;
}

document.querySelectorAll('[data-open-modal]').forEach((button) => {
  button.addEventListener('click', () => document.getElementById(button.dataset.openModal).showModal());
});

document.querySelectorAll('[data-close-modal]').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelectorAll('[data-flow]').forEach((button) => {
  button.addEventListener('click', () => {
    const flow = flows[button.dataset.flow];
    document.querySelectorAll('[data-flow]').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    setText('flow-index', flow.index);
    setText('flow-title', flow.title);
    setText('flow-copy', flow.copy);
  });
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((item) => {
      const selected = item === tab;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    document.querySelectorAll('.lens-panel').forEach((panel) => {
      const selected = panel.getAttribute('aria-labelledby') === tab.id;
      panel.classList.toggle('active', selected);
      panel.hidden = !selected;
    });
  });
});

document.querySelectorAll('.matching-game').forEach((game) => {
  let chosenItem = null;
  const feedback = document.querySelector(`[data-feedback="${game.dataset.game}"]`);
  game.querySelectorAll('.match-item').forEach((item) => {
    item.addEventListener('click', () => {
      if (item.classList.contains('correct')) return;
      game.querySelectorAll('.match-item').forEach((entry) => entry.classList.remove('selected'));
      item.classList.add('selected');
      chosenItem = item;
      feedback.className = 'feedback';
      feedback.textContent = 'Ahora selecciona la categoría que mejor explica el proceso.';
    });
  });
  game.querySelectorAll('.match-target').forEach((target) => {
    target.addEventListener('click', () => {
      if (!chosenItem || target.classList.contains('correct')) return;
      const valid = chosenItem.dataset.answer === target.dataset.target;
      chosenItem.classList.remove('selected');
      if (valid) {
        chosenItem.classList.add('correct');
        target.classList.add('correct');
        feedback.className = 'feedback success';
        feedback.textContent = 'Correcto. Reconoces la sutileza de este marco teórico.';
        chosenItem = null;
      } else {
        chosenItem.classList.add('incorrect');
        target.classList.add('incorrect');
        feedback.className = 'feedback error';
        feedback.textContent = 'Aún no. Piensa si el proceso enfatiza la mezcla general, el intercambio estructurado o un resultado imprevisible.';
        window.setTimeout(() => {
          chosenItem?.classList.remove('incorrect');
          target.classList.remove('incorrect');
        }, 850);
      }
    });
  });
});

document.querySelectorAll('[data-quiz]').forEach((quiz) => {
  const feedback = quiz.querySelector('.quiz-feedback');
  quiz.querySelectorAll('[data-correct]').forEach((option) => {
    option.addEventListener('click', () => {
      quiz.querySelectorAll('[data-correct]').forEach((item) => item.classList.remove('correct', 'incorrect'));
      const correct = option.dataset.correct === 'true';
      option.classList.add(correct ? 'correct' : 'incorrect');
      feedback.textContent = correct
        ? 'Correcto. Has identificado el núcleo crítico del concepto.'
        : 'Revisa las pistas de la sección y vuelve a intentarlo.';
    });
  });
});

document.querySelectorAll('[data-timeline]').forEach((button) => {
  button.addEventListener('click', () => {
    const content = timelines[button.dataset.timeline];
    document.querySelectorAll('[data-timeline]').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    setText('official-title', content.officialTitle);
    setText('official-copy', content.officialCopy);
    setText('oral-title', content.oralTitle);
    setText('oral-copy', content.oralCopy);
  });
});

document.querySelectorAll('[data-force]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById('force-detail').innerHTML = forceDetails[button.dataset.force];
  });
});

document.querySelectorAll('[data-figure]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-figure]').forEach((item) => item.classList.toggle('active', item === button));
    document.getElementById('figure-detail').innerHTML = figureDetails[button.dataset.figure];
  });
});

document.querySelectorAll('[data-node]').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-node]').forEach((item) => item.classList.toggle('active', item === button));
    document.getElementById('network-detail').innerHTML = networkDetails[button.dataset.node];
  });
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.main-nav a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`));
}, { threshold: .35 });
sections.forEach((section) => observer.observe(section));

const progress = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
}, { passive: true });
