from flask import Flask, jsonify,send_from_directory
from utils.loader import load_pdf_text
from utils.chunker import split_into_chunks
from utils.vector_store import create_vector_store
from utils.tts import text_to_speech
from dotenv import load_dotenv
from flask_cors import CORS 
import os

load_dotenv()  # Loads variables from .env into environment

openai_api_key = os.environ.get("OPENAI_API_KEY")

app = Flask(__name__)
CORS(app)
AUDIO_FOLDER = "audio"

@app.route("/course/bytes", methods=["GET"])
def get_course_chunks():
    docs = load_pdf_text("uploads/course1.pdf")
    chunks = split_into_chunks(docs)
    create_vector_store(chunks)

    byte_chunks = []

    for i, chunk in enumerate(chunks):
        byte_id = i + 1
        content = chunk.page_content.strip()
        filename = f"byte{byte_id}.mp3"
        filepath = os.path.join(AUDIO_FOLDER, filename)

        # Generate audio if not already exists
        # if not os.path.exists(filepath):
        #     text_to_speech(content, filepath)

        byte_chunks.append({
            "id": byte_id,
            "content": content,
            "audio_url": f"/audio/{filename}"
        })

    return jsonify(byte_chunks)


# Route to serve audio
@app.route("/audio/<filename>")
def serve_audio(filename):
    return send_from_directory(AUDIO_FOLDER, filename)

if __name__ == "__main__":
 app.run(debug=True)