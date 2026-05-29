// Kitchen Calculator

function calculatePrice() {
    // Get values
    const length = parseFloat(document.getElementById('calcLength').value) || 0;
    const materialPrice = parseFloat(document.getElementById('calcMaterial').value) || 0;
    const countertopPrice = parseFloat(document.getElementById('calcCountertop').value) || 0;
    const hardwarePrice = parseFloat(document.getElementById('calcHardware').value) || 0;

    // Get checkboxes
    const lighting = document.getElementById('calcLighting').checked ? 200 : 0;
    const glassWall = document.getElementById('calcGlassWall').checked ? 400 * length : 0;

    // Calculate base price
    const basePrice = length * materialPrice;

    // Calculate countertop
    const countertopTotal = length * countertopPrice;

    // Total
    const total = basePrice + countertopTotal + hardwarePrice + lighting + glassWall;

    // Update display
    const priceElement = document.getElementById('calcPrice');
    priceElement.textContent = formatPrice(total) + ' BYN';

    // Animate price change
    priceElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        priceElement.style.transform = 'scale(1)';
    }, 200);
}

function formatPrice(price) {
    return price.toLocaleString('ru-BY', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
}

function openCalculator() {
    const calculator = document.getElementById('calculator');
    calculator.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Highlight calculator
    calculator.style.animation = 'pulse 0.6s ease';
    setTimeout(() => {
        calculator.style.animation = '';
    }, 600);
}

// Add pulse animation
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
        }
    }
`;
document.head.appendChild(style);

// Initialize calculator
document.addEventListener('DOMContentLoaded', function() {
    calculatePrice();

    // Add smooth transition to price
    const priceElement = document.getElementById('calcPrice');
    if (priceElement) {
        priceElement.style.transition = 'transform 0.2s ease';
    }
});

// Gallery lightbox (simple version)
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const title = this.querySelector('h4').textContent;
            const description = this.querySelector('p').textContent;
            const price = this.querySelector('span').textContent;

            showLightbox(imgSrc, title, description, price);
        });
    });
});

function showLightbox(imgSrc, title, description, price) {
    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <img src="${imgSrc}" alt="${title}">
            <div class="lightbox-info">
                <h3>${title}</h3>
                <p>${description}</p>
                <span class="lightbox-price">${price}</span>
            </div>
        </div>
    `;

    document.body.appendChild(lightbox);
    document.body.style.overflow = 'hidden';

    // Close handlers
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.className === 'lightbox-close') {
            closeLightbox(lightbox);
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeLightbox(lightbox);
        }
    });
}

function closeLightbox(lightbox) {
    lightbox.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => {
        document.body.removeChild(lightbox);
        document.body.style.overflow = 'auto';
    }, 300);
}

// Add lightbox styles
const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = `
    .lightbox {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 3000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    }

    .lightbox-content {
        position: relative;
        max-width: 90%;
        max-height: 90%;
        background: white;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
    }

    .lightbox-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        font-size: 2.5rem;
        color: white;
        cursor: pointer;
        z-index: 10;
        background: rgba(0, 0, 0, 0.5);
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        transition: all 0.3s ease;
    }

    .lightbox-close:hover {
        background: rgba(0, 0, 0, 0.8);
        transform: rotate(90deg);
    }

    .lightbox-content img {
        width: 100%;
        height: auto;
        display: block;
    }

    .lightbox-info {
        padding: 2rem;
        background: white;
    }

    .lightbox-info h3 {
        font-size: 1.8rem;
        margin-bottom: 0.5rem;
    }

    .lightbox-info p {
        color: #6b7280;
        margin-bottom: 1rem;
    }

    .lightbox-price {
        display: inline-block;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        font-weight: 700;
        font-size: 1.2rem;
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }

    @media (max-width: 768px) {
        .lightbox-content {
            max-width: 95%;
            max-height: 95%;
        }

        .lightbox-info {
            padding: 1.5rem;
        }

        .lightbox-info h3 {
            font-size: 1.4rem;
        }
    }
`;
document.head.appendChild(lightboxStyle);
