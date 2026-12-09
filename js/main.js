/* TechNova Solutions - interacoes da pagina */
document.documentElement.classList.add('js');

/* ---------- menu mobile ---------- */
const menuBotao = document.querySelector('.menu-botao');
const menuNav = document.querySelector('.cabecalho nav');

function fecharMenu() {
  menuBotao.setAttribute('aria-expanded', 'false');
  menuBotao.querySelector('.oculto').textContent = 'Abrir menu';
  menuNav.classList.remove('aberto');
}

menuBotao.addEventListener('click', () => {
  const aberto = menuBotao.getAttribute('aria-expanded') === 'true';
  if (aberto) {
    fecharMenu();
  } else {
    menuBotao.setAttribute('aria-expanded', 'true');
    menuBotao.querySelector('.oculto').textContent = 'Fechar menu';
    menuNav.classList.add('aberto');
  }
});

menuNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', fecharMenu));

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menuNav.classList.contains('aberto')) {
    fecharMenu();
    menuBotao.focus();
  }
});

/* ---------- link ativo conforme a secao visivel ---------- */
const linksMenu = [...menuNav.querySelectorAll('a')];
const secoes = linksMenu
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        linksMenu.forEach((link) => {
          link.classList.toggle('ativo', link.getAttribute('href') === '#' + entrada.target.id);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secoes.forEach((secao) => observador.observe(secao));
}

/* ---------- busca e filtro do blog ---------- */
const campoBusca = document.querySelector('#busca-blog');
const botoesCategoria = document.querySelectorAll('.lista-categorias a');
const artigos = document.querySelectorAll('.artigo');
const semResultados = document.querySelector('.sem-resultados');
let categoriaAtual = 'todos';

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function filtrarArtigos() {
  const termo = normalizar(campoBusca.value.trim());
  let visiveis = 0;
  artigos.forEach((artigo) => {
    const categoriaOk = categoriaAtual === 'todos' || artigo.dataset.categoria === categoriaAtual;
    const textoOk = !termo || normalizar(artigo.textContent).includes(termo);
    artigo.hidden = !(categoriaOk && textoOk);
    if (!artigo.hidden) visiveis += 1;
  });
  semResultados.hidden = visiveis > 0;
}

botoesCategoria.forEach((botao) => {
  botao.addEventListener('click', (evento) => {
    evento.preventDefault();
    categoriaAtual = botao.dataset.categoria;
    botoesCategoria.forEach((b) => b.removeAttribute('aria-current'));
    botao.setAttribute('aria-current', 'true');
    filtrarArtigos();
  });
});

campoBusca.addEventListener('input', filtrarArtigos);

/* ---------- formulario de contato ---------- */
const formulario = document.querySelector('.formulario');
const mensagemEnvio = formulario.querySelector('.mensagem-envio');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nome = formulario.nome.value.trim().split(' ')[0];
  mensagemEnvio.textContent = `Obrigado, ${nome}! Recebemos sua mensagem e retornaremos em até 1 dia útil.`;
  mensagemEnvio.hidden = false;
  formulario.reset();
});
