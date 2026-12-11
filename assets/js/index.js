document.addEventListener('DOMContentLoaded', () => {
    const welcomeMsg = document.getElementById('welcome-message');
    const usuarioActivo = localStorage.getItem('tecnoferia_usuario') || 'Gestión Digital Tecno Feria';
    if (welcomeMsg && usuarioActivo !== 'Gestión Digital Tecno Feria') {
        welcomeMsg.textContent = `Bienvenido, ${usuarioActivo} — Gestión Digital Tecno Feria`;
    }
});
