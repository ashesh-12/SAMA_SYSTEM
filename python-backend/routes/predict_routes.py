from flask import Blueprint, request, jsonify
import os, joblib, sqlite3, uuid
from datetime import datetime
from utils.prepare_input import prepare_input

predict_bp = Blueprint('predict_bp', __name__)

MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'rf_model_balanced.pkl')
try:
    rf_model = joblib.load(MODEL_PATH, mmap_mode='r')
except FileNotFoundError:
    print("Warning: rf_model_balanced.pkl not found. Using dummy prediction.")
    rf_model = None

DB_PATH = os.path.join(os.path.dirname(__file__), '..', 'database', 'symptoms.db')

@predict_bp.route('/api/analyze', methods=['POST'])
def analyze_symptoms():
    try:
        data = request.json
        symptoms = data.get('symptoms', [])

        if not symptoms:
            return jsonify({'error': 'No symptoms provided'}), 400

        # Extract names
        user_symptoms = [s['name'] if isinstance(s, dict) else s for s in symptoms]

        # Prepare input
        input_df = prepare_input(user_symptoms)

        # Predict
        predicted_disease = rf_model.predict(input_df)[0]

        # --- Save to DB automatically ---
        session_id = str(uuid.uuid4())
        now = datetime.now().isoformat()
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()

        # Create session
        cursor.execute('INSERT INTO sessions (id, created_at) VALUES (?, ?)', (session_id, now))

        # Save symptoms
        for symptom in symptoms:
            symptom_id = str(uuid.uuid4())
            cursor.execute(
                '''INSERT INTO symptoms 
                   (id, session_id, name, body_part, severity, duration, description, created_at) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
                (
                    symptom_id,
                    session_id,
                    symptom.get('name', ''),
                    symptom.get('bodyPart', ''),
                    symptom.get('severity', 0),
                    symptom.get('duration', ''),
                    symptom.get('description', ''),
                    now
                )
            )

        conn.commit()
        conn.close()

        return jsonify({
            'success': True,
            'predicted_disease': predicted_disease,
            'symptoms_used': user_symptoms,
            'session_id': session_id
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500
