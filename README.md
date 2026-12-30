# VERISCOPE AI — Fake News Detection System
🌐 **Live Website:**(https://veriscope-bbzx76ccp-gargayannandita356-gmailcoms-projects.vercel.app/)

https://veriscope-bbzx76ccp-gargayannandita356-gmailcoms-projects.vercel.app/

VERISCOPE AI is a local full-stack educational news-text classification application. The primary web application uses a React + Vite frontend, a Flask REST API, a TF-IDF text vectorizer with a Passive Aggressive classifier, and SQLite for storing analysis history.

> **Responsible-use notice:** VERISCOPE AI produces a machine-learning prediction from writing patterns in its training data. It does not search the web, verify sources, corroborate claims, or establish factual truth. Its displayed score is an uncalibrated model-strength indicator, not a probability that an article is true or false. Always verify important claims with independent reliable sources.

## Main application architecture

- `frontend/` — React user interface, dashboard, analysis history, admin-style statistics view.
- `backend/app.py` — Flask endpoints for health, prediction, history, deletion, and statistics.
- `backend/database.py` — SQLite schema and persistence functions.
- `backend/models/fake_news_model.pkl` — trained TF-IDF + Passive Aggressive pipeline used by the Flask API.
- `backend/train_model.py` — training script for the Flask application's model.
- `backend/dataset/` — True and Fake CSV training datasets.
- `docs/` — model/data/security notes and submission review.

The repository also contains a separate experimental pipeline under `src/`, `tests/`, `outputs/`, and `data/`. That experimental pipeline uses a different model artifact and evaluation workflow; it is **not** the model loaded by `backend/app.py`. Its metrics must not be presented as measured performance of the VERISCOPE AI web application's bundled model. See `README_RESEARCH_PIPELINE.md` and `docs/model_card.md`.

## Requirements

- Python 3.10+ (use a Python version supported by the pinned scikit-learn release)
- Node.js and npm
- Windows, macOS, or Linux
- Recommended: install the same scikit-learn version used to serialize the bundled model (`1.9.1`). If loading gives a scikit-learn version warning or incompatibility, install the matching version or retrain the model locally.

## Run the backend

Open a terminal:

```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# macOS/Linux:
# source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

The Flask API runs at `http://127.0.0.1:5000`.

Useful endpoints:

- `GET /` — API welcome/status
- `GET /api/health` — health and model-loaded status
- `POST /api/predict` — classify submitted text
- `GET /api/history` — retrieve saved analysis records
- `DELETE /api/history/<id>` — delete one saved record
- `GET /api/stats` — aggregate counts

Prediction request example:

```json
{ "text": "Paste at least 30 characters of news text here..." }
```

The API validates that input is a string, is at least 30 characters, and does not exceed 50,000 characters.

## Run the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

Optional API URL override: create `frontend/.env.local` with:

```env
VITE_API_URL=http://127.0.0.1:5000
```

## Database

The Flask app initializes `backend/fake_news.db` automatically on first run. The database file is intentionally excluded from this source archive because it is a local runtime file. Existing analysis records from the developer's computer are therefore not included in this ZIP. To preserve a populated database for a demonstration, stop Flask and copy `backend/fake_news.db` separately into the same folder on the target machine.

## Model details

The deployed Flask model is a scikit-learn `Pipeline` with:
- `TfidfVectorizer` using English stop words, up to 50,000 features, unigram/bigram features, and sublinear term frequency.
- `PassiveAggressiveClassifier` with `max_iter=1000` and `random_state=42`.
- Label mapping in the backend training code: `0 = Fake News`, `1 = Real News`.

The API maps the classifier decision magnitude through a sigmoid-like transformation for a visual strength score. This score is not calibrated and must not be interpreted as a statistical probability.

## Current limitations

- The application does not perform live fact-checking or external-source verification.
- The training script reports a random stratified holdout result, but the deployed backend model has no saved, independently reproduced evaluation report in this archive.
- The dataset has source/topic differences between the two classes; this can lead to source/style learning rather than general misinformation understanding.
- The “Admin Dashboard” is an analytics view and is not protected by administrator authentication.
- CORS is permissive for local development; production deployment needs restricted origins, authentication, HTTPS, and secure configuration.
- The bundled SQLite database is not included; it is created automatically when the backend starts.

## Suggested academic demonstration

1. Start the Flask backend.
2. Start the React frontend.
3. Open Dashboard and submit a text sample of at least 30 characters.
4. Explain the returned class and the limitation of the uncalibrated score.
5. Open Analysis History and demonstrate persistent records and deletion.
6. Open Admin Dashboard and demonstrate total, real, fake, and distribution statistics.
7. Explain the system architecture, TF-IDF features, classifier, database table, API endpoints, and limitations.

## License

See `LICENSE` for the repository's license information.
