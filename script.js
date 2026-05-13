document.addEventListener('DOMContentLoaded', () => {
    const num1Input = document.getElementById('num1');
    const num2Input = document.getElementById('num2');
    const checkBtn = document.getElementById('checkBtn');
    const resultsContainer = document.getElementById('results');

    const checkEven = (num) => {
        if (num === '' || isNaN(num)) return null;
        return parseInt(num) % 2 === 0;
    };

    const createResultItem = (num, isEven) => {
        const item = document.createElement('div');
        item.className = `result-item ${isEven ? 'even' : 'odd'}`;
        
        item.innerHTML = `
            <span class="value">Número ${num}</span>
            <span class="status-badge">${isEven ? 'É PAR' : 'É ÍMPAR'}</span>
        `;
        
        return item;
    };

    const handleCheck = () => {
        const val1 = num1Input.value;
        const val2 = num2Input.value;

        // Limpar resultados anteriores
        resultsContainer.innerHTML = '';

        if (val1 === '' && val2 === '') {
            alert('Por favor, insira pelo menos um número.');
            return;
        }

        const inputs = [
            { val: val1, id: '1' },
            { val: val2, id: '2' }
        ];

        inputs.forEach((input, index) => {
            if (input.val !== '') {
                const isEven = checkEven(input.val);
                const resultItem = createResultItem(input.val, isEven);
                resultsContainer.appendChild(resultItem);
                
                // Trigger animation
                setTimeout(() => {
                    resultItem.classList.add('show');
                }, index * 100);
            }
        });
    };

    checkBtn.addEventListener('click', handleCheck);

    // Permitir pressionar Enter para verificar
    [num1Input, num2Input].forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleCheck();
            }
        });
    });
});
