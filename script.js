document.addEventListener('DOMContentLoaded', () => {
    const heartsContainer = document.getElementById('hearts-container');
    if (heartsContainer) {
        setInterval(createHeart, 300);
    }

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3-5 seconds
        heartsContainer.appendChild(heart);

        // Remove the heart after it falls
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
});


const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const container = document.querySelector('.container');
const mainImage = document.querySelector('.main-image');
const mainTitle = document.querySelector('h1');
const buttonsDiv = document.querySelector('.buttons');


const moveButton = () => {
    const containerRect = container.getBoundingClientRect();
    const noBtnRect = noBtn.getBoundingClientRect();

    const newTop = Math.random() * (containerRect.height - noBtnRect.height);
    const newLeft = Math.random() * (containerRect.width - noBtnRect.width);

    noBtn.style.position = 'absolute';
    noBtn.style.top = `${newTop}px`;
    noBtn.style.left = `${newLeft}px`;
};

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Previne o clique fantasma em alguns dispositivos
    moveButton();
});

noBtn.addEventListener('click', () => {
    const canvas = document.createElement('canvas');
    document.body.appendChild(canvas);
    const myConfetti = confetti.create(canvas, {
        resize: true,
        useWorker: true
    });
    myConfetti({
        particleCount: 200,
        spread: 360,
        origin: { y: Math.random(), x: Math.random() },
        shapes: ['heart'],
        colors: ['#ff4757', '#e84393', '#ff6b81']
    });
    setTimeout(() => canvas.remove(), 2000);
});

yesBtn.addEventListener('click', () => {
    // Mudar conteúdo da página
    setTimeout(() => {
        mainTitle.innerHTML = 'Que alegria, mal posso esperar!<br>Então, vamos marcar?';
        mainImage.src = 'assets/sambaNos.png';
        mainImage.alt = 'Nossa Foto 2';

        // Remover botões antigos
        buttonsDiv.innerHTML = '';

        // Adicionar novo botão para o WhatsApp
        const whatsappBtn = document.createElement('button');
        whatsappBtn.textContent = 'Enviar Confirmação via WhatsApp';
        whatsappBtn.style.cssText = `
            font-family: 'Poppins', sans-serif;
            font-size: 1.2em;
            padding: 15px 30px;
            border: none;
            border-radius: 50px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
            box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
            font-weight: 600;
            background: linear-gradient(45deg, #4CAF50, #8BC34A); /* Green gradient */
            color: white;
            margin-top: 20px;
        `;
        whatsappBtn.addEventListener('click', () => {
            const phoneNumber = '18988209624';
            const message = 'Com certeza! Aceito o convite para o nosso momento especial!';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
            window.location.href = whatsappUrl;
        });
        buttonsDiv.appendChild(whatsappBtn);
    }, 500); // Reduzi o tempo de espera, já que não tem mais fogos
});
