document.addEventListener("DOMContentLoaded", () => {
    const modalUsuario = document.getElementById("modal-edicion-usuario");
    if (modalUsuario) {
        const closeBtn = modalUsuario.querySelector("button[type='button']");
        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                modalUsuario.classList.add("hidden");
                modalUsuario.classList.remove("flex");
            });
        }
    }
});
