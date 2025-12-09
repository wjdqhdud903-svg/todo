const tasks = JSON.parse(localStorage.getItem('tasks')||'[]');
let showCompleted = true;

document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('toggleCompleted').addEventListener('click', ()=>{ showCompleted = !showCompleted; renderTasks(); });
document.getElementById('sortOption').addEventListener('change', renderTasks);

function save(){ localStorage.setItem('tasks', JSON.stringify(tasks)); }

function addTask(){
  const name = document.getElementById('taskName').value.trim();
  const deadline = document.getElementById('deadline').value;
  if(!name) return alert('할 일을 입력하세요.');
  if(!deadline) return alert('마감일을 선택하세요.');

  tasks.push({
    name,
    priority: Number(document.getElementById('priority').value),
    deadline,
    category: document.getElementById('category').value,
    completed:false
  });
  save();
  renderTasks();
  document.getElementById('taskName').value = '';
}

function completeTask(index){
  tasks[index].completed = !tasks[index].completed;
  save();
  renderTasks();
}

function deleteTask(index){
  if(confirm('정말 삭제할까요?')) {
    tasks.splice(index,1);
    save();
    renderTasks();
  }
}

function renderTasks(){
  const list = document.getElementById('taskList');
  const sort = document.getElementById('sortOption').value;
  let sorted = [...tasks];

  if(sort==='priority') sorted.sort((a,b)=>a.priority-b.priority);
  if(sort==='deadline') sorted.sort((a,b)=> new Date(a.deadline)-new Date(b.deadline));
  if(sort==='category') sorted.sort((a,b)=> a.category.localeCompare(b.category));

  list.innerHTML = '';
  sorted.forEach((t)=>{
    if(!showCompleted && t.completed) return;
    const idx = tasks.indexOf(t);
    const div = document.createElement('div');
    div.className = 'task' + (t.completed? ' completed':'');
    div.innerHTML = `
      <div>
        <strong>${t.name}</strong>
        <span class="tag">우선순위: ${t.priority} · 마감: ${t.deadline} · ${t.category}</span>
      </div>
      <div>
        <button onclick="completeTask(${idx})">${t.completed? '취소':'완료'}</button>
        <button onclick="deleteTask(${idx})" style="margin-left:8px">삭제</button>
      </div>
    `;
    list.appendChild(div);
  });
}

renderTasks();
