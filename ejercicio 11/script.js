const registerForm = document.getElementById('register-form');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const ageInput = document.getElementById('age');

const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const ageError = document.getElementById('age-error');

const successMessage = document.getElementById('success-message')

registerForm.addEventListener ('submit', function(event){
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const age = Number(ageInput.value);

    nameError.textContent = '';
    emailError.textContent = '';
    ageError.textContent = '';
    successMessage.textContent = '';

    let isValid = true;

    if(name === ''){
        nameError.textContent = 'Escribe tu nombre';
        isValid = false;
    }
    if(email === ''  || !email.includes('@')){
        emailError.textContent = 'Escribe un correo valido';
        isValid = false;
    }
    if(ageInput.value.trim() === ''){
        ageError.textContent = 'Escribe tu edad';
        isValid = false;
    }else if(age < 18){
        ageError.textContent = 'Debes tener al menos 18 años';
        isValid = false;
    }
    if(isValid){
        successMessage.textContent = 'Registro completado correctamente';
        registerForm.reset();
    }
});

