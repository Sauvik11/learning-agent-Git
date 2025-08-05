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
    interests = db.Column(db.Text, nullable=True)  # Store as comma-separated string or JSON
    learning_style = db.Column(db.Text, nullable=True)  # e.g., visual, auditory
    created_at = db.Column(db.DateTime, default=db.func.now(), nullable=False)
    last_login = db.Column(db.DateTime, nullable=True)
    progress = db.Column(db.Text, nullable=True)  # Store as JSON or text
    response_data = db.Column(db.Text, nullable=True)  # Store as JSON or text