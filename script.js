document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll("nav button");
  const content = document.getElementById("content");

  const pages = {
    home: `<section><h2>Pratos Tradicionais Japoneses</h2>
            <p>O Japão é conhecido por sua culinária rica, equilibrada e cheia de tradição. 
            Abaixo estão alguns dos pratos mais apreciados no país.</p>
            <div class='imagens'>
              <img src='img/sushi.jpg' alt='Sushi'>
              <img src='img/sashimi.jpg' alt='Sashimi de salmão'>
              <img src='img/ramen.jpg' alt='Ramen'>
            </div></section>`,
    sobre: `<section><h2>Sobre</h2><p>Este site foi criado como parte do Projeto Prático 03 de Programação para Interfaces Web.</p></section>`,
    contato: `<section><h2>Contato</h2><p>Para mais informações, entre em contato pelo e-mail: exemplo@dominio.com</p></section>`
  };

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const page = btn.dataset.page;
      content.innerHTML = pages[page] || pages.home;
    });
  });
});
