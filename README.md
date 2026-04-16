HammerPass: AI Password Suite

HammerPass is a modern, cyber-security-themed dashboard that generates secure passwords and leverages artificial intelligence to analyze their strengths and weaknesses. Designed for both quick utility and educational feedback, it combines local, client-side generation with a powerful Python backend.

🚀 Features

  Local Password Generation: Instantly creates a random 16-character secure password utilizing uppercase, lowercase, numbers, and symbols.

  Real-time Strength Meter: Evaluates password complexity locally, updating a visual progress bar with color-coded feedback ranging from "None" to "Excellent".

  AI Password Analysis: Uses Google's Gemini 1.5 Flash model to provide a concise, structured breakdown of a password's specific strengths and vulnerabilities.

  One-Click Copy: Easily copy your newly generated or manually typed password to your clipboard with a built-in SVG button.

  Modern UI/UX: Features a dark-themed, responsive card design with a sleek gradient background and a custom Hammer/Shield logo.

🛠️ Tech Stack

Frontend:

  HTML5 & CSS3: For a responsive, styled layout utilizing a dark UI theme.

  Vanilla JavaScript: Handles local password generation, strength evaluation logic, API fetching, and UI updates.

Backend:

  Python (Flask): Serves as the API gateway on 127.0.0.1:5000 to handle cross-origin requests securely.

  Google Generative AI: Integrates gemini-1.5-flash via the google.generativeai SDK to analyze the password data.

⚙️ Installation & Setup

To run this project locally, you will need Python installed on your machine.
1. Clone the repository

Ensure all project files (app.py, index.html, script.js, style.css, file.svg) are located in the same directory.

2. Install Backend Dependencies

Install the required Python packages using pip:

    Bash pip install flask flask-cors google-generativeai

3. Configure the AI API Key

   Obtain an API key from Google AI Studio.

   Open app.py and replace the placeholder API key with your actual key:

       Python   os.environ["GOOGLE_API_KEY"] = "YOUR-API-KEY-HERE"

   Note: Hardcoding API keys is not recommended for production. Consider using a .env file for deployment.

5. Run the Backend Server

Start the Flask application:
Bash              
        
      python app.py

The server will start running on http://127.0.0.1:5000.
5. Launch the Frontend

Simply double-click the index.html file to open it in your preferred web browser. Alternatively, serve it using a local development server like Live Server in VS Code.
🧠 How the AI Analysis Works

When a user enters or generates a password, the frontend pauses for 1000ms (debouncing) to prevent API spam. It then sends a POST request to the Flask server's /analyze-password route.

The backend acts as a Cybersecurity Password Analyst, feeding the password into the Gemini model with a strict prompt to return a 10-word maximum, formatted numbered list of "Strengths" and "Weaknesses". The result is then parsed and displayed dynamically in the UI.
