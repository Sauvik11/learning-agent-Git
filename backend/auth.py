from flask import Blueprint, jsonify, request
from utils.models import db, User
import bcrypt
import json
 
auth_bp = Blueprint('auth', __name__)


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")
    first_name = data.get("first_name")
    last_name = data.get("last_name")
    interests = data.get("interests")  # Expecting a list or comma-separated string
    learning_style = data.get("learning_style")

    if not username or not email or not password:
        return jsonify({"error": "Missing required fields"}), 400

    # Check if user already exists
    if User.query.filter_by(email=email).first() or User.query.filter_by(username=username).first():
        return jsonify({"error": "Email or username already registered"}), 400

    # Hash password
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

    # Create new user
    new_user = User(
        username=username,
        email=email,
        password=hashed_password.decode('utf-8'),
        first_name=first_name,
        last_name=last_name,
        interests=interests,
        learning_style=learning_style
    )
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User registered successfully"}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Missing required fields"}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not bcrypt.checkpw(password.encode('utf-8'), user.password.encode('utf-8')):
        return jsonify({"error": "Invalid email or password"}), 401

    # Update last_login timestamp
    user.last_login = db.func.now()
    db.session.commit()

    return jsonify({
        "message": "Login successful",
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "interests": user.interests,
            "learning_style": user.learning_style
        }
    }), 200

@auth_bp.route("/update-profile", methods=["PUT"])
def update_profile():
    data = request.get_json()
    email = data.get("email")  # We'll need to identify the user somehow

    # For now, let's assume we get the user email or ID from the request
    # In a real app, you'd get this from a JWT token or session
    first_name = data.get("first_name")
    last_name = data.get("last_name")
    interests = data.get("interests")
    learning_style = data.get("learning_style")

    # Onboarding preferences - separate fields
    language = data.get("language")  # Expected to be an object with code, name
    tutor = data.get("tutor")  # Expected to be an object with id, title, image

    # For this demo, we'll update based on email
    # In production, you'd use proper authentication
    if not email:
        return jsonify({"error": "Email required for profile update"}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404

    # Update basic user fields
    if first_name is not None:
        user.first_name = first_name
    if last_name is not None:
        user.last_name = last_name
    if interests is not None:
        user.interests = interests
    if learning_style is not None:
        user.learning_style = learning_style

    # Update language preferences
    if language is not None:
        if isinstance(language, dict):
            user.language_code = language.get('code')
            user.language_name = language.get('name')
        elif isinstance(language, str):
            user.language_code = language
            user.language_name = language

    # Update tutor preferences
    if tutor is not None:
        if isinstance(tutor, dict):
            user.tutor_type = tutor.get('id')
            user.tutor_title = tutor.get('title')
            user.tutor_image = tutor.get('image')
        elif isinstance(tutor, str):
            # Handle string format (for backward compatibility)
            try:
                tutor_data = json.loads(tutor)
                user.tutor_type = tutor_data.get('id')
                user.tutor_title = tutor_data.get('title')
                user.tutor_image = tutor_data.get('image')
            except:
                user.tutor_type = tutor

    db.session.commit()

    return jsonify({"message": "Profile updated successfully"}), 200

@auth_bp.route("/profile", methods=["GET"])
def get_profile():
    # For this demo, we'll get user by email from query params
    # In production, you'd get this from JWT token
    email = request.args.get("email")

    if not email:
        return jsonify({"error": "Email required"}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({"error": "User not found"}), 404

    # Build language object from separate fields
    language = None
    if user.language_code and user.language_name:
        language = {
            "code": user.language_code,
            "name": user.language_name
        }

    # Build tutor object from separate fields
    tutor = None
    if user.tutor_type and user.tutor_title:
        tutor = {
            "id": user.tutor_type,
            "title": user.tutor_title,
            "image": user.tutor_image
        }

    # Check onboarding completion based on required fields
    onboarding_completed = bool(
        user.learning_style and
        user.language_code and
        user.tutor_type
    )

    return jsonify({
        "user": {
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "first_name": user.first_name,
            "last_name": user.last_name,
            "interests": user.interests,
            "learning_style": user.learning_style,
            "language": language,
            "tutor": tutor,
            "onboarding_completed": onboarding_completed,
            "created_at": user.created_at.isoformat() if user.created_at else None,
            "last_login": user.last_login.isoformat() if user.last_login else None
        }
    }), 200

@auth_bp.route("/admin/users", methods=["GET"])
def admin_view_users():
    """Admin endpoint to view all users (for development only)"""
    try:
        users = User.query.all()
        users_data = []

        for user in users:
            # Build language object from separate fields
            language = None
            if user.language_code and user.language_name:
                language = {
                    "code": user.language_code,
                    "name": user.language_name
                }

            # Build tutor object from separate fields
            tutor = None
            if user.tutor_type and user.tutor_title:
                tutor = {
                    "id": user.tutor_type,
                    "title": user.tutor_title,
                    "image": user.tutor_image
                }

            # Check onboarding completion
            onboarding_completed = bool(
                user.interests and
                user.learning_style and
                user.language_code and
                user.tutor_type
            )

            users_data.append({
                "id": user.id,
                "username": user.username,
                "email": user.email,
                "first_name": user.first_name,
                "last_name": user.last_name,
                "interests": user.interests,
                "learning_style": user.learning_style,
                "language": language,
                "tutor": tutor,
                "onboarding_completed": onboarding_completed,
                "created_at": user.created_at.isoformat() if user.created_at else None,
                "last_login": user.last_login.isoformat() if user.last_login else None
            })

        return jsonify({
            "total_users": len(users),
            "users": users_data
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500