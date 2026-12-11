document.addEventListener('DOMContentLoaded', () => {
<<<<<<< HEAD
    const leerUsuarios = () => {
        try {
            const raw = localStorage.getItem('tecnoferia_usuarios');
            return raw ? JSON.parse(raw) : [];
        } catch (_) {
            return [];
        }
    };

    const guardarUsuarios = (lista) => {
        localStorage.setItem('tecnoferia_usuarios', JSON.stringify(lista));
    };

    const activarSesion = (rol, usuario, destino = '../index.html') => {
        const sesion = { rol, usuario };
        localStorage.setItem('tecnoferia_sesion', JSON.stringify(sesion));
        localStorage.setItem('tecnoferia_usuario', usuario);
        window.location.href = destino;
    };

    // 1. LOGIN
    const loginCard = document.getElementById('login-card');
    const loginForm = loginCard ? loginCard.querySelector('form') : null;

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const userInput = document.getElementById('userInput');
            const passInput = document.getElementById('passInput');
            const usuario = (userInput ? userInput.value : '').trim();
            const password = (passInput ? passInput.value : '').trim();

            if (!usuario || !password) {
                alert('Por favor, ingrese su usuario/CI y contraseña.');
                return;
            }

            const usuarioLower = usuario.toLowerCase();
            const usuariosGuardados = leerUsuarios();
            const registrado = usuariosGuardados.find(
                (u) => String(u.usuario).toLowerCase() === usuarioLower
            );

            if (usuarioLower === 'admin' || usuarioLower === 'administrador') {
                activarSesion('admin', usuario, '../index.html');
                return;
            }

            if (usuarioLower.startsWith('tribunal_')) {
                if (!/^\d{6}$/.test(password)) {
                    alert('Para el rol Tribunal, la contraseña debe tener exactamente 6 dígitos numéricos.');
                    if (passInput) passInput.focus();
                    return;
                }
                if (registrado && registrado.password && registrado.password !== password) {
                    alert('Contraseña incorrecta.');
                    return;
                }
                activarSesion('tribunal', usuario, '../evaluacion.html');
                return;
            }

            if (/^\d+$/.test(usuario)) {
                if (!/^\d{6}$/.test(password)) {
                    alert('Para el rol Expositor, la contraseña debe tener exactamente 6 dígitos numéricos.');
                    if (passInput) passInput.focus();
                    return;
                }
                if (registrado && registrado.password && registrado.password !== password) {
                    alert('Contraseña incorrecta.');
                    return;
                }
                activarSesion('expositor', usuario, '../mi-proyecto.html');
                return;
            }

            alert('Usuario no reconocido. Use "admin", un usuario "tribunal_..." o su CI numérico de expositor.');
        });
    }

    // Botón "Ingresar como Público / Resultados" -> visitante
    const btnPublico = document.querySelector('a[href*="resultados.html"]');
    if (btnPublico) {
        btnPublico.addEventListener('click', (e) => {
            e.preventDefault();
            activarSesion('visitante', 'publico', '../resultados.html');
        });
    }

    // 2. REGISTRO DE EXPOSITOR (#register-card)
    const registerCard = document.getElementById('register-card');
    const registerForm = registerCard ? registerCard.querySelector('form') : null;

    if (registerForm) {
        const selectInst = document.getElementById('regInstitucion');
        if (selectInst && selectInst.options.length <= 1) {
            const institucionesBase = [
                'UABJB - Carrera de Ingeniería de Sistemas',
                'UABJB - Otras Carreras / Facultades',
                'Unidad Educativa / Colegio',
                'Otra Institución / Emprendimiento'
            ];
            institucionesBase.forEach((inst) => {
                const opt = document.createElement('option');
                opt.value = inst;
                opt.textContent = inst;
                opt.className = 'bg-azul-secundario text-white';
                selectInst.appendChild(opt);
            });
        }

        const contenedorIntegrantes = document.getElementById('contenedor-integrantes-extra');
        const btnAddCompanero = Array.from(registerForm.querySelectorAll('button[type="button"]')).find((b) =>
            /añadir un compañero/i.test(b.textContent)
        );

        if (btnAddCompanero && contenedorIntegrantes) {
            btnAddCompanero.addEventListener('click', () => {
                const totalActual = contenedorIntegrantes.querySelectorAll('.fila-companero').length;
                if (totalActual >= 8) {
                    alert('Máximo 8 compañeros adicionales por proyecto.');
                    return;
                }

                const fila = document.createElement('div');
                fila.className = 'fila-companero flex gap-2 items-center bg-white/[0.06] border border-white/20 rounded-[0.8rem] p-2';
                fila.innerHTML = `
                    <input type="text" placeholder="Nombre del compañero" required class="comp-nombre flex-1 bg-transparent text-white placeholder:text-white/50 text-sm outline-none px-2 py-1" />
                    <input type="text" placeholder="CI" required class="comp-ci w-28 bg-transparent text-white placeholder:text-white/50 text-sm outline-none px-2 py-1 border-l border-white/15" />
                    <button type="button" class="btn-quitar-comp text-red-400 hover:text-red-300 px-2 py-1 cursor-pointer" title="Quitar">
                        <i class="fas fa-times"></i>
                    </button>
                `;

                fila.querySelector('.btn-quitar-comp').addEventListener('click', () => fila.remove());
                contenedorIntegrantes.appendChild(fila);
            });
        }

        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nombre = (document.getElementById('regName')?.value || '').trim();
            const ci = (document.getElementById('regCI')?.value || '').trim();
            const institucion = (document.getElementById('regInstitucion')?.value || '').trim();
            const correo = (document.getElementById('regEmail')?.value || '').trim();
            const celular = (document.getElementById('regPhone')?.value || '').trim();
            const password = (document.getElementById('regPass')?.value || '').trim();
            const checkPoliticas = registerForm.querySelector('input[type="checkbox"]');

            if (!nombre || !ci || !institucion || !correo || !celular || !password) {
                alert('Complete todos los campos obligatorios del líder.');
                return;
            }

            if (!/^\d+$/.test(ci)) {
                alert('El Carnet de Identidad (CI) debe contener solo números.');
                document.getElementById('regCI')?.focus();
                return;
            }

            if (!/^\d{6}$/.test(password)) {
                alert('La contraseña del expositor debe tener exactamente 6 dígitos numéricos.');
                document.getElementById('regPass')?.focus();
                return;
            }

            if (checkPoliticas && !checkPoliticas.checked) {
                alert('Debe aceptar las Políticas de Privacidad para continuar.');
                return;
            }

            const companeros = [];
            if (contenedorIntegrantes) {
                contenedorIntegrantes.querySelectorAll('.fila-companero').forEach((fila) => {
                    const compNombre = (fila.querySelector('.comp-nombre')?.value || '').trim();
                    const compCi = (fila.querySelector('.comp-ci')?.value || '').trim();
                    if (compNombre || compCi) {
                        companeros.push({ nombre: compNombre, ci: compCi });
                    }
                });
            }

            const usuarios = leerUsuarios();
            const idx = usuarios.findIndex((u) => String(u.usuario) === ci);
            const nuevoExpositor = {
                usuario: ci,
                rol: 'expositor',
                nombre,
                institucion,
                correo,
                celular,
                password,
                companeros
            };

            if (idx >= 0) {
                usuarios[idx] = { ...usuarios[idx], ...nuevoExpositor };
            } else {
                usuarios.push(nuevoExpositor);
            }
            guardarUsuarios(usuarios);

            // Entra directamente al sistema como expositor
            activarSesion('expositor', ci, '../mi-proyecto.html');
        });
    }

    // 3. RESTABLECER CONTRASEÑA (#recover-card)
    const recoverCard = document.getElementById('recover-card');
    const recoverForm = recoverCard ? recoverCard.querySelector('form') : null;

    if (recoverForm) {
        recoverForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usuario = (document.getElementById('recoverCI')?.value || '').trim();
            const correo = (document.getElementById('recoverEmail')?.value || '').trim();
            const nuevaPass = (document.getElementById('recoverNewPass')?.value || '').trim();

            if (!usuario || !correo || !nuevaPass) {
                alert('Complete su CI/Usuario, correo registrado y su nueva contraseña.');
                return;
            }

            const usuarioLower = usuario.toLowerCase();
            if ((usuarioLower.startsWith('tribunal_') || /^\d+$/.test(usuario)) && !/^\d{6}$/.test(nuevaPass)) {
                alert('La nueva contraseña debe tener exactamente 6 dígitos numéricos.');
                document.getElementById('recoverNewPass')?.focus();
                return;
            }

            const usuarios = leerUsuarios();
            const idx = usuarios.findIndex((u) => String(u.usuario).toLowerCase() === usuarioLower);

            if (idx >= 0) {
                usuarios[idx].password = nuevaPass;
                usuarios[idx].correo = correo;
            } else {
                usuarios.push({
                    usuario,
                    rol: usuarioLower.startsWith('tribunal_') ? 'tribunal' : 'expositor',
                    correo,
                    password: nuevaPass
                });
            }
            guardarUsuarios(usuarios);

            alert('Contraseña actualizada correctamente. Ahora puede iniciar sesión.');
            window.location.href = 'login.html';
        });
    }
});
=======

});
>>>>>>> 1b26567d4740e7e60c2c8b5985b7799cdadfe84a
