document.addEventListener("DOMContentLoaded", () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemsDiv = document.getElementById("cart-items");
    const totalSpan = document.getElementById("cart-total");

    function renderCart() {
        itemsDiv.innerHTML = "";
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;

            itemsDiv.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}" width="60">
                    <strong>${item.name}</strong>
                    <span>R$ ${item.price}</span>
                    <button onclick="removeItem(${index})">❌</button>
                </div>
            `;
        });

        totalSpan.textContent = total.toFixed(2);
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    window.removeItem = (index) => {
        cart.splice(index, 1);
        renderCart();
    };

    renderCart();
});

document.addEventListener("DOMContentLoaded", () => {

    const totalItensSpan = document.getElementById("total-itens");

    // Pega o carrinho salvo
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Atualiza a quantidade
    totalItensSpan.textContent = cart.length;

});

