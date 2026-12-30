# Submission review — VERISCOPE AI

## Primary implementation inspected
The active application is the React/Vite frontend in `frontend/` connected to the Flask API in `backend/app.py`. The backend loads `backend/models/fake_news_model.pkl`, a scikit-learn pipeline with TF-IDF and PassiveAggressiveClassifier. The label mapping in `backend/train_model.py` is `0 = Fake News`, `1 = Real News`.

## Implemented functionality found in source
- React dashboard and news-text input.
- POST `/api/predict` with input validation (30–50,000 characters).
- Model inference and SQLite persistence.
- GET `/api/history`, DELETE `/api/history/<id>`, GET `/api/stats`.
- Dashboard totals and prediction distribution.
- History deletion and refresh behavior.
- Admin-style analytics page (not role-protected).

## Corrections made in this submission copy
- Updated the history subtitle so it accurately describes database-backed records rather than browser-session-only data.
- Removed the duplicated nested `history-actions` wrapper in the history JSX.
- Added `backend/requirements.txt` for the Flask application.
- Added a root `.gitignore`.
- Replaced the misleading root README with setup instructions for the React + Flask web app and retained the old README as `README_RESEARCH_PIPELINE.md`.
- Excluded `.git`, Python virtual environment, `node_modules`, and generated holdout prediction CSV from the cleaned source archive.

## Important technical findings / limitations
1. The repository contains two different ML workflows. The deployed Flask app uses TF-IDF + Passive Aggressive. The separate `src/` and `outputs/` research pipeline uses TF-IDF + Logistic Regression and has its own metrics. Those metrics do not measure the deployed Flask model.
2. The separate research pipeline's own leakage report documents strong source/style leakage. Its 100% holdout score must not be used as a claim of real-world fake-news detection accuracy.
3. The backend model artifact emits a scikit-learn version warning when loaded under scikit-learn 1.8.0; the artifact metadata indicates it was serialized with scikit-learn 1.9.1. For reliable reproducibility, use the matching version or retrain and re-save the model in the target environment.
4. `backend/fake_news.db` was not present in the uploaded ZIP. The app creates it automatically on startup, but previous local history records are not in this archive.
5. The “Admin Dashboard” is a statistics page, not a secured admin console.
6. The API's strength score is derived from the absolute decision-function value and is explicitly uncalibrated. It is not a probability.
7. The backend dataset files contain 21,417 rows in `True.csv` and 23,481 rows in `Fake.csv`. Subject categories differ between classes; evaluation should include source-aware checks and external validation.
8. The React/Vite build could not be independently completed in this Linux inspection environment because the archived Windows `node_modules` lacks the Linux Rolldown native optional binding. This is an environment/package-install issue; rerun `npm install` on the target machine before `npm run build`.

## Before final submission
- Fill student enrollment number, guide name, department/college, and academic session on the report title/certificate pages.
- Start backend and frontend on the submission computer and re-run the demo.
- If the supervisor requires existing analysis records, stop Flask and copy the local `backend/fake_news.db` into the submission folder separately.
- Do not claim 100% accuracy for the deployed model. Present the system as an educational text-classification prototype.
