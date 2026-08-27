const titleElement = document.getElementById('title-text');
const originalText = titleElement.innerText;
const glitchCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';

titleElement.addEventListener('mouseover', () => {
    let iteration = 0;
    
    clearInterval(titleElement.interval);
    
    titleElement.interval = setInterval(() => {
        titleElement.innerText = titleElement.innerText
            .split('')
            .map((letter, index) => {
                if (index < iteration) {
                    return originalText[index];
                }
                return glitchCharacters[Math.floor(Math.random() * glitchCharacters.length)];
            })
            .join('');
        
        if (iteration >= originalText.length) {
            clearInterval(titleElement.interval);
        }
        
        iteration += 1 / 4;
    }, 30);
});