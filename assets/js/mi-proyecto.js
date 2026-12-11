document.addEventListener('DOMContentLoaded', () => {
    const btnAddIntegrante = document.getElementById('btn-add-integrante-proy');
    const contenedorIntegrantes = document.getElementById('contenedor-integrantes-proyecto');
    const formProyecto = document.querySelector('#mi-proyecto form');
    const panelEstado = document.getElementById('panel-estado-proyecto');
    const MAX_INTEGRANTES = 8;

    // Agregar fila de compañero (1 a 8)
    if (btnAddIntegrante && contenedorIntegrantes) {
        btnAddIntegrante.addEventListener('click', () => {
            const actuales = contenedorIntegrantes.querySelectorAll('.fila-integrante').length;
            if (actuales >= MAX_INTEGRANTES) {
                alert(`Solo puedes añadir hasta ${MAX_INTEGRANTES} compañeros extra.`);
                return;
            }

            const fila = document.createElement('div');
            fila.className = 'fila-integrante flex flex-col sm:flex-row gap-2 items-center bg-black/20 p-2.5 rounded-[8px] border border-white/10';
            fila.innerHTML = `
                <input type="text" placeholder="Nombre completo del compañero" required
                    class="flex-1 w-full p-2.5 bg-white/[0.05] border border-white/20 rounded-[6px] text-white placeholder:text-white/40 text-sm outline-none focus:border-celeste-enlace/60" />
                <input type="text" placeholder="C.I. / Registro" required
                    class="w-full sm:w-[160px] p-2.5 bg-white/[0.05] border border-white/20 rounded-[6px] text-white placeholder:text-white/40 text-sm outline-none focus:border-celeste-enlace/60" />
                <button type="button" class="btn-quitar-integrante bg-rojo-uab/80 hover:bg-rojo-uab text-white px-3 py-2 rounded-[6px] text-sm font-bold cursor-pointer transition">
                    <i class="fas fa-trash-alt"></i>
                </button>
            `;

            fila.querySelector('.btn-quitar-integrante').addEventListener('click', () => {
                fila.remove();
            });

            contenedorIntegrantes.appendChild(fila);
        });
    }

    // Envío de formulario de proyecto
    if (formProyecto) {
        formProyecto.addEventListener('submit', (e) => {
            e.preventDefault();

            const titulo = document.getElementById('proyTitulo').value.trim();
            const tipo = document.getElementById('proyTipo').value;
            const eje = document.getElementById('proyEje').value;
            const archivoInput = document.getElementById('proyArchivo');
            const archivo = archivoInput.files[0];

            if (!archivo || archivo.type !== 'application/pdf') {
                alert('Por favor, adjunta un documento válido en formato PDF.');
                return;
            }

            const integrantes = [];
            contenedorIntegrantes.querySelectorAll('.fila-integrante').forEach((fila) => {
                const inputs = fila.querySelectorAll('input');
                integrantes.push({
                    nombre: inputs[0].value.trim(),
                    ci: inputs[1].value.trim()
                });
            });

            // Guardar en localStorage como práctica funcional
            const proyectoData = {
                titulo,
                tipo,
                eje,
                archivoNombre: archivo.name,
                integrantes,
                fechaRegistro: new Date().toLocaleDateString('es-BO')
            };
            localStorage.setItem('tecnoferia_mi_proyecto', JSON.stringify(proyectoData));

            if (panelEstado) {
                panelEstado.classList.remove('hidden');
                panelEstado.innerHTML = `
                    <div class="bg-emerald-900/40 border border-emerald-400/40 text-white p-5 rounded-[12px] mt-4">
                        <h4 class="font-bold text-lg text-emerald-300 mb-2"><i class="fas fa-check-circle mr-1"></i> Proyecto Registrado Correctamente</h4>
                        <p class="text-sm mb-1"><strong>Título:</strong> ${titulo}</p>
                        <p class="text-sm mb-1"><strong>Eje Temático:</strong> ${eje}</p>
                        <p class="text-sm mb-1"><strong>Documento PDF:</strong> ${archivo.name}</p>
                        <p class="text-sm"><strong>Compañeros añadidos:</strong> ${integrantes.length}</p>
                    </div>
                `;
            }
        });
    }
});
