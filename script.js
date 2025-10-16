// JavaScript source code
// 1. Lógica Central de Conversión (Las fórmulas matemáticas)
function calculateConversion(type, value) {
    let result;
    value = parseFloat(value);

    // Conversión de TEMPERATURA
    if (type === 'temp') {
        // °C a °F: (0°C × 9/5) + 32 = 32°F
        result = (value * 9/5) + 32;
        return result.toFixed(2) + " °F"; // Muestra con 2 decimales y la unidad
    }

    // Conversión de LONGITUD
    else if (type === 'length') {
        // Metros a Pies: 1 m = 3.28084 ft
        result = value * 3.28084;
        return result.toFixed(2) + " ft";
    }

    // Conversión de MASA
    else if (type === 'mass') {
        // Kilogramos a Libras: 1 kg = 2.20462 lb
        result = value * 2.20462;
        return result.toFixed(2) + " lb";
    }

    return "Selecciona una unidad.";
}

// 2. Función Principal (Maneja la Interfaz y el Resultado)
function convertUnit() {
    const unitType = document.getElementById('unit-type').value;
    const inputValue = document.getElementById('input-value').value;
    const resultElement = document.getElementById('result');

    // Validación básica
    if (inputValue === "" || isNaN(inputValue)) {
        resultElement.textContent = "Por favor, ingresa un número válido.";
        resultElement.style.color = 'red';
        return;
    }

    // Ejecuta la conversión y muestra el resultado
    const finalResult = calculateConversion(unitType, inputValue);
    
    resultElement.textContent = finalResult;
    resultElement.style.color = 'green';
}

// 3. Función para Actualizar la Interfaz cuando se cambia el selector
function resetFields() {
    const unitType = document.getElementById('unit-type').value;
    const fromUnitElement = document.getElementById('from-unit');
    const toUnitElement = document.getElementById('to-unit');
    const inputLabel = document.getElementById('input-label');
    
    // Define las unidades según la selección
    if (unitType === 'temp') {
        inputLabel.textContent = "Valor en Grados Celsius (°C):";
        fromUnitElement.textContent = "°C";
        toUnitElement.textContent = "°F";
    } else if (unitType === 'length') {
        inputLabel.textContent = "Valor en Metros (m):";
        fromUnitElement.textContent = "m";
        toUnitElement.textContent = "ft";
    } else if (unitType === 'mass') {
        inputLabel.textContent = "Valor en Kilogramos (kg):";
        fromUnitElement.textContent = "kg";
        toUnitElement.textContent = "lb";
    }

    // Limpia el resultado y el input al cambiar
    document.getElementById('result').textContent = "El resultado aparecerá aquí.";
    document.getElementById('result').style.color = 'black';
    document.getElementById('input-value').value = '';
}

// Inicializa la interfaz al cargar la página
window.onload = resetFields;