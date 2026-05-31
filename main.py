from flask import Flask, render_template
from flask_sock import Sock
import json
from app.engines.nlp import nlp_engine
from app.engines.tts import tts

app = Flask(__name__)
sock = Sock(app)

@app.route('/')
def index():
    return render_template('index.html')

@sock.route('/ws')
def websocket(ws):
    while True:
        data = ws.receive()
        if data:
            # Send user message
            ws.send(json.dumps({"type": "user", "text": data}))

            # Process NLP
            result = nlp_engine.process(data)
            response_text = result.get("response", "Error processing request.")

            # Send bot response
            ws.send(json.dumps({"type": "bot", "text": response_text}))

            # Speak response (non-blocking)
            tts.speak(response_text)

if __name__ == '__main__':
    app.run(debug=True, port=5000)