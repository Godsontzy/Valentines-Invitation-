const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// This variable keeps track of the current font size
let currentSize = 1.2; 

noBtn.addEventListener('click', () => {
    // Increase the font size multiplier
    currentSize += 0.5;
    
    // Apply the new size to the Yes button
    yesBtn.style.fontSize = `${currentSize}rem`;
    
    // Optionally change the text on the No button for fun
    const messages = [
        "Are you sure?", 
        "Really sure?", 
        "Think again!", 
        "Last chance!", 
        "Surely not?", 
        "You're breaking my heart!", 
        "I'm gonna cry...",
        "Plsss?"
    ];
    
    // Pick a random message (or cycle through them)
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    noBtn.textContent = randomMessage;
});

function nextPage() {
    // What happens when they finally click Yes
    document.body.innerHTML = `
        <div style="text-align: center;">
            <h1 style="font-size: 4rem; color: #d32f2f;">YAY! See you on the 14th! ❤️</h1>
            <p style="font-size: 1.5rem;">I knew you would say yes!</p>
        </div>
    `;
}