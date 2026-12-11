document.addEventListener('DOMContentLoaded', () => {
    const selectProyecto = document.getElementById('eval-select-proyecto');
    const btnDoc = document.getElementById('eval-btn-doc');
    const inputsNotas = document.querySelectorAll('.trib-nota');
    const inputTotal = document.getElementById('eval-nota');
    const formEvaluacion = document.getElementById('form-evaluacion-tribunal');

    // Datos de ejemplo para practicar selección de proyecto
    const proyectosDemo = [
        { id: 'P-01', nombre: 'Sistema de Gestión Veterinaria Animal Planet', docUrl: '#doc-p01' },
        { id: 'P-02', nombre: 'Plataforma Inteligente de Monitoreo Ambiental Beni', docUrl: '#doc-p02' },
        { id: 'P-03', nombre: 'App Móvil de Turismo y Rutas Amazónicas UABJB', docUrl: '#doc-p03' }
    ];

    if (selectProyecto) {
        selectProyecto.innerHTML = '<option disabled selected value="" class="bg-azul-secundario text-white">Seleccione un proyecto...</option>';
        proyectosDemo.forEach((p) => {
            const opt = document.createElement('option');
            opt.value = p.id;
            opt.textContent = `${p.id} - ${p.nombre}`;
            opt.dataset.doc = p.docUrl;
            opt.className = 'bg-azul-secundario text-white';
            selectProyecto.appendChild(opt);
        });

        selectProyecto.addEventListener('change', () => {
            const seleccionada = selectProyecto.options[selectProyecto.selectedIndex];
            if (btnDoc && seleccionada && seleccionada.dataset.doc) {
                btnDoc.href = seleccionada.dataset.doc;
                btnDoc.classList.remove('opacity-50', 'cursor-not-allowed');
                btnDoc.classList.add('hover:bg-celeste-enlace', 'hover:text-azul-secundario');
            }
        });
    }

    if (btnDoc) {
        btnDoc.addEventListener('click', (e) => {
            if (btnDoc.classList.contains('cursor-not-allowed')) {
                e.preventDefault();
                alert('Primero selecciona un proyecto para habilitar su documento técnico.');
            } else {
                e.preventDefault();
                alert('Abriendo vista previa del Documento Técnico del proyecto seleccionado.');
            }
        });
    }

    // Cálculo en tiempo real de la rúbrica sobre 100 puntos
    function recalcularTotal() {
        let suma = 0;
        inputsNotas.forEach((input) => {
            const max = parseFloat(input.getAttribute('max')) || 100;
            // Permitir solo números enteros o decimales
            let limpio = input.value.replace(/[^0-9.]/g, '');
            let val = parseFloat(limpio);

            if (!isNaN(val)) {
                if (val > max) val = max;
                if (val < 0) val = 0;
                input.value = val;
                suma += val;
            } else {
                input.value = limpio;
            }
        });

        if (inputTotal) {
            inputTotal.value = suma;
        }
    }

    inputsNotas.forEach((input) => {
        input.addEventListener('input', recalcularTotal);
    });

    if (formEvaluacion) {
        formEvaluacion.addEventListener('submit', (e) => {
            e.preventDefault();
            const proyectoTexto = selectProyecto.options[selectProyecto.selectedIndex]?.text || 'Proyecto';
            const total = inputTotal.value || 0;
            const obs = document.getElementById('eval-obs').value.trim();

            alert(`Calificación registrada:\nProyecto: ${proyectoTexto}\nPuntaje Total: ${total}/100\nObservaciones: ${obs || 'Sin observaciones'}`);
            formEvaluacion.reset();
            inputTotal.value = '';
            btnDoc.classList.add('opacity-50', 'cursor-not-allowed');
        });
    }
});
