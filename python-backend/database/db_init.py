import os
import sqlite3

DB_PATH = "symptoms.db"

def init_db():
    # Create database if it doesn't exist
    if not os.path.exists(DB_PATH):
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        
        # Create sessions table
        cursor.execute('''
            CREATE TABLE sessions (
                id TEXT PRIMARY KEY,
                created_at TEXT
            )
        ''')
        
        # Create symptoms table
        cursor.execute('''
            CREATE TABLE symptoms (
                id TEXT PRIMARY KEY,
                session_id TEXT,
                name TEXT,
                body_part TEXT,
                severity TEXT,
                duration TEXT,
                description TEXT,
                created_at TEXT,
                FOREIGN KEY(session_id) REFERENCES sessions(id)
            )
        ''')
        
        conn.commit()
        conn.close()
    
    # ✅ Corrected print statement without emoji
    print("Database initialized successfully at:", DB_PATH)
