const multiplicationForm = document.getElementById ('multiplication-form');

const numberInput = document.getElementById ('number-input');
const resultContainer = document.getElementById ('result-container');
const errorMessage = document.getElementById ('error-message');

multiplicationForm.addEventListener('submit', function(event){
    event.preventDefault();
    const number = numberInput.value.trim();
    resultContainer.innerHTML = '';
    errorMessage.textContent = '';

    if(number === ''|| !Number.isFinite(Number(number))){
        errorMessage.textContent = 'Por favor, escribe un numero valido'
        return;
    }
    
    const table = document.createElement('table');
    table.classList.add('result-container');

    table.innerHTML = `
        <thead>
            <tr>
                <th>Operación</th>
                <th>Resultado</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;
    const tableBody = table.querySelector('tbody');
    for(let i = 1; i<=10; i++){
        const result = Number(number) * i;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${number} * ${i}</td>
            <td>${result}</td>
        `;
        tableBody.appendChild(row);
    }
    resultContainer.appendChild(table);
});