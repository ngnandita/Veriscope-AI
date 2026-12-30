
import os
import joblib
import numpy as np

from flask import Flask, request, jsonify
from flask_cors import CORS

from database import (
    init_db,
    save_analysis,
    get_all_analyses,
    get_statistics,
    delete_analysis
)

app = Flask(__name__)
CORS(app)

# Load trained ML model
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(
    BASE_DIR, "models", "fake_news_model.pkl"
)

model = joblib.load(MODEL_PATH)

# Initialize SQLite database
init_db()


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Fake News Detector API is running!",
        "status": "success"
    })


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None
    })


@app.route("/api/predict", methods=["POST"])
def predict_news():
    try:
        data = request.get_json(silent=True) or {}
        news_text = data.get("text", "")

        if not isinstance(news_text, str):
            return jsonify({"error": "News text must be a string."}), 400

        news_text = news_text.strip()

        if not news_text:
            return jsonify({"error": "Please enter news text."}), 400

        if len(news_text) < 30:
            return jsonify({"error": "Please enter at least 30 characters."}), 400

        if len(news_text) > 50000:
            return jsonify({"error": "News text must not exceed 50,000 characters."}), 400

        # Generate prediction
        prediction = int(model.predict([news_text])[0])

        # Calculate decision margin
        decision = float(model.decision_function([news_text])[0])
        margin = abs(decision)

        # Calculate model strength
        strength = 1 / (1 + np.exp(-min(margin, 50)))
        score = round(float(strength) * 100, 2)

        # Determine result
        if margin < 0.5:
            result = "Uncertain"
        else:
            result = "Real News" if prediction == 1 else "Fake News"

        # Save analysis
        analysis_id = save_analysis(
            news_text,
            result,
            prediction,
            score
        )

        return jsonify({
            "success": True,
            "id": analysis_id,
            "prediction": result,
            "label": prediction,
            "score": score,
            "score_description": "Uncalibrated model strength, not a verified probability",
            "message": "Analysis completed successfully"
        })

    except Exception as error:
        app.logger.exception("Prediction error")
        return jsonify({
            "success": False,
            "error": "Unable to analyze this news article."
        }), 500


@app.route("/api/history", methods=["GET"])
def history():
    try:
        records = get_all_analyses()

        return jsonify({
            "success": True,
            "total": len(records),
            "history": records
        })

    except Exception:
        app.logger.exception("History error")
        return jsonify({
            "success": False,
            "error": "Unable to fetch analysis history."
        }), 500

    
@app.route("/api/history/<int:analysis_id>", methods=["DELETE"])
def delete_history_record(analysis_id):
    try:
        deleted = delete_analysis(analysis_id)

        if not deleted:
            return jsonify({
                "success": False,
                "error": "Analysis record not found."
            }), 404

        return jsonify({
            "success": True,
            "message": "Analysis deleted successfully."
        })

    except Exception:
        app.logger.exception("Delete history error")
        return jsonify({
            "success": False,
            "error": "Unable to delete analysis."
        }), 500



@app.route("/api/stats", methods=["GET"])
def statistics():
    try:
        stats = get_statistics()

        return jsonify({
            "success": True,
            "statistics": stats
        })

    except Exception:
        app.logger.exception("Statistics error")
        return jsonify({
            "success": False,
            "error": "Unable to fetch statistics."
        }), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
    
