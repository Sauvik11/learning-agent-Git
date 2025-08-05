from flask import Flask, jsonify,send_from_directory
from utils.loader import load_pdf_text
from utils.chunker import split_into_chunks
from utils.vector_store import create_vector_store
from utils.tts import text_to_speech
from auth import auth_bp
from utils.models import db, User
from dotenv import load_dotenv
from flask_cors import CORS 
import os

load_dotenv()  # Loads variables from .env into environment

openai_api_key = os.environ.get("OPENAI_API_KEY")
if not openai_api_key or openai_api_key == "your-openai-api-key-here":
    print("Warning: OpenAI API key not set. Some features may not work.")
    print("Please set OPENAI_API_KEY in your .env file")

app = Flask(__name__)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get("MYSQL_URI")
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')


# Create database tables
with app.app_context():
    db.create_all()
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
    app.run(debug=True, port=5001)