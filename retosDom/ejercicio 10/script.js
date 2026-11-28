const redButton = document.getElementById('red-button');
const yellowButton = document.getElementById('yellow-button');
const greenButton = document.getElementById('green-button');

const redLight = document.getElementById ('red-light');
const yellowLight = document.getElementById  ('yellow-light');
const greenLight = document.getElementById ('green-light');

const statusMessage = document.getElementById ('status-message');

function turnOffLights(){
    redLight.classList.remove('active');
    yellowLight.classList.remove('active');
    greenLight.classList.remove('active');
}

redButton.addEventListener('click', function(){
    turnOffLights();
    redLight.classList.add('active');
    statusMessage.textContent = 'Detente'
});

yellowButton.addEventListener('click', function(){
    turnOffLights();
    yellowLight.classList.add('active');
    statusMessage.textContent = 'Precaucion'
});

greenButton.addEventListener('click', function(){
    turnOffLights();
    greenLight.classList.add('active');
    statusMessage.textContent = 'Puedes avanzar'
});