const budgetInput = document.getElementById('budget-input');
const setBudgetButton = document.getElementById('set-budget-button');
const expenseNameInput = document.getElementById('expense-name');
const expenseValueInput = document.getElementById('expense-value');
const addExpenseButton = document.getElementById('add-expense-button');
const budgetError = document.getElementById('budget-error');
const expenseError = document.getElementById('expense-error');
const initialBudgetText = document.getElementById('initial-budget');
const totalExpensesText = document.getElementById('total-expenses');
const remainingBudgetText = document.getElementById('remaining-budget');
const budgetStatus = document.getElementById('budget-status');
const expenseList = document.getElementById('expense-list');

let initialBudget = 0;
let totalExpenses = 0;

const expenses = [];

setBudgetButton.addEventListener('click', function(){
    const budget = Number(budgetInput.value);
    budgetError.textContent = '';
    if(budgetInput.value.trim() === '' || !Number.isFinite(budget) || budget <= 0){
        budgetError.textContent = 'Escribe un presupuesto validom mayor que cero';
        return;
    }
    initialBudget = budget;
    updateSummary();
});

addExpenseButton.addEventListener('click', function(){
    const name = expenseNameInput.value.trim();
    const value = Number(expenseValueInput.value);
    expenseError.textContent = '';
    if (initialBudget <= 0) {
        expenseError.textContent = 'Primero debes establecer tu presupuesto';
        return;
    }

    if (name === '') {
        expenseError.textContent = 'Escribe el nombre del gasto';
        return;
    }

    if (expenseValueInput.value.trim() === '' || !Number.isFinite(value) || value <= 0) {
        expenseError.textContent = 'Escribe un valor válido mayor que cero';
        return;
    }
    const expense = {
        name: name,
        value: value
    };
    expenses.push(expense);
    totalExpenses += value;
    renderExpenses();
    updateSummary();
    expenseNameInput.value ='';
    expenseValueInput.value ='';  
});

function renderExpenses(){
    expenseList.innerHTML = '';
    expenses.forEach(function(expense){
        const item = document.createElement('li');
        item.classList.add('expense-item');
         item.innerHTML = `
            <span>${expense.name}</span>
            <strong>${expense.value.toLocaleString('es-CO', {
                style: 'currency',
                currency: 'COP',
                maximumFractionDigits: 0
            })}</strong>
        `;
        expenseList.appendChild(item);
    })
}

function updateSummary(){
    const remainingBudget = initialBudget - totalExpenses;
    initialBudgetText.textContent = initialBudget.toLocaleString('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0
    });
    totalExpensesText.textContent = totalExpenses.toLocaleString('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0
    });

    remainingBudgetText.textContent = remainingBudget.toLocaleString('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0
    });
     if(remainingBudget < 0){
        remainingBudgetText.classList.add('over-budget');
        budgetStatus.textContent = 'Has superado tu presupuesto';
        budgetStatus.className = 'mt-5 text-sm font-semibold text-center over-budget'; 
     }else{
        remainingBudgetText.classList.remove('over-budget');
        budgetStatus.textContent = 'Estas dentro de tu presupuesto';
        budgetStatus.className = 'mt-5 text-sm font-semibold text-center over-budget'; 
    }
}
