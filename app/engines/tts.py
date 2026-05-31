import pyttsx3
import threading

class TextToSpeech:
    def __init__(self):
        pass

    def speak(self, text):
        def _run():
            engine = None
            try:
                engine = pyttsx3.init()
                engine.setProperty('rate', 180)
                engine.say(text)
                engine.runAndWait()
            except Exception as e:
                print(f"TTS Error: {e}")
            finally:
                if engine:
                    try:
                        engine.stop()
                    except:
                        pass

        thread = threading.Thread(target=_run)
        thread.start()

tts = TextToSpeech()