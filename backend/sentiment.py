
from textblob import TextBlob

def analyze_sentiment(review):

    analysis = TextBlob(review)

    polarity = analysis.sentiment.polarity

    if polarity > 0:
        sentiment = "Positive"

    elif polarity < 0:
        sentiment = "Negative"

    else:
        sentiment = "Neutral"

    return {
        "review": review,
        "polarity": round(polarity, 2),
        "sentiment": sentiment
    }
