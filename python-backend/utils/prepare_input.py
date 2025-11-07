import pickle
import pandas as pd
import os

# Load feature names once at the top when the app starts
FEATURE_PATH = os.path.join(os.path.dirname(__file__), '..', 'models', 'feature_names.pkl')

try:
    with open(FEATURE_PATH, 'rb') as f:
        feature_names = pickle.load(f)
except FileNotFoundError:
    print("Warning: feature_names.pkl not found. Using dummy features.")
    # create dummy features so Flask can run
    feature_names = ['headache', 'fever', 'cough', 'nausea']

def prepare_input(user_symptoms):
    """
    Convert list of symptoms selected by the user into
    a DataFrame matching the model's expected input format.
    """
    # Initialize all features to 0
    input_dict = {feature: 0 for feature in feature_names}

    # Set 1 for symptoms provided by the user
    for symptom in user_symptoms:
        if symptom in input_dict:
            input_dict[symptom] = 1

    # Convert to DataFrame
    input_df = pd.DataFrame([input_dict])
    return input_df
