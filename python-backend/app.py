from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import json
import uuid
from datetime import datetime
from database.db_init import init_db
from routes.predict_routes import predict_bp

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}})

app.register_blueprint(predict_bp)

# Initialize database on startup
init_db()

@app.route('/api/symptoms', methods=['POST'])
def submit_symptoms():
    try:
        data = request.json
        symptoms = data.get('symptoms', [])
        
        if not symptoms:
            return jsonify({'error': 'No symptoms provided'}), 400
        
        session_id = str(uuid.uuid4())
        now = datetime.now().isoformat()
        
        conn = sqlite3.connect('symptoms.db')
        cursor = conn.cursor()
        
        cursor.execute(
            'INSERT INTO sessions (id, created_at) VALUES (?, ?)',
            (session_id, now)
        )
        
        for symptom in symptoms:
            symptom_id = str(uuid.uuid4())
            cursor.execute(
                '''INSERT INTO symptoms 
                   (id, session_id, name, body_part, severity, duration, description, created_at) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
                (
                    symptom_id,
                    session_id,
                    symptom['name'],
                    symptom['bodyPart'],
                    symptom['severity'],
                    symptom['duration'],
                    symptom.get('description', ''),
                    now
                )
            )
        
        conn.commit()
        conn.close()
        
        return jsonify({
            'success': True,
            'message': 'Symptoms recorded successfully',
            'session_id': session_id
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    
@app.route("/api/body-part", methods=["POST"])
def save_body_part():
    data = request.json
    body_part = data.get("bodyPart")
    if not body_part:
        return jsonify({"success": False, "message": "No body part provided"}), 400
    # Optionally log or store body part in DB
    print("Selected body part:", body_part)
    return jsonify({"success": True, "bodyPart": body_part}), 200

@app.route('/api/sessions/<session_id>', methods=['GET'])
def get_session(session_id):
    try:
        conn = sqlite3.connect('symptoms.db')
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM sessions WHERE id = ?', (session_id,))
        session = cursor.fetchone()
        
        if not session:
            return jsonify({'error': 'Session not found'}), 404
        
        cursor.execute('SELECT * FROM symptoms WHERE session_id = ?', (session_id,))
        symptoms = cursor.fetchall()
        
        symptoms_list = []
        for symptom in symptoms:
            symptoms_list.append({
                'id': symptom['id'],
                'name': symptom['name'],
                'bodyPart': symptom['body_part'],
                'severity': symptom['severity'],
                'duration': symptom['duration'],
                'description': symptom['description'],
                'createdAt': symptom['created_at']
            })
        
        conn.close()
        
        return jsonify({
            'success': True,
            'session': {
                'id': session['id'],
                'createdAt': session['created_at'],
                'symptoms': symptoms_list
            }
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
