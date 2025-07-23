import os
import requests

ELEVENLABS_API_KEY = os.getenv("ELEVENLABS_API_KEY")
print("API Key:", ELEVENLABS_API_KEY)
VOICE_ID = "EXAVITQu4vr4xnSDxMaL"  # Default voice or replace with yours

def text_to_speech(text, output_path):
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}"
    limited_text = text[:200]
    headers = {
        "Accept": "audio/mpeg",
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY
    }

    data = {
        "text": limited_text,
        "model_id": "eleven_monolingual_v1",  # can change to "eleven_multilingual_v2"
        "voice_settings": {
            "stability": 0.5,
            "similarity_boost": 0.75
        }
    }

    response = requests.post(url, json=data, headers=headers)
    print(response.status_code, response.text,"respoonsee")
    response.raise_for_status()

    with open(output_path, "wb") as f:
        f.write(response.content)
