let tareas = [];
let contadorTotal = 0;
let contadorCompletadas = 0;

const inputTarea = document.getElementById('inputTarea');
const selectCategoria = document.getElementById('selectCategoria');
const inputOtra = document.getElementById('inputOtra');
const otraCategoria = document.getElementById('otraCategoria');
const mensajeError = document.getElementById('mensajeError');
const listaTareas = document.getElementById('listaTareas');
const listaVacia = document.getElementById('listaVacia');

selectCategoria.addEventListener('change', function() {
  console.log('Categoría seleccionada:', selectCategoria.value);
  if (selectCategoria.value === 'otra') {
    otraCategoria.style.display = 'block';
  } else {
    otraCategoria.style.display = 'none';
    inputOtra.value = '';
  }
});

document.getElementById('btnLimpiar').addEventListener('click', function() {
  const completadas = tareas.filter(t => t.hecha);
  if (completadas.length === 0) {
    mensajeError.textContent = 'no hay tareas completadas para limpiar';
    return;
  }
  const ok = confirm(`¿eliminar ${completadas.length} tarea(s) completada(s)?`);
  if (ok) {
    tareas = tareas.filter(t => !t.hecha);
    console.log('Tareas completadas eliminadas. Quedan:', tareas.length);
    renderizarLista();
    actualizarContador();
  }
});

function agregarTarea() {
  const texto = inputTarea.value.trim();
  let categoria = selectCategoria.value;

  if (categoria === 'otra') {
    categoria = inputOtra.value.trim();
  }

  if (texto === '') {
    mensajeError.textContent = 'el campo de tarea no puede estar vacío';
    console.log('Intento de agregar tarea vacía bloqueado');
    return;
  }

  mensajeError.textContent = '';

  const categoriaFinal = categoria || '📝 Sin categoría';

  const tarea = {
    id: Date.now(),
    texto: texto,
    categoria: categoriaFinal,
    hecha: false,
    urgente: false
  };

  tareas.push(tarea);
  console.log('Nueva tarea agregada:', tarea);

  inputTarea.value = '';
  selectCategoria.value = '';
  inputOtra.value = '';
  otraCategoria.style.display = 'none';

  renderizarLista();
  actualizarContador();
}

function marcarHecha(id) {
  const tarea = tareas.find(t => t.id === id);
  tarea.hecha = !tarea.hecha;
  console.log('Estado "hecha" cambiado en tarea id:', id, '→', tarea.hecha);
  renderizarLista();
  actualizarContador();
}

function marcarUrgente(id) {
  const tarea = tareas.find(t => t.id === id);
  tarea.urgente = !tarea.urgente;
  console.log('Estado "urgente" cambiado en tarea id:', id, '→', tarea.urgente);
  renderizarLista();
}

function eliminarTarea(id) {
  const ok = confirm('¿seguro que quieres eliminar esta tarea?');
  if (ok) {
    tareas = tareas.filter(t => t.id !== id);
    console.log('Tarea eliminada. Total restante:', tareas.length);
    renderizarLista();
    actualizarContador();
  }
}

function renderizarLista() {
  listaTareas.innerHTML = '';

  if (tareas.length === 0) {
    listaVacia.style.display = 'block';
    return;
  }

  listaVacia.style.display = 'none';

  tareas.forEach(function(tarea) {
    const li = document.createElement('li');
    li.classList.add('tarea-card');

    if (tarea.hecha) li.classList.add('hecha');
    if (tarea.urgente) li.classList.add('urgente');

    const partes = tarea.categoria.split(' ');
    const emoji = partes[0];

    li.innerHTML = `
      <span class="tarea-emoji">${emoji}</span>
      <span class="tarea-texto">${tarea.texto}</span>
      <div class="tarea-acciones">
        <button class="btn-hecha" onclick="marcarHecha(${tarea.id})">${tarea.hecha ? '✓ hecha' : 'hecha'}</button>
        <button class="btn-urgente" onclick="marcarUrgente(${tarea.id})">${tarea.urgente ? '🔴 urgente' : 'urgente'}</button>
        <button class="btn-eliminar" onclick="eliminarTarea(${tarea.id})">✕</button>
      </div>
    `;

    listaTareas.appendChild(li);
  });
}

function actualizarContador() {
  contadorTotal = tareas.length;
  contadorCompletadas = tareas.filter(t => t.hecha).length;

  document.getElementById('total').textContent = contadorTotal;
  document.getElementById('completadas').textContent = contadorCompletadas;

  console.log('Contador actualizado — completadas:', contadorCompletadas, '/ total:', contadorTotal);
}
