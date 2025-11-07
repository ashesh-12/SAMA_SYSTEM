import joblib
import json
import os

# Paths
FEATURES_PATH = os.path.join('models', 'feature_names.pkl')   # Path to your feature names
OUTPUT_JSON = os.path.join('models', 'symptoms_by_body_part.json')

# Load feature names from model
feature_names = joblib.load(FEATURES_PATH)

# Final body part mapping provided by you
body_part_mapping = {
    "Head": [
        "anxiety and nervousness", "depression", "depressive or psychotic symptoms",
        "dizziness", "insomnia", "abnormal involuntary movements",
        "headache", "nausea", "fainting", "feeling ill",
        "loss of sensation", "disturbance of memory", "delusions or hallucinations",
        "fears and phobias", "low self-esteem", "temper problems", "excessive anger",
        "difficulty speaking", "hoarse voice", "sore throat", "nasal congestion",
        "diminished hearing", "ringing in ear", "plugged feeling in ear", "fluid in ear",
        "white discharge from eye", "diminished vision", "double vision", "symptoms of eye",
        "pain in eye", "foreign body sensation in eye", "eye redness", "lacrimation",
        "itchiness of eye", "eye burns or stings", "spots or clouds in vision"
    ],
    "Chest": [
        "shortness of breath", "sharp chest pain", "chest tightness",
        "palpitations", "irregular heartbeat", "cough", "coughing up sputum",
        "difficulty breathing", "wheezing", "abnormal breathing sounds",
        "increased heart rate", "peripheral edema", "fluid retention"
    ],
    "Abdomen": [
        "sharp abdominal pain", "vomiting", "diarrhea", "vomiting blood",
        "abdominal pain", "lower abdominal pain", "upper abdominal pain",
        "burning abdominal pain", "constipation", "heartburn", "regurgitation.1",
        "blood in stool", "retention of urine", "frequent urination",
        "involuntary urination", "painful urination", "vaginal itching",
        "vaginal discharge", "intermenstrual bleeding", "vaginal pain",
        "pelvic pain", "pain during pregnancy", "problems during pregnancy",
        "spotting or bleeding during pregnancy", "cramps and spasms",
        "blood clots during menstrual periods"
    ],
    "Left Arm": [
        "hand or finger pain", "wrist pain", "hand or finger swelling",
        "arm pain", "wrist swelling", "arm swelling", "pain", "weakness",
        "numbness", "shoulder pain"
    ],
    "Right Arm": [
        "hand or finger pain", "wrist pain", "hand or finger swelling",
        "arm pain", "wrist swelling", "arm swelling", "pain", "weakness",
        "numbness", "shoulder pain"
    ],
    "Left Leg": [
        "leg pain", "hip pain", "knee pain", "foot or toe pain",
        "ankle pain", "bones are painful", "knee swelling", "leg swelling",
        "foot or toe swelling", "weakness", "lower body pain"
    ],
    "Right Leg": [
        "leg pain", "hip pain", "knee pain", "foot or toe pain",
        "ankle pain", "bones are painful", "knee swelling", "leg swelling",
        "foot or toe swelling", "weakness", "lower body pain"
    ]
}

# Filter the mapping to only include symptoms present in feature_names.pkl
filtered_mapping = {}
for body, symptoms in body_part_mapping.items():
    filtered_mapping[body] = [s for s in symptoms if s in feature_names]

# Save as JSON
with open(OUTPUT_JSON, 'w') as f:
    json.dump(filtered_mapping, f, indent=4)

print(f"Filtered symptom mapping saved to {OUTPUT_JSON}")
