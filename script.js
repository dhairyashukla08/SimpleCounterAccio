let count = 1;
const countDisplay = document.getElementById('current-count');
const decrementBtn = document.getElementById('decrement-btn');
const incrementBtn = document.getElementById('increment-btn');
const clearBtn = document.getElementById('clear-btn');
const errorMsg = document.getElementById('error-message');

function updateDisplay() {
    countDisplay.textContent = count;
    if (count > 0) {
        clearBtn.classList.remove('hidden');
    } else {
        clearBtn.classList.add('hidden');
    }
    errorMsg.textContent = '';
}
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

decrementBtn.addEventListener('click', () => {
    if (count > 0) {
        count--;
        updateDisplay();
    } else {
        errorMsg.textContent = 'Error : Cannot go below 0';
    }
});

clearBtn.addEventListener('click', () => {
    count = 0; 
    updateDisplay(); 
});

updateDisplay();