import os
import json
from docx import Document
from openai import OpenAI
from utils.models import db, User, Course, UserModule
from dotenv import load_dotenv

load_dotenv()

openai_client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
UPLOADS_FOLDER = "uploads"

def create_modules(user_id, course_name):
    """Generate course modules, examples, times, and summaries, saving to content.json."""
    # Fetch user interests and course directory_path
    user = User.query.get(user_id)
    if not user:
        raise ValueError("User not found")
    interests = user.interests or ["General"]
    
    course = Course.query.filter_by(id=1).first()
    if not course:
        raise ValueError("Course not found")
    directory_path = course.directory_path

    # Read content.docx
    print("Directory Path:", directory_path,"uploads folder:", UPLOADS_FOLDER)
    docx_path = os.path.join(UPLOADS_FOLDER, directory_path, "content.docx")
    if not os.path.exists(docx_path):
        raise FileNotFoundError("content.docx not found")

    doc = Document(docx_path)
    content = "\n".join([para.text for para in doc.paragraphs if para.text.strip()])

    # Summarize if content is too large (>50,000 characters)
    max_chars = 50000
    if len(content) > max_chars:
        prompt = f"Summarize the following course content into 500–1000 words, preserving key concepts and structure:\n\n{content[:max_chars]}"
        response = openai_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=2000
        )
        content = response.choices[0].message.content
        # Cache summary
        summary_path = os.path.join(UPLOADS_FOLDER, directory_path, "summary.txt")
        with open(summary_path, "w", encoding="utf-8") as f:
            f.write(content)

    # Prompt LLM for module creation
    prompt = f"""
    Given the following course content and user interests ({', '.join(interests)}):
    1. Organize content into logical modules with titles and content. Use headings if present, or create modules based on themes.
    2. Validate existing module structure, suggesting improvements if needed.
    3. Generate examples/case studies for each interest per module.
    4. Estimate completion time per module (e.g., "10 minutes") based on length/complexity.
    5. Provide a 50–100 word summary per module.
    6.Output JSON: [{{
    "id": integer,
    "title": string,
    "content": string,
    "estimated_time": string,
    "examples": {{ interest: string }},
    "about": string
    }}].
    
    Ensure the output is a valid JSON array only. Do not include any text, explanation, or markdown syntax before or after the JSON.
    
    Content:
    {content}
    """
    response = openai_client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=4000
    )
    print("Response from OpenAI:", response.choices[0].message.content)
    modules = json.loads(response.choices[0].message.content)

    # Save content.json
    content_json_path = os.path.join(UPLOADS_FOLDER, directory_path, "content.json")
    with open(content_json_path, "w", encoding="utf-8") as f:
        json.dump(modules, f, indent=2)

    # Populate user_modules
    for module in modules:
        user_module = UserModule(
            user_id=user_id,
            course_id=course.id,
            module_id=module["id"],
            progress=0.0,
            estimated_time=module["estimated_time"]
        )
        db.session.add(user_module)
    db.session.commit()

    return modules