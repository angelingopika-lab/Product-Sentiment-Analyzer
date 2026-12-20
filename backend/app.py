
from flask import Flask, request, jsonify
from flask_cors import CORS
from sentiment import analyze_sentiment

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Product Sentiment Analyzer is Running!"

@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()
    review = data.get("review", "")

    if not review.strip():
        return jsonify({"error": "Please enter a review"}), 400

    result = analyze_sentiment(review)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
