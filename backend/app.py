from flask import Flask, jsonify,send_from_directory,request
from flask_migrate import Migrate
from utils.loader import load_pdf_text
from utils.chunker import split_into_chunks
from utils.vector_store import create_vector_store
from utils.tts import text_to_speech
from auth import auth_bp
from utils.models import db, User, Course, UserCourse
from dotenv import load_dotenv
from flask_cors import CORS 
import os
import re

load_dotenv()  # Loads variables from .env into environment

openai_api_key = os.environ.get("OPENAI_API_KEY")
if not openai_api_key or openai_api_key == os.environ.get("OPENAI_API_KEY"):
    print("Warning: OpenAI API key not set. Some features may not work.")
    print("Please set OPENAI_API_KEY in your .env file")

app = Flask(__name__)
migrate = Migrate(app, db)
CORS(app)

# Database Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get("MYSQL_URI")
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix='/auth')

UPLOADS_FOLDER = "uploads/courses"
AUDIO_BASE_FOLDER = "audio"

# Create database tables
with app.app_context():
    db.create_all()

def sanitize_directory_name(name):
    """Convert course name to a safe directory name."""
    name = name.lower().replace(" ", "-")
    return re.sub(r'[^a-z0-9\-]', '', name)


@app.route("/courses", methods=["GET"])
def get_courses():
    
    
    user_id = request.args.get('user_id', type=int)

    if not user_id:
        return jsonify({"error": "User ID required"}), 401

    user = User.query.get(user_id)
    if not user:
        return jsonify({"error": "User not found"}), 404

    courses = [
        {
            "id": course.id,
            "name": course.name,
            "description": course.description,
            "directory_path": course.directory_path,
            # "credits": course.credits,
            "thumbnail_url": f"{course.directory_path}",
            "progress": next((uc.progress for uc in course.users if uc.id == user_id), 0.0)
        }
        for course in user.courses
    ]

    print("Courses for user:1", user.username, courses)
    return jsonify(courses)

@app.route("/course/<int:course_id>/bytes", methods=["GET"])
def get_course_bytes(course_id):
    course = Course.query.get(course_id)
    if not course:
        return jsonify({"error": "Course not found"}), 404

    pdf_path = os.path.join(UPLOADS_FOLDER, course.directory_path, "content.pdf")
    if not os.path.exists(pdf_path):
        return jsonify({"error": "Course content not found"}), 404

    audio_folder = os.path.join(AUDIO_BASE_FOLDER, course.directory_path)
    os.makedirs(audio_folder, exist_ok=True)

    docs = load_pdf_text(pdf_path)
    chunks = split_into_chunks(docs)
    create_vector_store(chunks)

    byte_chunks = []
    for i, chunk in enumerate(chunks):
        byte_id = i + 1
        content = chunk.page_content.strip()
        filename = f"byte_{byte_id}.mp3"
        filepath = os.path.join(audio_folder, filename)

        if not os.path.exists(filepath):
            text_to_speech(content, filepath)

        byte_chunks.append({
            "id": byte_id,
            "content": content,
            "audio_url": f"/audio/{course.directory_path}/{filename}"
        })

    return jsonify(byte_chunks)

@app.route("/course/thumbnail/<path:directory_path>")
def serve_thumbnail(directory_path):
    thumbnail_path = os.path.join(UPLOADS_FOLDER, directory_path, "thumbnail.png")
    if not os.path.exists(thumbnail_path):
        return jsonify({"error": "Thumbnail not found"}), 404
    return send_from_directory(os.path.join(UPLOADS_FOLDER, directory_path), "thumbnail.png")

# Route to serve audio
@app.route("/audio/<path:filename>")
def serve_audio(filename):
    return send_from_directory(AUDIO_BASE_FOLDER, filename)

if __name__ == "__main__":
    app.run(debug=True, port=5001)