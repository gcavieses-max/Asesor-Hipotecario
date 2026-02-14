/* Cliente ligero para plataforma estática (localStorage) */
const STORAGE_KEY = 'edu_rooms_v1';
const SAMPLE_ROOMS = {
  mat101: { id: 'mat101', name: 'Matemáticas 101', materials: [{title:'Apuntes: Álgebra básica', url:'materials/sample-material.html'}], roster: [], quiz: [{id:'q1',text:'¿2+2=?',options:['3','4','5'],answer:1}]},
  his201: { id: 'his201', name: 'Historia 201', materials: [], roster: [], quiz: []},
  fis301: { id: 'fis301', name: 'Física 301', materials: [], roster: [], quiz: []}
};

function loadRooms(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(!raw){ localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ROOMS)); return SAMPLE_ROOMS; }
  try { return JSON.parse(raw); } catch(e){ localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_ROOMS)); return SAMPLE_ROOMS; }
}
function saveRooms(r){ localStorage.setItem(STORAGE_KEY, JSON.stringify(r)); }

/* Index page */
function renderRoomsIndex(){
  const list = document.getElementById('rooms-list');
  if(!list) return;
  const rooms = loadRooms();
  list.innerHTML = Object.values(rooms).map(r=>`<li><strong>${r.name}</strong><a class="secondary" href="classroom.html?room=${r.id}">Entrar</a></li>`).join('');
}

/* Classroom page */
function qs(name){ return new URLSearchParams(location.search).get(name); }
function renderClassroom(){
  const roomId = qs('room');
  const rooms = loadRooms();
  const room = rooms[roomId];
  const title = document.getElementById('room-title');
  if(!room || !title) return;
  title.textContent = room.name;
  renderRoster(room);
  renderMaterials(room);
  renderQuiz(room);
}
function renderRoster(room){
  const rosterEl = document.getElementById('roster');
  rosterEl.innerHTML = room.roster.length ? room.roster.map(n=>`<li>${escapeHtml(n)}</li>`).join('') : '<li><em>No hay alumnos aún.</em></li>';
}
function joinRoom(){
  const nameInput = document.getElementById('student-name');
  const name = nameInput.value.trim();
  if(!name) return alert('Ingresa tu nombre');
  const roomId = qs('room');
  const rooms = loadRooms();
  const room = rooms[roomId];
  if(!room.roster.includes(name)) room.roster.push(name);
  saveRooms(rooms);
  document.getElementById('joined-as').classList.remove('hidden');
  document.getElementById('joined-as').textContent = `Te has unido como ${name}`;
  renderRoster(room);
}
function renderMaterials(room){
  const list = document.getElementById('materials-list');
  list.innerHTML = room.materials.length ? room.materials.map((m,idx)=>`<li><a href="${m.url}" target="_blank">${escapeHtml(m.title)}</a></li>`).join('') : '<li><em>No hay materiales.</em></li>';
}
function addMaterial(){
  const t = document.getElementById('mat-title').value.trim();
  const u = document.getElementById('mat-url').value.trim();
  if(!t||!u) return alert('Título y URL son requeridos');
  const roomId = qs('room');
  const rooms = loadRooms();
  rooms[roomId].materials.push({title:t,url:u});
  saveRooms(rooms);
  renderMaterials(rooms[roomId]);
  document.getElementById('mat-title').value='';
  document.getElementById('mat-url').value='';
}

/* Quiz */
function renderQuiz(room){
  const qa = document.getElementById('quiz-area');
  const results = document.getElementById('results-area');
  if(!room.quiz.length){ qa.innerHTML='<p><em>No hay prueba en esta sala.</em></p>'; results.innerHTML=''; return; }
  qa.innerHTML = room.quiz.map(q=>{
    return `<div class="q"><p><strong>${escapeHtml(q.text)}</strong></p>${q.options.map((o,i)=>`<label><input type="radio" name="${q.id}" value="${i}"> ${escapeHtml(o)}</label>`).join('')}</div>`;
  }).join('') + '<button id="submit-quiz">Enviar prueba</button>';
  document.getElementById('submit-quiz').onclick = ()=>submitQuiz(room);
  // show past result if any
  const stored = localStorage.getItem(`result_${room.id}`);
  results.innerHTML = stored ? `<div class="info">Resultado previo: ${stored}</div>` : '';
}
function submitQuiz(room){
  const answers = [];
  let score = 0;
  room.quiz.forEach(q=>{
    const sel = document.querySelector(`input[name="${q.id}"]:checked`);
    const val = sel ? Number(sel.value) : null;
    answers.push(val);
    if(val === q.answer) score++;
  });
  const pct = Math.round((score/room.quiz.length)*100);
  localStorage.setItem(`result_${room.id}`, `${score}/${room.quiz.length} (${pct}%)`);
  document.getElementById('results-area').innerHTML = `<div class="info">Has sacado ${score}/${room.quiz.length} — ${pct}%</div>`;
}

/* Utility */
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c])); }

/* UI wiring */
document.addEventListener('DOMContentLoaded', ()=>{
  renderRoomsIndex();
  // index page teacher mode
  const teacherToggle = document.getElementById('teacher-mode');
  if(teacherToggle){
    teacherToggle.addEventListener('change', e=>{
      document.querySelectorAll('.teacher').forEach(el=>el.classList.toggle('hidden', !e.target.checked));
    });
  }
  // classroom page wiring
  if(qs('room')){
    renderClassroom();
    const joinBtn = document.getElementById('join-btn'); if(joinBtn) joinBtn.addEventListener('click', joinRoom);
    const addMatBtn = document.getElementById('add-mat-btn'); if(addMatBtn) addMatBtn.addEventListener('click', addMaterial);
  }
});
