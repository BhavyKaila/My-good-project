export function initTodo() {
  const inputbar = document.getElementById('tasks');
  const toAddTasks = document.getElementById('toAddTasks');
  const container = document.getElementById('Maintasks');
  const taskprogresstext = document.getElementById('taskprogresstext');
  const progressbarInnerFilling = document.querySelector('.progressbarInnerFilling');

  if (!toAddTasks || !inputbar || !container) return;

  let editIndex = null;

  function addTasks(event) {
    if (event) event.preventDefault();

    const text = inputbar.value.trim();
    if (text === '') return;

    const li = document.createElement('li');
    li.className = 'MainTask slide-in';
    li.innerHTML = `
      <input type="checkbox" class="checkbox" />
      <span id="taskText">${text}</span>
      <button class="edit"><i class="fa-solid fa-pen"></i></button>
      <button class="delete"><i class="fa-solid fa-trash"></i></button>
    `;

    if (editIndex !== null) {
      container.insertBefore(li, container.children[editIndex]);
      editIndex = null;
    } else {
      container.appendChild(li);
    }

    inputbar.value = '';
    inputbar.focus();

    attachTaskEvents(li);
    updateProgress();
    saveTasks();
  }

  function attachTaskEvents(task) {
    const checkbox = task.querySelector('.checkbox');
    const textbox = task.querySelector('#taskText');
    const editBtn = task.querySelector('.edit');
    const delBtn = task.querySelector('.delete');

    checkbox.addEventListener('change', () => {
      const done = checkbox.checked;
      textbox.style.textDecoration = done ? 'line-through' : 'none';
      textbox.style.opacity = done ? '0.7' : '1';
      updateProgress();
      saveTasks();
    });

    delBtn.addEventListener('click', () => {
      task.classList.remove('slide-in');
      task.classList.add('fade-out');
      task.addEventListener('animationend', () => {
        task.remove();
        updateProgress();
        saveTasks();
      });
    });

    editBtn.addEventListener('click', () => {
      editIndex = [...container.children].indexOf(task);
      inputbar.value = textbox.innerText;
      inputbar.focus();
      task.remove();
      updateProgress();
      saveTasks();
    });
  }

  function updateProgress() {
    const total = container.children.length;
    const done = container.querySelectorAll('.checkbox:checked').length;
    const percent = total > 0 ? (done / total) * 100 : 0;

    taskprogresstext.textContent = total
      ? `${done}/${total}`
      : 'No tasks yet';

    progressbarInnerFilling.style.width = `${percent}%`;
  }

  function saveTasks() {
    const data = [...container.querySelectorAll('.MainTask')].map((task) => ({
      text: task.querySelector('#taskText').innerText,
      checked: task.querySelector('.checkbox').checked,
    }));
    localStorage.setItem('tasks', JSON.stringify(data));
  }

  function loadTasks() {
    const data = JSON.parse(localStorage.getItem('tasks')) || [];
    data.forEach(({ text, checked }) => {
      const li = document.createElement('li');
      li.className = 'MainTask';
      li.innerHTML = `
        <input type="checkbox" class="checkbox" ${checked ? 'checked' : ''}/>
        <span id="taskText" style="${checked ? 'text-decoration: line-through; opacity: 0.7;' : ''}">${text}</span>
        <button class="edit"><i class="fa-solid fa-pen"></i></button>
        <button class="delete"><i class="fa-solid fa-trash"></i></button>
      `;
      container.appendChild(li);
      attachTaskEvents(li);
    });
    updateProgress();
  }

  // init
  loadTasks();
  toAddTasks.addEventListener('submit', addTasks);
}
