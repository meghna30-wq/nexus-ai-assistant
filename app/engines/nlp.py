import os
import requests
from dotenv import load_dotenv

load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

class NLPProcessor:
    def process(self, text: str):
        if not GROQ_API_KEY:
            return {"response": "API Key missing in .env file!"}
        
        url = "https://api.groq.com/openai/v1/chat/completions"
        
        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": "llama-3.3-70b-versatile",
            "messages": [
                {
                    "role": "system",
                    "content": "You are Nexus, a helpful and witty AI assistant. Keep responses concise."
                },
                {"role": "user", "content": text}
            ],
            "temperature": 0.7
        }

        try:
            response = requests.post(
                url,
                headers=headers,
                json=payload,
                timeout=15
            )
            
            if response.status_code == 200:
                result = response.json()
                try:
                    return {"response": result["choices"][0]["message"]["content"]}
                except:
                    return {"response": "Error parsing AI response."}
            else:
                return {"response": f"Groq Error {response.status_code}"}
                
        except Exception as e:
            return {"response": f"Connection Error: {str(e)}"}

nlp_engine = NLPProcessor()