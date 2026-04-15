import os
import google.generativeai as genai
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# --- Configure Gemini ---
# Note: Ensure this API key is valid. For production, never hardcode keys!
os.environ["GOOGLE_API_KEY"] = "YOUR-API-KEY-HERE"
genai.configure(api_key=os.environ["GOOGLE_API_KEY"])

# Updated to the correct model name for Gemini 3 Flash
model = genai.GenerativeModel('gemini-1.5-flash') 

@app.route('/analyze-password', methods=['POST'])
def analyze_password():
    try:
        data = request.get_json()
        password = data.get('password', '')

        if not password:
            return jsonify({"analysis": "Please enter a password."})

        # Structured prompt to ensure the AI follows your UI constraints
        prompt = f"""
        Role: You are a Cybersecurity Password Analyst.
        Task: Analyze the provided password for strengths and weaknesses.
        
        Formatting Rules:
        1. Use two distinct sections: "Strengths" and "Weaknesses".
        2. Use numbered lists (1., 2., 3.).
        3. Each point must be a single line.
        4. Keep each point under 10 words.
        5. Do not include introductory or concluding text.

        Password to analyze: {password}
        """

        print(f"Calling Gemini for password: {password}") 
        
        # Generation call
        response = model.generate_content(prompt)
        
        # In case the model returns an empty response or fails silently
        if not response.text:
            return jsonify({"analysis": "AI was unable to generate a response. Try a different password."})

        return jsonify({"analysis": response.text})

    except Exception as e:
        # Logging error to terminal for debugging
        print(f"DEBUG: Error type: {type(e).__name__}, Message: {str(e)}")
        return jsonify({"error": "Failed to reach AI service. Check your API key and connection."}), 500

if __name__ == '__main__':
    # Running on default port 5000 to match your frontend fetch call
    app.run(host='127.0.0.1', port=5000, debug=True)