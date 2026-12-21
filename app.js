async function loadBio() {
  try {
    const response = await fetch('./bio.json');
    if (!response.ok) {
      throw new Error('Ошибка загрузки bio.json: ' + response.status);
    }
    const bio = await response.json();
    console.log('bio.json:', bio);
  } catch (error) {
    console.error(error.message);
  }
}

async function loadCharacters() {
  const container = document.getElementById('characters');
  if (!container) {
    return;
  }

  try {
    const response = await fetch('./characters.json');
    if (!response.ok) {
      throw new Error('Ошибка загрузки characters.json: ' + response.status);
    }

    const characters = await response.json();
    container.innerHTML = '';

    for (let i = 0; i < characters.length; i++) {
      const person = characters[i];

      const card = document.createElement('div');
      card.className = 'character-card';

      const img = document.createElement('img');
      img.src = person.person_photo;
      img.alt = person.name;
      img.width = 240;
      img.onerror = function () {
        img.style.display = 'none';
        const fallback = document.createElement('p');
        fallback.textContent = 'Фото не загрузилось';
        card.prepend(fallback);
      };

      const title = document.createElement('h3');
      title.textContent = person.name;

      const role = document.createElement('p');
      role.textContent = person.role;

      card.appendChild(img);
      card.appendChild(title);
      card.appendChild(role);
      container.appendChild(card);
    }
  } catch (error) {
    container.textContent = 'Не удалось загрузить персонажей';
    console.error(error.message);
  }
}

function initTodoSlider() {
  const idEl = document.getElementById('todo-id');
  const titleEl = document.getElementById('todo-title');
  const statusEl = document.getElementById('todo-status');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  if (!idEl || !titleEl || !statusEl || !prevBtn || !nextBtn) {
    return;
  }

  const MIN_ID = 1;
  const MAX_ID = 200;
  let currentId = MIN_ID;

  async function fetchTodo(number) {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos/' + number);
      if (!response.ok) {
        throw new Error('Ошибка загрузки todo #' + number);
      }

      const todo = await response.json();
      currentId = todo.id;

      idEl.textContent = 'ID: ' + todo.id;
      titleEl.textContent = todo.title;
      statusEl.textContent = todo.completed ? 'Статус: выполнено' : 'Статус: не выполнено';
    } catch (error) {
      statusEl.textContent = 'Ошибка при загрузке задачи';
      console.error(error.message);
    }
  }

  function changeTodo(step) {
    let nextId = currentId + step;
    if (nextId > MAX_ID) {
      nextId = MIN_ID;
    }
    if (nextId < MIN_ID) {
      nextId = MAX_ID;
    }
    fetchTodo(nextId);
  }

  prevBtn.addEventListener('click', function () {
    changeTodo(-1);
  });

  nextBtn.addEventListener('click', function () {
    changeTodo(1);
  });

  fetchTodo(currentId);
}

loadBio();
loadCharacters();
initTodoSlider();
