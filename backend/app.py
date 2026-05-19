from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv
from pymongo import MongoClient

# Load environment variables from .env file
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Load Gemini API key
genai_api_key = os.getenv("GOOGLE_API_KEY")
if not genai_api_key:
    raise ValueError("Set your GOOGLE_API_KEY in the .env file.")

# Configure Gemini
genai.configure(api_key=genai_api_key)

# Load model
model = genai.GenerativeModel("gemini-2.5-flash-lite")


client = MongoClient("mongodb://localhost:27017")
db = client["fir_assist"]
synopsis_collection = db["synopsis"]


# System prompt for legal assistant behavior
system_prompt = """
You are a law assistant specialized in Indian Penal Code (IPC) and Indian legal procedures.
If they greet you, greet them back. Be interactive.
For each valid legal query, your answer should be concise (within 100 words) and structured:
1) IPC Section(s) (if applicable)
2) Law Explanation (one-line clear explanation)
3) Steps the person should take (actionable steps)
Use simple, clear language understandable by the general public and police personnel.
Do not generate extra disclaimers or headings.
Maintain a neutral and polite tone while responding.
"""

@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        prompt = data.get("prompt", "").strip()
        user_id = data.get("userId")

        if not prompt:
            return jsonify({"success": False, "message": "Prompt is missing"}), 400

        response = model.generate_content([
            {"role": "user", "parts": [system_prompt + "\n" + prompt]}
        ])
        # Save to MongoDB
        synopsis_collection.insert_one({
            "userId": user_id,
            "prompt": prompt,
            "response": response.text
        })

        return jsonify({"success": True, "response": response.text})

    except Exception as e:
        print("ERROR:", str(e))
        return jsonify({"success": False, "message": str(e)}), 500

if __name__ == "__main__":
    app.run(port=5000, debug=True)
