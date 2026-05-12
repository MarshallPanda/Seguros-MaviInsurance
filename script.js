// --- 1. ANIMACIONES DE SCROLL (REVEAL) ---
const revealElements = document.querySelectorAll('.reveal');

const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
        }
    });
}, {
    root: null,
    threshold: 0.1, 
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => scrollObserver.observe(el));

// --- 2. ANIMACIÓN DE LA BARRA DE NAVEGACIÓN ---
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    // Si hacemos scroll hacia abajo, la barra se encoge ligeramente y se hace más sólida
    if (window.scrollY > 50) {
        navbar.style.padding = window.innerWidth > 768 ? '10px 40px' : '10px 20px';
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        navbar.style.boxShadow = '0 10px 30px rgba(216, 27, 96, 0.15)';
    } else {
        navbar.style.padding = window.innerWidth > 768 ? '15px 40px' : '12px 20px';
        navbar.style.background = 'rgba(255, 255, 255, 0.7)';
        navbar.style.boxShadow = 'none';
    }
});

// --- 3. CONFIGURACIÓN DE FIREBASE ---
// Asegúrate de reemplazar esto con las llaves de tu proyecto Firebase
const firebaseConfig = {
    apiKey: "AIzaSyDFKfRqqCXncPac9pN68gLrkFuxEZtyoag",
    authDomain: "maviinsuranceweb.firebaseapp.com",
    projectId: "maviinsuranceweb",
    storageBucket: "maviinsuranceweb.firebasestorage.app",
    messagingSenderId: "900793248685",
    appId: "1:900793248685:web:5f0ae7a41981e2fbc3cf24"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// --- 4. MANEJO DEL FORMULARIO Y WHATSAPP ---
const form = document.getElementById('maviForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async (e) => {
    e.preventDefault(); 

    // Cambiar texto del botón a estado de carga
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `<span>Procesando...</span> <i class='fas fa-spinner fa-spin'></i>`;
    submitBtn.disabled = true;

    // Recolectar datos del cliente
    const formData = {
        nombre: document.getElementById('nombre').value.trim(),
        whatsapp: document.getElementById('whatsapp').value.trim(),
        servicio: document.getElementById('servicio').value,
        mensaje: document.getElementById('mensaje').value.trim(),
        fechaRegistro: firebase.firestore.FieldValue.serverTimestamp(), 
        estado: 'Pendiente' 
    };

    try {
        // A) Guardar lead en la base de datos Firestore
        await db.collection('leads').add(formData);

        // B) Armar el mensaje para enviar a WhatsApp
        const waNumber = "17863450994"; 
        const waMessage = `¡Hola MAVI Insurance! 👋\n\nSoy *${formData.nombre}* y estoy interesado en asesoría sobre *${formData.servicio}*.\n\nComentario adicional: "${formData.mensaje}"`;
        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(waMessage)}`;

        // C) Redirigir a WhatsApp
        window.location.href = waUrl;

    } catch (error) {
        console.error("Error al procesar la solicitud:", error);
        alert("Hubo un problema de conexión. Por favor, intenta de nuevo o escríbenos directo al WhatsApp.");
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
});