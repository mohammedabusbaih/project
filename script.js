let cartCount = 0;
let cartCountElement = document.getElementById("cart-count");
let successMsg = document.getElementById("success-msg");
let addBtns = document.querySelectorAll(".add-cart-btn");

addBtns.forEach(button => {
    button.addEventListener("click", () => {
        cartCount++;
        cartCountElement.textContent = cartCount;

        // Show success message
        successMsg.style.display = "block";

        // Hide after 2 seconds
        setTimeout(() => {
            successMsg.style.display = "none";
        }, 2000);
    });
});
