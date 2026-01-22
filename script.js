const addButton = document.querySelector('#addButton');
addButton.addEventListener('click', function (event) {
  event.preventDefault();
  
  const userText = document.querySelector('#userText').value;
  const list = document.querySelector('#list');
  const listItem = document.createElement('li');
  listItem.textContent = userText;
  list.appendChild(listItem);

  const finshButton = document.createElement('button');
  finshButton.textContent = 'ferdig';
  finshButton.addEventListener('click', function (event) {
    listItem.style.textDecoration = 'line-through';
  });
  listItem.appendChild(finshButton);

  const delteButton = document.createElement('button');
  delteButton.textContent = 'slett';
  delteButton.addEventListener('click', function (event) {
    listItem.remove();
  });
  listItem.appendChild(delteButton);
});
