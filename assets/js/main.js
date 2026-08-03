// TF Advocacia e Consultoria — interações do site

document.addEventListener('DOMContentLoaded', function () {
  // Ano atual no rodapé
  var anoEl = document.getElementById('ano');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  // Menu mobile
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    nav.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Destaca o link do menu correspondente à seção visível
  var sections = document.querySelectorAll('main section[id]');
  var navLinks = document.querySelectorAll('.nav__link');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(function (section) { observer.observe(section); });
  }

  // Formulário de contato -> monta mensagem e abre no WhatsApp
  var form = document.getElementById('contatoForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nome = document.getElementById('nome').value.trim();
      var telefone = document.getElementById('telefone').value.trim();
      var email = document.getElementById('email').value.trim();
      var mensagem = document.getElementById('mensagem').value.trim();

      if (!nome || !telefone || !mensagem) {
        alert('Por favor, preencha nome, telefone e mensagem antes de enviar.');
        return;
      }

      var texto = 'Olá, TF Advocacia! Meu nome é ' + nome + '.\n' +
        'Telefone: ' + telefone + '\n' +
        (email ? 'E-mail: ' + email + '\n' : '') +
        'Mensagem: ' + mensagem;

      var url = 'https://wa.me/5511961948557?text=' + encodeURIComponent(texto);
      window.open(url, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }
});
