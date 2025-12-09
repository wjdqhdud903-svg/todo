let persons = [];

document.getElementById('addPersonBtn').addEventListener('click', ()=>{
  const name = document.getElementById('personName').value.trim();
  if(!name) return;
  persons.push({name, blocks:[]});
  document.getElementById('personName').value = '';
  renderPersons();
});

function renderPersons(){
  const list = document.getElementById('personList');
  list.innerHTML = '';
  persons.forEach((p,i)=>{
    const div = document.createElement('div');
    div.className = 'person-box';
    let blocksHtml = p.blocks.map((b,bi)=>`<div>${b.start}~${b.end} <button onclick="deleteBlock(${i},${bi})">삭제</button></div>`).join('');
    if(!blocksHtml) blocksHtml = '<i>불가 시간이 없습니다.</i>';
    div.innerHTML = `
      <strong>${p.name}</strong><br>
      <input type="time" id="blockStart_${i}"> <input type="time" id="blockEnd_${i}">
      <button onclick="addBlock(${i})">불가 시간 추가</button>
      <div style="margin-top:8px">${blocksHtml}</div>
    `;
    list.appendChild(div);
  });
}

function addBlock(index){
  const s = document.getElementById('blockStart_'+index).value;
  const e = document.getElementById('blockEnd_'+index).value;
  if(!s||!e) return;
  persons[index].blocks.push({start:s,end:e});
  renderPersons();
}

function deleteBlock(pIndex,bIndex){
  persons[pIndex].blocks.splice(bIndex,1);
  renderPersons();
}

document.getElementById('calcBtn').addEventListener('click', calculate);

function isAvailable(person, time){
  for(const b of person.blocks){
    if(time >= b.start && time < b.end) return false;
  }
  return true;
}

function add30(timeStr){
  let [h,m]=timeStr.split(':').map(Number);
  m+=30;
  if(m>=60){h+=1; m-=60;}
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;
}

function calculate(){
  const start = document.getElementById('eventStart').value;
  const end = document.getElementById('eventEnd').value;
  if(!start||!end) return alert('행사 시간대를 설정하세요.');

  let current = start;
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = '';
  while(current < end){
    const next = add30(current);
    const avail = persons.filter(p=>isAvailable(p,current)).map(p=>p.name);
    const box = document.createElement('div');
    box.className = 'time-box';
    box.innerHTML = `<strong>${current} ~ ${next}</strong><br>가능한 인원: ${avail.length?avail.join(', '):'없음'}`;
    resultDiv.appendChild(box);
    current = next;
  }
}
