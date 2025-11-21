// Base de datos de reservaciones
const reservaciones = [
    {
        nombre: "NANCY SUJEY GOMEZ ESQUEDA",
        inicio: "01 diciembre",
        fin: "03 diciembre",
        habitacion: "Una cama King"
    },
    {
        nombre: "RYAN MARTIN RALEIGH",
        inicio: "01 diciembre",
        fin: "03 diciembre",
        habitacion: "Una cama King"
    }
];

// Referencias a elementos del DOM
const searchForm = document.getElementById('searchForm');
const nombreInput = document.getElementById('nombreInput');
const errorMessage = document.getElementById('errorMessage');
const reservationSection = document.getElementById('reservationSection');
const nombrePasajero = document.getElementById('nombrePasajero');
const fechasReservacion = document.getElementById('fechasReservacion');
const tipoHabitacion = document.getElementById('tipoHabitacion');

// Variables para la galería
let currentImageIndex = 0;
const images = [
    'img/1.avif',
    'img/2.avif',
    'img/3.avif',
    'img/4.avif',
    'img/5.avif',
    'img/6.avif'
];

// Función para normalizar nombres (eliminar espacios extra, convertir a mayúsculas)
function normalizarNombre(nombre) {
    return nombre.trim().toUpperCase().replace(/\s+/g, ' ');
}

// Función para buscar reservación
function buscarReservacion(nombreBuscado) {
    const nombreNormalizado = normalizarNombre(nombreBuscado);
    
    return reservaciones.find(reservacion => {
        const nombreReservacion = normalizarNombre(reservacion.nombre);
        return nombreReservacion === nombreNormalizado;
    });
}

// Función para mostrar error
function mostrarError() {
    errorMessage.style.display = 'block';
    reservationSection.style.display = 'none';
    
    // Scroll suave al mensaje de error
    setTimeout(() => {
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
}

// Función para mostrar reservación
function mostrarReservacion(reservacion) {
    errorMessage.style.display = 'none';
    
    // Llenar datos de la reservación
    nombrePasajero.textContent = reservacion.nombre;
    fechasReservacion.textContent = `Del ${reservacion.inicio} al ${reservacion.fin}`;
    tipoHabitacion.textContent = reservacion.habitacion;
    
    // Mostrar sección de reservación
    reservationSection.style.display = 'block';
    
    // Inicializar galería
    inicializarGaleria();
    
    // Scroll suave a la reservación
    setTimeout(() => {
        reservationSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Función para inicializar la galería
function inicializarGaleria() {
    const mainImage = document.getElementById('mainImage');
    const thumbnailContainer = document.getElementById('thumbnailContainer');
    
    // Limpiar thumbnails anteriores
    thumbnailContainer.innerHTML = '';
    
    // Establecer imagen principal
    if (images.length > 0) {
        currentImageIndex = 0;
        mainImage.src = images[0];
        mainImage.alt = 'Habitación Hilton Garden Inn';
        
        // Crear thumbnails
        images.forEach((imageSrc, index) => {
            const thumbnail = document.createElement('img');
            thumbnail.src = imageSrc;
            thumbnail.alt = `Habitación ${index + 1}`;
            thumbnail.className = 'thumbnail' + (index === 0 ? ' active' : '');
            thumbnail.addEventListener('click', () => cambiarImagen(index));
            thumbnailContainer.appendChild(thumbnail);
        });
    }
}

// Función para cambiar imagen
function cambiarImagen(index) {
    if (index < 0 || index >= images.length) return;
    
    currentImageIndex = index;
    const mainImage = document.getElementById('mainImage');
    mainImage.src = images[index];
    
    // Actualizar thumbnails activos
    const thumbnails = document.querySelectorAll('.thumbnail');
    thumbnails.forEach((thumb, i) => {
        if (i === index) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

// Función para imagen siguiente
function siguienteImagen() {
    const nextIndex = (currentImageIndex + 1) % images.length;
    cambiarImagen(nextIndex);
}

// Función para imagen anterior
function imagenAnterior() {
    const prevIndex = (currentImageIndex - 1 + images.length) % images.length;
    cambiarImagen(prevIndex);
}

// Event Listeners
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombreBuscado = nombreInput.value.trim();
    
    if (!nombreBuscado) {
        mostrarError();
        return;
    }
    
    const reservacion = buscarReservacion(nombreBuscado);
    
    if (reservacion) {
        mostrarReservacion(reservacion);
    } else {
        mostrarError();
    }
});

// Botones de navegación de la galería
document.addEventListener('DOMContentLoaded', () => {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', imagenAnterior);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', siguienteImagen);
    }
    
    // Navegación con teclado en la galería
    document.addEventListener('keydown', (e) => {
        if (reservationSection.style.display === 'block') {
            if (e.key === 'ArrowLeft') {
                imagenAnterior();
            } else if (e.key === 'ArrowRight') {
                siguienteImagen();
            }
        }
    });
});

// Limpiar búsqueda cuando el usuario empiece a escribir
nombreInput.addEventListener('input', () => {
    if (errorMessage.style.display === 'block') {
        errorMessage.style.display = 'none';
    }
});

