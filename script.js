// Local Generator (Quick & Secure)
document.getElementById('gen-btn').addEventListener('click', () => {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let retVal = "";
    for (let i = 0; i < 16; ++i) {
        retVal += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    
    // Updated to match the new ID in index.html
    const passwordField = document.getElementById('password-field');
    passwordField.value = retVal;
    
    // Automatically evaluate the generated password
    evaluateStrength();
});

// Strength Evaluator & Gemini Trigger
let timeout = null;

function evaluateStrength() {
    // Updated to match the new ID in index.html
    const pass = document.getElementById('password-field').value;
    const bar = document.getElementById('strength-bar');
    const label = document.querySelector('#strength-label span');
    
    // 1. Calculate Score
    let score = 0;
    if (pass.length === 0) {
        score = 0;
    } else {
        score = 1; // Base score for having at least one character
        if (pass.length > 8) score++;
        if (pass.length > 12) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^A-Za-z0-9]/.test(pass)) score++;
    }

    // 2. Map Score to UI
    const colors = ['#dddddd', '#ff4d4d', '#ffa64d', '#99ff99', '#2eb82e', '#1a73e8'];
    const text = ['None', 'Weak', 'Fair', 'Strong', 'Very Strong', 'Excellent'];

    // Use Math.min to stay within array bounds (0 to 5)
    const index = Math.min(score, text.length - 1);

    bar.style.width = (index * 20) + "%";
    bar.style.backgroundColor = colors[index];
    label.innerText = text[index];

    // 3. Gemini AI Trigger (Debounce to avoid rate limits)
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        if (pass.length > 0) {
            callGeminiAI(pass);
        } else {
            document.getElementById('ai-feedback').innerText = "Waiting for input...";
        }
    }, 1000); 
}

async function callGeminiAI(password) {
    const feedback = document.getElementById('ai-feedback');
    feedback.innerText = "Gemini is analyzing...";

    try {
        const response = await fetch('http://127.0.0.1:5000/analyze-password', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ password: password })
        });
        const data = await response.json();
        feedback.innerText = data.analysis;
    } catch (err) {
        feedback.innerText = "AI Analysis unavailable (Check Flask server)";
    }
}

function copyToClipboard() {
    // Updated to match the new ID in index.html
    const copyText = document.getElementById("password-field");
    
    if (copyText.value === "") {
        alert("Nothing to copy!");
        return;
    }

    copyText.select();
    copyText.setSelectionRange(0, 99999); // For mobile devices
    
    try {
        navigator.clipboard.writeText(copyText.value);
        alert("Password copied to clipboard!");
    } catch (err) {
        // Fallback for older browsers
        document.execCommand("copy");
        alert("Password copied!");
    }
}