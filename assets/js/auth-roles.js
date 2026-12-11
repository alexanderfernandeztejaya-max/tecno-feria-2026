document.addEventListener('DOMContentLoaded', () => {
    let sesion = { rol: 'visitante', usuario: 'invitado' };
    try {
        const rawSesion = localStorage.getItem('tecnoferia_sesion');
        if (rawSesion) {
            const parsed = JSON.parse(rawSesion);
            if (parsed && typeof parsed === 'object') {
                sesion = { ...sesion, ...parsed };
            }
        }
    } catch (_) {
        sesion = { rol: 'visitante', usuario: 'invitado' };
    }

    const rol = (sesion.rol || 'visitante').toLowerCase();

    const permisosPorRol = {
        admin: ['inicio', 'mi-proyecto', 'registro', 'evaluacion', 'resultados', 'informes'],
        tribunal: ['inicio', 'evaluacion', 'resultados'],
        expositor: ['inicio', 'mi-proyecto', 'resultados'],
        visitante: ['resultados']
    };

    const permitidos = permisosPorRol[rol] || permisosPorRol.visitante;

    // 1. Ocultar o mostrar elementos del menú según el rol
    const mapaMenu = {
        inicio: document.getElementById('nav-inicio'),
        'mi-proyecto': document.getElementById('nav-mi-proyecto'),
        registro: document.getElementById('nav-registro'),
        evaluacion: document.getElementById('nav-evaluacion'),
        resultados: document.getElementById('nav-resultados'),
        informes: document.getElementById('nav-informes')
    };

    Object.entries(mapaMenu).forEach(([clave, elemento]) => {
        if (!elemento) return;
        if (permitidos.includes(clave)) {
            elemento.classList.remove('hidden');
            elemento.style.display = '';
        } else {
            elemento.classList.add('hidden');
            elemento.style.display = 'none';
        }
    });

    // 2. Bloquear acceso directo por URL si el rol no tiene permiso en la vista actual
    const rutaActual = window.location.pathname.toLowerCase();
    let moduloActual = null;

    if (rutaActual.endsWith('/index.html') || rutaActual === '/' || rutaActual.endsWith('/')) {
        moduloActual = 'inicio';
    } else if (rutaActual.includes('mi-proyecto.html')) {
        moduloActual = 'mi-proyecto';
    } else if (rutaActual.includes('admin-')) {
        moduloActual = 'registro';
    } else if (rutaActual.includes('evaluacion.html')) {
        moduloActual = 'evaluacion';
    } else if (rutaActual.includes('resultados.html')) {
        moduloActual = 'resultados';
    } else if (rutaActual.includes('informes.html')) {
        moduloActual = 'informes';
    }

    if (moduloActual && !permitidos.includes(moduloActual)) {
        const enVistasExternas = rutaActual.includes('/vistas_externas/');
        const destinoPorDefecto = {
            admin: enVistasExternas ? '../index.html' : 'index.html',
            tribunal: enVistasExternas ? '../evaluacion.html' : 'evaluacion.html',
            expositor: enVistasExternas ? '../mi-proyecto.html' : 'mi-proyecto.html',
            visitante: enVistasExternas ? '../resultados.html' : 'resultados.html'
        };
        window.location.replace(destinoPorDefecto[rol] || destinoPorDefecto.visitante);
    }
});
