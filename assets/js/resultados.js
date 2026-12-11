document.addEventListener('DOMContentLoaded', () => {
    const btnMasDetalle = document.getElementById('btn-mas-detalle');
    const tablaDetalles = document.getElementById('tabla-detalles');

    // Datos de ejemplo para poblar tablas
    const datosResultados = {
        estudiantes: [
            { proyecto: 'Sistema de Gestión Veterinaria', tribunal: 88, publico: 92 },
            { proyecto: 'App Rutas Amazónicas UABJB', tribunal: 84, publico: 85 },
            { proyecto: 'Control IoT de Calidad de Agua', tribunal: 79, publico: 80 }
        ],
        docentes: [
            { proyecto: 'Modelo Predictivo Hidrológico del Beni', tribunal: 91, publico: 88 },
            { proyecto: 'Plataforma Académica de Investigación', tribunal: 85, publico: 82 }
        ],
        emprendimientos: [
            { proyecto: 'AgroBeni Smart Market', tribunal: 90, publico: 95 },
            { proyecto: 'PayTrinidad QR Local', tribunal: 82, publico: 89 }
        ]
    };

    function calcularNotaFinal(tribunal, publico) {
        return ((tribunal * 0.8) + (publico * 0.2)).toFixed(2);
    }

    function renderizarCategoria(lista, topId, rankingId) {
        const tbodyTop = document.getElementById(topId);
        const tbodyRank = document.getElementById(rankingId);

        const ordenados = lista
            .map(item => ({ ...item, final: parseFloat(calcularNotaFinal(item.tribunal, item.publico)) }))
            .sort((a, b) => b.final - a.final);

        if (tbodyTop) {
            tbodyTop.innerHTML = ordenados.map(item => `
                <tr>
                    <td>${item.proyecto}</td>
                    <td class="text-center font-bold text-[#ffc107]">${item.final.toFixed(2)} pts</td>
                </tr>
            `).join('');
        }

        if (tbodyRank) {
            tbodyRank.innerHTML = ordenados.map((item, idx) => `
                <tr>
                    <td class="text-center font-bold">#${idx + 1}</td>
                    <td>${item.proyecto}</td>
                    <td>${item.tribunal} (${(item.tribunal * 0.8).toFixed(2)})</td>
                    <td>${item.publico} (${(item.publico * 0.2).toFixed(2)})</td>
                    <td class="font-bold text-[#ffc107]">${item.final.toFixed(2)} pts</td>
                </tr>
            `).join('');
        }
    }

    renderizarCategoria(datosResultados.estudiantes, 'top-estudiantes', 'ranking-estudiantes');
    renderizarCategoria(datosResultados.docentes, 'top-docentes', 'ranking-docentes');
    renderizarCategoria(datosResultados.emprendimientos, 'top-emprendimientos', 'ranking-emprendimientos');

    // Botón Más Detalle
    if (btnMasDetalle && tablaDetalles) {
        btnMasDetalle.addEventListener('click', () => {
            const oculto = tablaDetalles.classList.contains('hidden');
            if (oculto) {
                tablaDetalles.classList.remove('hidden');
                btnMasDetalle.innerHTML = '<i class="fas fa-eye-slash"></i> Ocultar Detalle';
            } else {
                tablaDetalles.classList.add('hidden');
                btnMasDetalle.innerHTML = '<i class="fas fa-list"></i> Más Detalle';
            }
        });
    }
});
