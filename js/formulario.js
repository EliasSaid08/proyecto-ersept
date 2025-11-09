const localidadesTucuman = [
    "San Miguel de Tucumán", "Yerba Buena", "Tafí Viejo", "Banda del Río Salí",
    "Alderetes", "Aguilares", "Concepción", "Monteros", "Famaillá", "Lules",
    "Simoca", "Trancas", "Burruyacú", "Cruz Alta", "La Cocha", "Graneros",
    "Alberdi", "Chicligasta", "Juan Bautista Alberdi", "Leales", "Río Chico",
    "Capital", "Tafí del Valle", "San Pedro de Colalao", "El Manantial",
    "Villa Nougués", "San Javier", "Raco", "El Cadillal", "Villa Quinteros",
    "Los Ralos", "El Mollar", "Amaicha del Valle", "Colombres", "La Florida",
    "Villa Belgrano", "Los Nogales", "San Andrés", "Villa de Leales",
    "Atahona", "Los Sarmientos", "El Bracho", "Delfín Gallo", "Las Talas",
    "Los Pérez", "Villa Padre Monti", "Villa Clodomiro Hileret", "El Naranjo",
    "Los Puestos", "Santa Rosa de Leales", "Villa de Chicligasta",
    "Villa Benjamín Aráoz", "Villa Burruyacú", "El Chañar", "La Ramada",
    "San José de la Cocha", "Villa de Trancas", "Los Sosa", "El Polear",
    "Villa de Graneros", "San Ignacio", "Villa de Río Chico", "Los Pizarros",
    "Villa de Alberdi", "El Mojón", "Villa de Leales", "Los Zazos",
    "Villa de Famaillá", "El Naranjito", "Villa de Monteros", "Los Alisos",
    "Villa de Simoca", "El Timbó", "Villa de Tafí del Valle", "Los Reartes",
    "Villa de Burruyacú", "El Cercado", "Villa de Cruz Alta", "Los Varela",
    "Villa de La Cocha", "El Durazno", "Villa de Graneros", "Los Corrales",
    "Villa de Juan Bautista Alberdi", "El Molino", "Villa de Leales", "Los Álamos",
    "Villa de Río Chico", "El Puestito", "Villa de Trancas", "Los Sauces",
    "Villa de Yerba Buena", "El Sunchal", "Villa 9 de Julio", "Los Altos",
    "Villa Mariano Moreno", "El Tajamar", "Villa Mitre", "Los Aguirre",
    "Villa Carmela", "El Triunfo", "Villa Luján", "Los Gómez", "Villa Alem",
    "El Manzano", "Villa Urquiza", "Los Ríos", "Villa Muñecas", "El Ojo",
    "Villa Nueva", "Los Pinos", "Villa San Antonio", "El Paraíso", "Villa Adela",
    "Los Lapachos", "Villa María", "El Progreso", "Villa del Rosario", "Los Molles"
];

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

const mobileLinks = mobileMenu.querySelectorAll('a');
mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
    });
});

function cargarLocalidades() {
    const selectLocalidad = document.getElementById('localidad');
    
    localidadesTucuman.sort();
    
    localidadesTucuman.forEach(localidad => {
        const option = document.createElement('option');
        option.value = localidad;
        option.textContent = localidad;
        selectLocalidad.appendChild(option);
    });
}

function validateDNI(dni) {
    const dniRegex = /^[0-9]{7,8}$/;
    return dniRegex.test(dni);
}

function validatePhone(phone) {
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return cleanPhone.length >= 8 && /^[\+]?[0-9]+$/.test(cleanPhone);
}

function validateEmail(email) {
    if (!email) return true;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateText(text, minLength) {
    return text.trim().length >= minLength;
}

function showError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.add('error');
    error.textContent = message;
    error.classList.add('show');
}

function hideError(inputId, errorId) {
    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);
    input.classList.remove('error');
    error.classList.remove('show');
}

document.getElementById('dni').addEventListener('input', function() {
    if (this.value && !validateDNI(this.value)) {
        showError('dni', 'dniError', 'El DNI debe tener 7 u 8 dígitos numéricos');
    } else {
        hideError('dni', 'dniError');
    }
});

document.getElementById('telefono').addEventListener('input', function() {
    if (this.value && !validatePhone(this.value)) {
        showError('telefono', 'telefonoError', 'Ingrese un teléfono válido (mínimo 8 dígitos)');
    } else {
        hideError('telefono', 'telefonoError');
    }
});

document.getElementById('correo').addEventListener('input', function() {
    if (this.value && !validateEmail(this.value)) {
        showError('correo', 'correoError', 'Ingrese un correo electrónico válido');
    } else {
        hideError('correo', 'correoError');
    }
});

document.getElementById('nombreCompleto').addEventListener('input', function() {
    if (this.value && !validateText(this.value, 3)) {
        showError('nombreCompleto', 'nombreError', 'El nombre debe tener al menos 3 caracteres');
    } else {
        hideError('nombreCompleto', 'nombreError');
    }
});

document.getElementById('localidad').addEventListener('change', function() {
    if (!this.value) {
        showError('localidad', 'localidadError', 'Debe seleccionar una localidad');
    } else {
        hideError('localidad', 'localidadError');
    }
});

document.getElementById('direccion').addEventListener('input', function() {
    if (this.value && !validateText(this.value, 5)) {
        showError('direccion', 'direccionError', 'La dirección debe tener al menos 5 caracteres');
    } else {
        hideError('direccion', 'direccionError');
    }
});

document.getElementById('empresa').addEventListener('change', function() {
    if (!this.value) {
        showError('empresa', 'empresaError', 'Debe seleccionar una empresa');
    } else {
        hideError('empresa', 'empresaError');
    }
});

document.getElementById('numeroServicio').addEventListener('input', function() {
    if (this.value && !validateText(this.value, 3)) {
        showError('numeroServicio', 'numeroServicioError', 'El número de servicio debe tener al menos 3 caracteres');
    } else {
        hideError('numeroServicio', 'numeroServicioError');
    }
});

document.getElementById('declaracion').addEventListener('input', function() {
    if (this.value && !validateText(this.value, 10)) {
        showError('declaracion', 'declaracionError', 'La declaración debe tener al menos 10 caracteres');
    } else {
        hideError('declaracion', 'declaracionError');
    }
});

const SUPABASE_URL = 'https://obxinmwtmexsvgdxavel.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ieGlubXd0bWV4c3ZnZHhhdmVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI2NTc5OTIsImV4cCI6MjA3ODIzMzk5Mn0.ZTmoT6UIkTFljuVtZcm0VWfX4KpRHYNRIfW8Rq40YFc';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let selectedFile = null;

async function initNumeroReclamo() {
    try {
        const { data, error } = await supabase
            .from('reclamos')
            .select('numero_reclamo')
            .order('numero_reclamo', { ascending: false })
            .limit(1);

        if (error && error.code !== 'PGRST116') throw error;

        const ultimoNumero = data && data.length > 0 ? data[0].numero_reclamo : 0;
        const nuevoNumero = ultimoNumero + 1;
        document.getElementById('numeroReclamo').value = nuevoNumero.toString().padStart(6, '0');
    } catch (error) {
        console.error('Error al obtener número de reclamo:', error);
        document.getElementById('numeroReclamo').value = '000001';
    }
}

document.getElementById('factura').addEventListener('change', function(e) {
    selectedFile = e.target.files[0];
    const fileNameDiv = document.getElementById('fileName');
    if (selectedFile) {
        fileNameDiv.textContent = `Archivo seleccionado: ${selectedFile.name}`;
    } else {
        fileNameDiv.textContent = '';
    }
});

function showAlert(message, type) {
    const alert = document.getElementById('alert');
    alert.textContent = message;
    alert.className = `alert alert-${type}`;
    alert.style.display = 'block';
    
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

async function uploadImage(file, numeroReclamo) {
    if (!file) return null;

    const fileExt = file.name.split('.').pop();
    const fileName = `${numeroReclamo}_${Date.now()}.${fileExt}`;
    const filePath = `facturas/${fileName}`;

    const { data, error } = await supabase.storage
        .from('reclamos-facturas')
        .upload(filePath, file);

    if (error) throw error;

    const { data: urlData } = supabase.storage
        .from('reclamos-facturas')
        .getPublicUrl(filePath);

    return urlData.publicUrl;
}

document.getElementById('reclamoForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    let hasErrors = false;

    const dni = document.getElementById('dni').value;
    const telefono = document.getElementById('telefono').value;
    const nombreCompleto = document.getElementById('nombreCompleto').value;
    const correo = document.getElementById('correo').value;
    const localidad = document.getElementById('localidad').value;
    const direccion = document.getElementById('direccion').value;
    const empresa = document.getElementById('empresa').value;
    const numeroServicio = document.getElementById('numeroServicio').value;
    const declaracion = document.getElementById('declaracion').value;

    if (!validateDNI(dni)) {
        showError('dni', 'dniError', 'El DNI debe tener 7 u 8 dígitos numéricos');
        hasErrors = true;
    }

    if (!validatePhone(telefono)) {
        showError('telefono', 'telefonoError', 'Ingrese un teléfono válido (mínimo 8 dígitos)');
        hasErrors = true;
    }

    if (!validateText(nombreCompleto, 3)) {
        showError('nombreCompleto', 'nombreError', 'El nombre debe tener al menos 3 caracteres');
        hasErrors = true;
    }

    if (correo && !validateEmail(correo)) {
        showError('correo', 'correoError', 'Ingrese un correo electrónico válido');
        hasErrors = true;
    }

    if (!localidad) {
        showError('localidad', 'localidadError', 'Debe seleccionar una localidad');
        hasErrors = true;
    }

    if (!validateText(direccion, 5)) {
        showError('direccion', 'direccionError', 'La dirección debe tener al menos 5 caracteres');
        hasErrors = true;
    }

    if (!empresa) {
        showError('empresa', 'empresaError', 'Debe seleccionar una empresa');
        hasErrors = true;
    }

    if (!validateText(numeroServicio, 3)) {
        showError('numeroServicio', 'numeroServicioError', 'El número de servicio debe tener al menos 3 caracteres');
        hasErrors = true;
    }

    if (!validateText(declaracion, 10)) {
        showError('declaracion', 'declaracionError', 'La declaración debe tener al menos 10 caracteres');
        hasErrors = true;
    }

    if (hasErrors) {
        showAlert('Por favor, corrija los errores en el formulario antes de enviar', 'error');
        return;
    }

    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Enviando...';

    try {
        const numeroReclamo = parseInt(document.getElementById('numeroReclamo').value);
        
        let facturaUrl = null;
        if (selectedFile) {
            facturaUrl = await uploadImage(selectedFile, numeroReclamo);
        }

        const { data, error } = await supabase
            .from('reclamos')
            .insert([{
                numero_reclamo: numeroReclamo,
                dni: dni,
                correo: correo,
                nombre_completo: nombreCompleto,
                localidad: localidad,
                telefono: telefono,
                direccion: direccion,
                empresa_prestadora: empresa,
                numero_servicio: numeroServicio,
                declaracion_reclamo: declaracion,
                factura_url: facturaUrl
            }]);

        if (error) throw error;

        showAlert('¡Reclamo enviado exitosamente! Número de reclamo: ' + numeroReclamo.toString().padStart(6, '0'), 'success');
        
        document.getElementById('reclamoForm').reset();
        selectedFile = null;
        document.getElementById('fileName').textContent = '';
        
        await initNumeroReclamo();

    } catch (error) {
        console.error('Error al enviar reclamo:', error);
        showAlert('Error al enviar el reclamo. Por favor, intente nuevamente.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Reclamo';
    }
});

document.addEventListener('DOMContentLoaded', function() {
    cargarLocalidades();
    initNumeroReclamo();
});