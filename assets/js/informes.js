document.addEventListener('DOMContentLoaded', () => {
    const selectTipo = document.getElementById('tipo-informe-select');
    const cajaCertificado = document.getElementById('caja-buscador-certificado');
    const datalistUsuarios = document.getElementById('lista-usuarios-cert');
    const formInformes = document.querySelector('#informes-form-card form');
    const contenedorImpresion = document.getElementById('informe-impresion');

    // Participantes de ejemplo para el buscador de certificados
    const participantesDemo = [
        { ci: '7654321', nombre: 'Luis Alex Fernandez - Expositor' },
        { ci: '8765432', nombre: 'Ing. Marco Antonio Durán - Tribunal' },
        { ci: '9876543', nombre: 'María José Roca - Expositor' }
    ];

    if (datalistUsuarios) {
        datalistUsuarios.innerHTML = participantesDemo
            .map(p => `<option value="${p.ci} - ${p.nombre}"></option>`)
            .join('');
    }

    // Mostrar u ocultar buscador de certificado
    if (selectTipo && cajaCertificado) {
        selectTipo.addEventListener('change', () => {
            if (selectTipo.value === 'certificado') {
                cajaCertificado.classList.remove('hidden');
            } else {
                cajaCertificado.classList.add('hidden');
            }
        });
    }

    // Procesar documento e imprimir vista previa
    if (formInformes && contenedorImpresion) {
        formInformes.addEventListener('submit', (e) => {
            e.preventDefault();
            const tipo = selectTipo.value;
            const textoOpcion = selectTipo.options[selectTipo.selectedIndex]?.text || '';

            if (!tipo) {
                alert('Selecciona un tipo de informe.');
                return;
            }

            if (tipo === 'certificado') {
                const participante = document.getElementById('cert-ci-input').value.trim();
                if (!participante) {
                    alert('Ingresa el nombre o CI del participante para generar el certificado.');
                    return;
                }
                contenedorImpresion.classList.remove('hidden');
                contenedorImpresion.innerHTML = `
                    <div class="border-4 border-[#003366] p-8 text-center">
                        <h2 class="text-2xl font-bold uppercase mb-2">Universidad Autónoma del Beni "José Ballivián"</h2>
                        <h4 class="text-lg font-semibold mb-6">Carrera de Ingeniería de Sistemas — TecnoFeria 2026</h4>
                        <p class="text-base mb-2">Otorga el presente <strong>CERTIFICADO DE PARTICIPACIÓN</strong> a:</p>
                        <h1 class="text-3xl font-extrabold my-4 underline">${participante}</h1>
                        <p class="text-sm mb-6">Por su destacada participación en la TecnoFeria 2026 en Trinidad, Beni - Bolivia.</p>
                        <button onclick="window.print()" class="bg-[#003366] text-white px-5 py-2 rounded font-bold cursor-pointer">
                            <i class="fas fa-print mr-1"></i> Imprimir / Guardar PDF
                        </button>
                    </div>
                `;
            } else {
                contenedorImpresion.classList.remove('hidden');
                contenedorImpresion.innerHTML = `
                    <div class="p-4">
                        <div class="flex justify-between items-center border-b-2 border-black pb-3 mb-4">
                            <div>
                                <h2 class="text-xl font-bold">UABJB - Carrera de Ingeniería de Sistemas</h2>
                                <p class="text-sm">${textoOpcion}</p>
                            </div>
                            <button onclick="window.print()" class="bg-[#003366] text-white px-4 py-2 rounded font-bold cursor-pointer">
                                <i class="fas fa-print mr-1"></i> Imprimir
                            </button>
                        </div>
                        <table class="w-full border-collapse border border-gray-400 text-sm">
                            <thead>
                                <tr class="bg-gray-200">
                                    <th class="border border-gray-400 p-2 text-left">N°</th>
                                    <th class="border border-gray-400 p-2 text-left">Proyecto / Registro</th>
                                    <th class="border border-gray-400 p-2 text-left">Categoría</th>
                                    <th class="border border-gray-400 p-2 text-center">Estado / Nota</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td class="border border-gray-400 p-2">1</td>
                                    <td class="border border-gray-400 p-2">Sistema de Gestión Veterinaria Animal Planet</td>
                                    <td class="border border-gray-400 p-2">Estudiantes</td>
                                    <td class="border border-gray-400 p-2 text-center">88.80 pts</td>
                                </tr>
                                <tr>
                                    <td class="border border-gray-400 p-2">2</td>
                                    <td class="border border-gray-400 p-2">AgroBeni Smart Market</td>
                                    <td class="border border-gray-400 p-2">Emprendimientos</td>
                                    <td class="border border-gray-400 p-2 text-center">91.00 pts</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                `;
            }
        });
    }
});
