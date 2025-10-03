import os
import pickle
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify, redirect
import logging
from sklearn.preprocessing import MinMaxScaler


app = Flask(__name__)

# Global variables to store loaded models
malicious_model = None
twoclass_model = None

def load_models():
    """Load both XGBoost models at startup"""
    global malicious_model, twoclass_model
    
    try:
        # Load malicious classifier model
        with open('saved_models/malicious_XGB_model.pkl', 'rb') as f:
            malicious_model = pickle.load(f)
        
        # Load two-class classifier model
        with open('saved_models/twoClass_XGB_model.pkl', 'rb') as f:
            twoclass_model = pickle.load(f)
        
    except Exception as e:
        raise

def preprocess_data(df):
    """
    Preprocess the input dataframe by removing IP addresses and preparing features
    """
    try:
        
        scaler = MinMaxScaler()
        df[df.columns] = scaler.fit_transform(df[df.columns])
        
        return df
        
    except Exception as e:
        raise

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'malicious_model_loaded': malicious_model is not None,
        'twoclass_model_loaded': twoclass_model is not None
    })

@app.route('/predict/malicious', methods=['POST'])
def predict_malicious():
    try:
        if malicious_model is None:
            return jsonify({'error': 'Malicious classifier model not loaded'}), 500
        
        # Handle JSON data
        elif request.is_json:
            data = request.get_json()
            df = pd.DataFrame(data)
        
        else:
            return jsonify({'error': 'Please provide data as CSV file or JSON'}), 400
        
        # Preprocess the data
        processed_df = preprocess_data(df)
        
        # Make predictions
        predictions = malicious_model.predict(processed_df)
        probabilities = malicious_model.predict_proba(processed_df)

        predictionsMap = {0: 'Analysis', 1: 'Backdoor', 2: 'DoS', 3: 'Exploits', 4: 'Fuzzers', 5: 'Generic', 6: 'Reconnaissance', 7: 'Shellcode', 8: 'Worms'}
        
        # Prepare response
        results = []
        for i, (pred, prob) in enumerate(zip(predictions, probabilities)):
            results.append({
                'row_index': i,
                'predicted_class': int(pred),
                'predicted_label': predictionsMap.get(int(pred), 'unknown'),
                'confidence': float(max(prob)),
                'probabilities': prob.tolist()
            })
        
        return jsonify({
            'model_type': 'malicious_classifier',
            'total_predictions': len(results),
            'predictions': results
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/predict/twoclass', methods=['POST'])
def predict_twoclass():
    try:
        if twoclass_model is None:
            return jsonify({'error': 'Two-class classifier model not loaded'}), 500
        
        # Handle JSON data
        elif request.is_json:
            data = request.get_json()
            df = pd.DataFrame(data)
        
        else:
            return jsonify({'error': 'Please provide data as CSV file or JSON'}), 400
        
        # Preprocess the data
        processed_df = preprocess_data(df)
        
        # Make predictions
        predictions = twoclass_model.predict(processed_df)
        probabilities = twoclass_model.predict_proba(processed_df)

        predictionsMap = {
            0: 'benign',
            1: 'malicious'
        }
        
        # Prepare response
        results = []
        for i, (pred, prob) in enumerate(zip(predictions, probabilities)):
            results.append({
                'row_index': i,
                'predicted_class': int(pred),
                'predicted_label': predictionsMap[int(pred)],
                'is_malicious': bool(pred),
                'confidence': float(max(prob)),
                'probabilities': {
                    'benign': float(prob[0]),
                    'malicious': float(prob[1])
                }
            })
        
        return jsonify({
            'model_type': 'twoclass_classifier',
            'total_predictions': len(results),
            'predictions': results
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/models/info', methods=['GET'])
def model_info():
    try:
        info = {
            'malicious_model': {
                'loaded': malicious_model is not None,
                'type': type(malicious_model).__name__ if malicious_model else None,
                'n_classes': getattr(malicious_model, 'n_classes_', None) if malicious_model else None
            },
            'twoclass_model': {
                'loaded': twoclass_model is not None,
                'type': type(twoclass_model).__name__ if twoclass_model else None,
                'n_classes': getattr(twoclass_model, 'n_classes_', None) if twoclass_model else None
            }
        }
        return jsonify(info)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Load models on startup
    load_models()
    
    # Start the Flask application
    app.run(debug=True, host='0.0.0.0', port=5001)