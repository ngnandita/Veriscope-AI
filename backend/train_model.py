
import os
import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import PassiveAggressiveClassifier
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix


# Project paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, "dataset")
MODEL_DIR = os.path.join(BASE_DIR, "models")

TRUE_FILE = os.path.join(DATASET_DIR, "True.csv")
FAKE_FILE = os.path.join(DATASET_DIR, "Fake.csv")


def load_dataset():
    print("\nLoading news datasets...")

    if not os.path.exists(TRUE_FILE):
        raise FileNotFoundError(f"Missing dataset: {TRUE_FILE}")

    if not os.path.exists(FAKE_FILE):
        raise FileNotFoundError(f"Missing dataset: {FAKE_FILE}")

    true_news = pd.read_csv(TRUE_FILE, encoding="latin1")
    fake_news = pd.read_csv(FAKE_FILE, encoding="latin1")

    true_news["label"] = 1
    fake_news["label"] = 0

    data = pd.concat([true_news, fake_news], ignore_index=True)

    # Combine headline and article text
    data["title"] = data["title"].fillna("")
    data["text"] = data["text"].fillna("")
    data["content"] = data["title"] + " " + data["text"]

    data = data.dropna(subset=["content"])
    data = data[data["content"].str.strip() != ""]
    data = data.drop_duplicates(subset=["content"])

    print(f"Total news articles: {len(data)}")
    print(f"Real news: {(data['label'] == 1).sum()}")
    print(f"Fake news: {(data['label'] == 0).sum()}")

    return data


def train_model():
    data = load_dataset()

    X = data["content"]
    y = data["label"]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=0.20,
        random_state=42,
        stratify=y
    )

    print("\nTraining machine learning model...")

    model = Pipeline([
        (
            "tfidf",
            TfidfVectorizer(
                stop_words="english",
                max_features=50000,
                ngram_range=(1, 2),
                sublinear_tf=True
            )
        ),
        (
            "classifier",
            PassiveAggressiveClassifier(
                max_iter=1000,
                random_state=42
            )
        )
    ])

    model.fit(X_train, y_train)

    predictions = model.predict(X_test)

    accuracy = accuracy_score(y_test, predictions)

    print("\n========== MODEL RESULTS ==========")
    print(f"Accuracy: {accuracy * 100:.2f}%")

    print("\nClassification Report:")
    print(
        classification_report(
            y_test,
            predictions,
            target_names=["Fake News", "Real News"]
        )
    )

    print("\nConfusion Matrix:")
    print(confusion_matrix(y_test, predictions))

    # Save trained model
    os.makedirs(MODEL_DIR, exist_ok=True)

    model_path = os.path.join(MODEL_DIR, "fake_news_model.pkl")
    joblib.dump(model, model_path)

    print("\nModel successfully saved!")
    print(f"Model location: {model_path}")


if __name__ == "__main__":
    try:
        train_model()
    except Exception as error:
        print(f"\nERROR: {error}")
