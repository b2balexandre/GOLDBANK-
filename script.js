const navButtons = document.querySelectorAll('[data-target]');
const pages = document.querySelectorAll('.page');

document.addEventListener('DOMContentLoaded', () => {
  const gtkAction = document.querySelector('.gtk-action');
  if (gtkAction) {
    gtkAction.addEventListener('click', () => {
      alert('GTK selecionado!');
    });
  }
});

function showPage(pageId) {
  pages.forEach((page) => {
    page.classList.toggle('active', page.dataset.page === pageId);
  });

  navButtons.forEach((button) => {
    if (button.classList.contains('nav-button') || button.classList.contains('sidebar-link')) {
      button.classList.toggle('active', button.dataset.target === pageId);
    }
  });
}

navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.target;
    if (target) {
      showPage(target);
    }
  });
});

const primaryButtons = document.querySelectorAll('.primary-button');
primaryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    alert('Ação realizada com sucesso!');
  });
});
