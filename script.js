document.addEventListener('DOMContentLoaded', () => {
    const fullNameInput = document.getElementById('InputFullName');
    const yrLevelInput = document.getElementById('InputYrLevel');
    const courseInput = document.getElementById('InputCourse');
    const keyInput = document.getElementById('InputKeyN');
    const inputTextarea = document.getElementById('inputTextarea');
    const outputTextarea = document.getElementById('outputTextarea');
    
    const encryptBtn = document.querySelector('.btn-primary');
    const decryptBtn = document.querySelector('.btn-success');
    const clearBtn = document.querySelector('.btn-outline-dark');

    function updateCombinedInput() {
        const name = fullNameInput.value.trim();
        const level = yrLevelInput.value.trim();
        const course = courseInput.value.trim();
        
        let combined = [];
        if (name) combined.push(`${name}`);
        if (level) combined.push(`${level}`);
        if (course) combined.push(`${course}`);
        
        inputTextarea.value = combined.join(' | ');
    }

    [fullNameInput, yrLevelInput, courseInput].forEach(input => {
        input.addEventListener('input', updateCombinedInput);
    });

    function caesarCipher(text, shift) {
        return text.split('').map(char => {
            const code = char.charCodeAt(0);
            if (code >= 65 && code <= 90) {
                return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
            } else if (code >= 97 && code <= 122) {
                return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
            }
            return char;
        }).join('');
    }

    encryptBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const shift = parseInt(keyInput.value, 10) || 0;
        outputTextarea.value = caesarCipher(inputTextarea.value, shift);
    });

    decryptBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const shift = parseInt(keyInput.value, 10) || 0;
        outputTextarea.value = caesarCipher(inputTextarea.value, -shift);
    });

    clearBtn.addEventListener('click', (e) => {
        e.preventDefault();
        fullNameInput.value = '';
        yrLevelInput.value = '';
        courseInput.value = '';
        keyInput.value = '1';
        inputTextarea.value = '';
        outputTextarea.value = '';
    });
});
