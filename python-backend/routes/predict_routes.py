from flask import Blueprint, request, jsonify
import os
import joblib
from utils.prepare_input import prepare_input
# from flask_cors import CORS

# allowed_origins = ["http://localhost:3001", "http://localhost:5173"]
# from flask_cors import CORS
# Create blueprint
predict_bp = Blueprint('predict_bp', __name__)

# ✅ Enable CORS for this blueprint
# CORS(predict_bp, resources={r"/*": {"origins": allowed_origins}}, supports_credentials=True)

# Load model once at startup (memory-mapped)
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'rf_model_balanced.pkl')
rf_model = joblib.load(MODEL_PATH, mmap_mode='r')

# API endpoint
@predict_bp.route('/api/analyze', methods=['POST'])
def analyze_symptoms():
    try:
        data = request.json
        symptoms = data.get('symptoms', [])

        if not symptoms:
            return jsonify({'error': 'No symptoms provided'}), 400

        # Handle list of symptom names (from frontend)
        user_symptoms = [s['name'] if isinstance(s, dict) else s for s in symptoms]

        # Prepare input for the model
        input_df = prepare_input(user_symptoms)

        # Predict disease
        predicted_disease = rf_model.predict(input_df)[0]

        return jsonify({
            'success': True,
            'predicted_disease': predicted_disease,
            'symptoms_used': user_symptoms
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500
