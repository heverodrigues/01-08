// Esperar até que o DOM esteja carregado
document.addEventListener("DOMContentLoaded", function() {
  const btnIncreaseFont = document.getElementById('btnIncreaseFont');
  const textToResize = document.getElementById('textToResize');

  const btnToggleVisibility = document.getElementById('btnToggleVisibility');
  const textToggle = document.getElementById('textToggle');

  const btnAddItem = document.getElementById('btnAddItem');
  const itemList = document.getElementById('itemList');

  // Aumentar a fonte
  btnIncreaseFont.addEventListener('click', function() {
    textToResize.style.fontSize = '28px';
  });

  // Mostrar/Esconder
  btnToggleVisibility.addEventListener('click', function() {
    textToggle.style.display = textToggle.style.display === 'none' ? 'block' : 'none';
  });

  // Adicionar item
  btnAddItem.addEventListener('click', function() {
    const newItem = document.createElement('li');
    newItem.textContent = 'Novo item';
    itemList.appendChild(newItem);
  });
});
