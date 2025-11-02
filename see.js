document.getElementById('revealBtn').addEventListener('click', function() {
    const note = document.getElementById('personalNote');
    const prompt = document.getElementById('clickPrompt');
    note.style.display = 'block';
    prompt.style.display = 'none';  // Hide the prompt
    this.style.display = 'none'; // Hide button after click
    generateHearts();
});

function generateHearts() {
    const heartsContainer = document.getElementById('hearts');
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 3 + 's';
        heartsContainer.appendChild(heart);
        

    }
}
