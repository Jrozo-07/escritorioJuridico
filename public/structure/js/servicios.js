document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const resultsContainer = document.getElementById('results');

    function fetchDataAndInitialize() {
        fetch('_services.json')
            .then(response => response.json())
            .then(data => {
                setupSearch(data);
                displayResults(data);
            })
            .catch(error => console.error('Error al cargar los servicios:', error));
    }

    function setupSearch(servicesData) {
        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase();
            const filteredServices = servicesData.filter(service =>
                service.servicio.toLowerCase().includes(searchTerm) ||
                service.descripcion.toLowerCase().includes(searchTerm)
            );
            displayResults(filteredServices);
        });
    }

    function displayResults(services) {
        resultsContainer.innerHTML = '';
        if (services.length === 0) {
            resultsContainer.innerHTML = '<p>No se encontraron servicios.</p>';
            return;
        }

        const table = document.createElement('table');
        table.className = 'services-table'; 

        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');

        const headers = ['Servicio', 'Descripción', 'Precio (USD)'];
        headers.forEach(headerText => {
            const th = document.createElement('th');
            th.textContent = headerText;
            headerRow.appendChild(th);
        });
        thead.appendChild(headerRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        services.forEach(service => {
            const tr = document.createElement('tr');

            const servicioTd = document.createElement('td');
            servicioTd.textContent = service.servicio;
            tr.appendChild(servicioTd);

            const descripcionTd = document.createElement('td');
            descripcionTd.textContent = service.descripcion;
            tr.appendChild(descripcionTd);

            const precioTd = document.createElement('td');
            precioTd.textContent = service.precio;
            tr.appendChild(precioTd);

            tbody.appendChild(tr);
        });
        table.appendChild(tbody);

        resultsContainer.appendChild(table);
    }

    fetchDataAndInitialize();
});