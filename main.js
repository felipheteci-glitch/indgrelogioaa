document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // MENU MOBILE
    // =========================
    const mobileBtn = document.getElementById("mobile_btn");
    const mobileMenu = document.getElementById("mobile_menu");

    if (mobileBtn) {
        mobileBtn.addEventListener("click", () => {
            mobileMenu.classList.toggle("active");
            const icon = mobileBtn.querySelector("i");
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-x");
        });
    }

    // =========================
    // CARRINHO
    // =========================
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCountSpan = document.getElementById("cart-count");

    function updateCartCount() {
        if (cartCountSpan) cartCountSpan.textContent = cart.length;
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    document.querySelectorAll(".add-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const product = {
                name: btn.dataset.name || "Produto",
                price: parseFloat(btn.dataset.price) || 0,
                img: btn.dataset.img || ""
            };
            cart.push(product);
            updateCartCount();
        });
    });

    updateCartCount();

    // =========================
    // SLIDER DE IMAGENS
    // =========================
    document.querySelectorAll('.dish-slider').forEach(slider => {
        const images = slider.querySelectorAll('img');
        const prev = slider.querySelector('.prev');
        const next = slider.querySelector('.next');
        let index = 0;

        function showImage(i) {
            images.forEach(img => img.classList.remove('active'));
            images[i].classList.add('active');
        }

        // Botões
        if (prev && next) {
            prev.addEventListener('click', () => {
                index = (index - 1 + images.length) % images.length;
                showImage(index);
            });
            next.addEventListener('click', () => {
                index = (index + 1) % images.length;
                showImage(index);
            });
        }

        // Swipe mobile
        let startX = 0;
        slider.addEventListener('touchstart', e => startX = e.touches[0].clientX);
        slider.addEventListener('touchend', e => {
            const endX = e.changedTouches[0].clientX;
            if (startX - endX > 50) index = (index + 1) % images.length;
            else if (endX - startX > 50) index = (index - 1 + images.length) % images.length;
            showImage(index);
        });

        // Inicializa
        showImage(index);
    });

});
