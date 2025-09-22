let orderCount = 0;
let currentOrderIndex = 0;

const orders = [
    { name: "Karla", text: "2x hamburguesas, 1x Coca Cola" },
    { name: "Dereck", text: "1x pizza, 2x papas fritas" },
    { name: "Ethan", text: "3x tacos, 1x agua" },
    { name: "Pablo", text: "1x hot dog, 1x fresco natural" }
];

function playSound(id) {
    const sound = document.getElementById(id);
    if (sound) {
        sound.currentTime = 0;
        sound.play().catch((e) => {
            alert("Error al reproducir el sonido: " + e.message);
        });
    }
}

function playClientAndAddOrder() {
    playSound('button1');

    const order = orders[currentOrderIndex];
    const clientSpeech = document.getElementById('clientSpeech');
    clientSpeech.innerHTML = `${order.text} <br /> <button class="audio-button" onclick="playClientAndAddOrder()">🔊</button>`;

    orderCount++;
    const orderBox = document.getElementById('orderBox');
    const message = `${orderCount}. ${order.name}: ${order.text}`;
    const p = document.createElement("p");
    p.textContent = message;
    orderBox.appendChild(p);
    orderBox.scrollTop = orderBox.scrollHeight;

    currentOrderIndex = (currentOrderIndex + 1) % orders.length;
}

function clearOrders() {
    const orderBox = document.getElementById('orderBox');
    orderBox.innerHTML = "<strong>Pedidos:</strong><br />";
    orderCount = 0;
    currentOrderIndex = 0;

    const clientSpeech = document.getElementById('clientSpeech');
    clientSpeech.innerHTML = `¡Quiero una hamburguesa doble!<br /> <button class="audio-button" onclick="playClientAndAddOrder()">🔊</button>`;
}


const canvas = document.getElementById('drawCanvas');
const ctx = canvas.getContext('2d');
let drawing = false;

canvas.addEventListener('mousedown', () => {
    drawing = true;
    canvas.style.cursor = 'url("https://cdn-icons-png.flaticon.com/16/685/685655.png") 0 16, auto';
});

canvas.addEventListener('mouseup', () => {
    drawing = false;
    canvas.style.cursor = 'crosshair';
});

canvas.addEventListener('mouseout', () => {
    drawing = false;
    canvas.style.cursor = 'crosshair';
});

canvas.addEventListener('mousemove', draw);

function draw(e) {
    if (!drawing) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.fillStyle = "#0ff";
    ctx.fillRect(x, y, 2, 2);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawLines();
}

function drawLines() {
    const spacing = 20;
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    for (let y = spacing; y < canvas.height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

drawLines();
