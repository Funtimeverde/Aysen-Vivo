/* ========================================
   VARIABLES GLOBALES
   ======================================== */

const experiencias = [
    {
        id: 1,
        nombre: 'Capillas de Mármol',
        ubicacion: 'Puerto Río Tranquilo',
        categoria: 'navegacion',
        precio: 45000,
        cupos: 8,
        imagen: 'https://via.placeholder.com/300x200?text=Capillas+de+Mármol'
    },
    {
        id: 2,
        nombre: 'Cerro Castillo',
        ubicacion: 'Villa Cerro Castillo',
        categoria: 'trekking',
        precio: 60000,
        cupos: 6,
        imagen: 'https://via.placeholder.com/300x200?text=Cerro+Castillo'
    },
    {
        id: 3,
        nombre: 'Pesca con Mosca',
        ubicacion: 'Río Simpson',
        categoria: 'pesca',
        precio: 50000,
        cupos: 5,
        imagen: 'https://via.placeholder.com/300x200?text=Pesca+con+Mosca'
    },
    {
        id: 4,
        nombre: 'Patrimonio Cultural',
        ubicacion: 'Cochrane',
        categoria: 'cultura',
        precio: 25000,
        cupos: 10,
        imagen: 'https://via.placeholder.com/300x200?text=Patrimonio+Cultural'
    },
    {
        id: 5,
        nombre: 'Kayak en Fiordos',
        ubicacion: 'Caleta Tortel',
        categoria: 'navegacion',
        precio: 55000,
        cupos: 7,
        imagen: 'https://via.placeholder.com/300x200?text=Kayak+en+Fiordos'
    },
    {
        id: 6,
        nombre: 'Avistamiento de Fauna',
        ubicacion: 'Laguna San Rafael',
        categoria: 'navegacion',
        precio: 65000,
        cupos: 4,
        imagen: 'https://via.placeholder.com/300x200?text=Avistamiento+Fauna'
    }
];

/* ========================================
   FUNCIONES PRINCIPALES
   ======================================== */

/**
 * Inicializa la aplicación
 */
function inicializarApp() {
    renderizarExperiencias(experiencias);
    llenarSelectExperiencias();
    agregarEventListeners();
}

/**
 * Renderiza las experiencias en el DOM
 * @param {Array} lista - Array de experiencias a mostrar
 */
function renderizarExperiencias(lista) {
    const grid = document.querySelector('.experiences-grid');
    grid.innerHTML = '';

    if (lista.length === 0) {
        grid.innerHTML = '<p class="no-results">No hay experiencias disponibles</p>';
        return;
    }

    lista.forEach(exp => {
        const card = crearTarjetaExperiencia(exp);
        grid.appendChild(card);
    });
}

/**
 * Crea una tarjeta de experiencia
 * @param {Object} exp - Objeto de experiencia
 * @returns {HTMLElement} Elemento de la tarjeta
 */
function crearTarjetaExperiencia(exp) {
    const article = document.createElement('article');
    article.className = 'experience-card';
    article.innerHTML = `
        <div class="card-image">
            <img src="${exp.imagen}" alt="${exp.nombre} - ${exp.ubicacion}">
        </div>
        <div class="card-content">
            <h3>${exp.nombre}</h3>
            <p class="location">📍 ${exp.ubicacion}</p>
            <p class="category">${exp.categoria.charAt(0).toUpperCase() + exp.categoria.slice(1)}</p>
            <p class="price">$${exp.precio.toLocaleString('es-CL')}</p>
            <p class="capacity">Cupos: ${exp.cupos}</p>
            <button class="btn-primary" data-id="${exp.id}">Ver más</button>
        </div>
    `;
    return article;
}

/**
 * Llena el select de experiencias en el formulario
 */
function llenarSelectExperiencias() {
    const select = document.getElementById('experiencia');
    experiencias.forEach(exp => {
        const option = document.createElement('option');
        option.value = exp.id;
        option.textContent = exp.nombre;
        select.appendChild(option);
    });
}

/**
 * Filtra experiencias por categoría
 * @param {String} categoria - Categoría a filtrar
 */
function filtrarExperiencias(categoria) {
    if (categoria === 'todos') {
        renderizarExperiencias(experiencias);
    } else {
        const filtradas = experiencias.filter(exp => exp.categoria === categoria);
        renderizarExperiencias(filtradas);
    }
}

/**
 * Valida el formulario de reserva
 * @returns {Boolean} true si es válido, false si no
 */
function validarFormulario() {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const experiencia = document.getElementById('experiencia').value;
    const personas = document.getElementById('personas').value;
    const fecha = document.getElementById('fecha').value;

    let esValido = true;

    // Limpiar mensajes de error previos
    document.querySelectorAll('.error-message').forEach(msg => msg.remove());
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));

    // Validar nombre
    if (nombre === '') {
        mostrarError('nombre', 'El nombre es requerido');
        esValido = false;
    }

    // Validar email
    if (!validarEmail(email)) {
        mostrarError('email', 'El email no es válido');
        esValido = false;
    }

    // Validar experiencia
    if (experiencia === '') {
        mostrarError('experiencia', 'Debes seleccionar una experiencia');
        esValido = false;
    }

    // Validar personas
    if (personas === '') {
        mostrarError('personas', 'Debes seleccionar cantidad de personas');
        esValido = false;
    }

    // Validar fecha
    if (fecha === '') {
        mostrarError('fecha', 'Debes seleccionar una fecha');
        esValido = false;
    }

    return esValido;
}

/**
 * Valida formato de email
 * @param {String} email - Email a validar
 * @returns {Boolean} true si es válido
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/**
 * Muestra mensaje de error en campo
 * @param {String} idCampo - ID del campo
 * @param {String} mensaje - Mensaje de error
 */
function mostrarError(idCampo, mensaje) {
    const campo = document.getElementById(idCampo);
    campo.classList.add('error');

    const error = document.createElement('span');
    error.className = 'error-message';
    error.textContent = mensaje;
    campo.parentNode.appendChild(error);
}

/**
 * Muestra el mensaje de confirmación
 */
function mostrarConfirmacion() {
    const confirmacion = document.querySelector('.form-success');
    confirmacion.classList.add('show');

    setTimeout(() => {
        confirmacion.classList.remove('show');
    }, 3000);
}

/**
 * Limpia el formulario
 */
function limpiarFormulario() {
    document.getElementById('formularioReserva').reset();
}

/**
 * Agrega los event listeners
 */
function agregarEventListeners() {
    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filtrarExperiencias(this.dataset.filter);
        });
    });

    // Formulario
    document.getElementById('formularioReserva').addEventListener('submit', function(e) {
        e.preventDefault();

        if (validarFormulario()) {
            mostrarConfirmacion();
            limpiarFormulario();
        }
    });

    // Botones "Ver más"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('btn-primary')) {
            const id = e.target.dataset.id;
            const exp = experiencias.find(e => e.id == id);
            if (exp) {
                document.getElementById('experiencia').value = exp.id;
                document.getElementById('reservas').scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

/* ========================================
   INICIALIZACIÓN AL CARGAR LA PÁGINA
   ======================================== */

document.addEventListener('DOMContentLoaded', inicializarApp);