const IVA_RATE = 0.15;

// --- LISTA DE PRODUCTOS CON RUTAS DE IMÁGENES REALES ---
const productos = [
    { name: "Leche Entera", base: 1.20, iva: false, img: "leche.jpg", color: "#87badb" },
    { name: "Yogurt Natural", base: 2.50, iva: true, img: "yogurt.jpg", color: "#dbce87" },
    { name: "Huevos (30u)", base: 4.50, iva: false, img: "huevos.jpg", color: "#e4b1b1" },
    { name: "Celular Smartphone", base: 450.00, iva: true, img: "celular.avif", color: "#a487c9" },
    { name: "Botella de Alcohol", base: 35.00, iva: true, img: "botella.jpg", color: "#b88b80" },
    { name: "Base Maquillaje", base: 18.00, iva: true, img: "base.jpg", color: "#ffc7c7"},
    { name: "Servicio Computación", base: 30.00, iva: true, img: "servicio.jpg", color: "rgb(98, 116, 150)" },
    { name: "Libro", base: 15.00, iva: false, img: "libro.jpg", color: "#b48eb8" },
    { name: "Vehículo SUV", base: 22000.00, iva: true, img: "carro.png", color: "#746e69" },
    { name: "Computadora", base: 850.00, iva: true, img: "pc.webp", color: "#5a5a5a" },
    { name: "Salsa de Tomate", base: 1.60, iva: true, img: "salsa.png", color: "#8b5151"}
];

function init() {
    const grid = document.getElementById('grid-productos');
    const qrAdminContainer = document.getElementById('contenedor-qrs');

    productos.forEach((item, index) => {
        // 1. Crear tarjeta en catálogo
        const card = document.createElement('div');
        card.className = 'card';
        card.onclick = () => verDetalle(item);
        
        // Usamos la ruta de la imagen definida en el objeto
        const imgUrl = item.img; 
        
        card.innerHTML = `
            <img src="${imgUrl}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/300?text=Error+Imagen'">
            <h3>${item.name}</h3>
        `;
        grid.appendChild(card);

        // 2. Generar QR en el PANEL PRIVADO
        const qrDiv = document.createElement('div');
        qrDiv.className = 'qr-item';
        qrDiv.id = `qr-admin-${index}`;
        qrDiv.innerHTML = `<p>${item.name}</p>`;
        qrAdminContainer.appendChild(qrDiv);

        setTimeout(() => {
            new QRCode(document.getElementById(`qr-admin-${index}`), {
                text: window.location.href + "#" + item.name.replace(/ /g, ""),
                width: 100, height: 100
            });
        }, 100);
    });

    setTimeout(() => { document.getElementById('loader').style.display = 'none'; }, 1000);
}

function verDetalle(item) {
    const vistaCatalogo = document.getElementById('vista-catalogo');
    const vistaDetalle = document.getElementById('vista-detalle');
    const detalleContenido = document.getElementById('detalle-contenido');

    const valorIva = item.iva ? item.base * IVA_RATE : 0;
    const total = item.base + valorIva;
    
    // Aplicamos la imagen real también en la vista de detalle
    const imgUrl = item.img;

    detalleContenido.style.backgroundColor = item.color;
    detalleContenido.innerHTML = `
        <div class="detalle-card">
            <img src="${imgUrl}" class="detalle-img" onerror="this.src='https://via.placeholder.com/400?text=Sin+Imagen'">
            <div class="detalle-info">
                <span style="font-weight:700; color:#64748b">${item.iva ? 'IVA APLICABLE (15%)' : 'TARIFA 0%'}</span>
                <h1 style="font-size:2.5rem; margin-bottom:15px">${item.name}</h1>
                <p style="color:#64748b; margin-bottom:20px">Producto de alta calidad seleccionado para nuestro catálogo 2026.</p>
                <div style="font-size:3rem; font-weight:800; margin-bottom:10px">$${total.toFixed(2)}</div>
                <div style="background:#f1f5f9; padding:15px; border-radius:12px; font-size:0.9rem">
                    <p><strong>Base Imponible:</strong> $${item.base.toFixed(2)}</p>
                    <p><strong>IVA (15%):</strong> $${valorIva.toFixed(2)}</p>
                    <hr style="margin:10px 0; border:0; border-top:1px solid #ddd">
                    <p><strong>Total Final:</strong> $${total.toFixed(2)}</p>
                </div>
            </div>
        </div>
    `;

    vistaCatalogo.classList.add('hidden');
    vistaDetalle.classList.remove('hidden');
}

function irAlCatalogo() {
    document.getElementById('vista-catalogo').classList.remove('hidden');
    document.getElementById('vista-detalle').classList.add('hidden');
}

function abrirAdmin() { document.getElementById('panel-admin').classList.remove('hidden'); }
function cerrarAdmin() { document.getElementById('panel-admin').classList.add('hidden'); }

window.onload = init;