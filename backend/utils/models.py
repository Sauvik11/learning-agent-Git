from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    first_name = db.Column(db.String(50), nullable=True)
    last_name = db.Column(db.String(50), nullable=True)
    interests = db.Column(db.Text, nullable=True)  # User's learning interests
    learning_style = db.Column(db.String(50), nullable=True)  # visual, auditory, kinesthetic, reading

    # Onboarding preferences - separate fields
    language_code = db.Column(db.String(10), nullable=True)  # e.g., 'en', 'ko', 'es'
    language_name = db.Column(db.String(50), nullable=True)  # e.g., 'English', 'Korean'
    tutor_type = db.Column(db.String(50), nullable=True)  # e.g., 'historical', 'actor', 'scientist'
    tutor_title = db.Column(db.String(100), nullable=True)  # e.g., 'Your favourite historical figure'
    tutor_image = db.Column(db.String(255), nullable=True)  # URL to tutor image

    # System fields
    created_at = db.Column(db.DateTime, default=db.func.now(), nullable=False)
    last_login = db.Column(db.DateTime, nullable=True)
    progress = db.Column(db.Text, nullable=True)  # Store as JSON or text
    response_data = db.Column(db.Text, nullable=True)  # Store as JSON or text (for backward compatibility)
    courses = db.relationship('Course', secondary='user_courses', back_populates='users')

class Course(db.Model):
    __tablename__ = 'courses'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=True)
    directory_path = db.Column(db.String(200), nullable=False, unique=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    users = db.relationship('User', secondary='user_courses', back_populates='courses')

class UserCourse(db.Model):
    __tablename__ = 'user_courses'
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), primary_key=True)
    course_id = db.Column(db.Integer, db.ForeignKey('courses.id'), primary_key=True)
    progress = db.Column(db.Float, default=0.0)
    enrollment_date = db.Column(db.DateTime, default=datetime.utcnow)
    
class UserModule(db.Model):
    __tablename__ = 'user_modules'
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), primary_key=True)
    course_id = db.Column(db.Integer, db.ForeignKey('courses.id'), primary_key=True)
    module_id = db.Column(db.Integer, primary_key=True)
    progress = db.Column(db.Float, default=0.0)
    estimated_time = db.Column(db.String(50), nullable=True)  # e.g., "10 minutes"