(() => {
  const STORAGE_KEY = 'todo-demo';
  const form = document.getElementById('new-todo-form');
  const input = document.getElementById('new-todo');
  const list = document.getElementById('todo-list');
  const count = document.getElementById('todo-count');
  const filterButtons = document.querySelectorAll('[data-filter]');

  let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  let filter = 'all';

  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));

  const render = () => {
    list.replaceChildren();
    todos
      .filter((t) => filter === 'all' || (filter === 'active' ? !t.done : t.done))
      .forEach((todo) => {
        const li = document.createElement('li');
        li.dataset.testid = 'todo-item';
        li.classList.toggle('done', todo.done);

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;
        checkbox.setAttribute('aria-label', `Complete ${todo.text}`);
        checkbox.addEventListener('change', () => {
          todo.done = checkbox.checked;
          save();
          render();
        });

        const text = document.createElement('span');
        text.textContent = todo.text;

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = 'Delete';
        remove.setAttribute('aria-label', `Delete ${todo.text}`);
        remove.addEventListener('click', () => {
          todos = todos.filter((t) => t.id !== todo.id);
          save();
          render();
        });

        li.append(checkbox, text, remove);
        list.append(li);
      });

    const left = todos.filter((t) => !t.done).length;
    count.textContent = `${left} ${left === 1 ? 'item' : 'items'} left`;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    todos.push({ id: Date.now(), text, done: false });
    input.value = '';
    save();
    render();
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      filter = button.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      render();
    });
  });

  render();
})();
