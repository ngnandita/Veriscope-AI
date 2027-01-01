# 🔍 Veriscope AI – AI-Powered Fake News Detection System

\<p align="center">
&#x20; \<strong>Detect Misinformation. Verify Information. Build Digital Trust.\</strong>
\</p>

\<p align="center">
&#x20; An intelligent web-based platform that uses Machine Learning and Natural Language Processing (NLP) to analyze news content and identify potentially fake or real news.
\</p>

\<p align="center">
&#x20; \<a href="[https://veriscope-bbzx76ccp-gargayannandita356-gmailcoms-projects.vercel.app/](https://veriscope-bbzx76ccp-gargayannandita356-gmailcoms-projects.vercel.app/)">🌐 Live Demo\</a> •
&#x20; \<a href="[https://github.com/ngnandita/Veriscope-AI](https://github.com/ngnandita/Veriscope-AI)">💻 GitHub Repository\</a>
\</p>

---

## 📌 About the Project

**Veriscope AI** is a machine learning-powered fake news detection platform designed to help users identify potentially misleading information in digital news content.

With the rapid spread of misinformation across social media and online platforms, verifying information has become increasingly important.

Veriscope AI analyzes user-submitted news text using a trained Machine Learning model and Natural Language Processing techniques to classify the content as **Real News, Fake News, or Uncertain**.

The platform provides an interactive interface where users can analyze news, view prediction results, and explore analysis history and statistics.

## ✨ Key Features

- 🤖 **AI-Powered Detection:** Uses a trained Machine Learning classification model.
- 🧠 **NLP-Based Analysis:** Processes textual content for news classification.
- ⚡ **Real-Time Prediction:** Analyzes submitted news through a Flask API.
- 📊 **Confidence Score:** Displays a model-derived prediction score.
- 📜 **Analysis History:** Keeps track of previous news analyses.
- 📈 **Analytics Dashboard:** Displays analysis statistics.
- 🎨 **Modern UI:** Clean, responsive and interactive user interface.
- ☁️ **Cloud Deployment:** Frontend and backend deployed separately.

## 🛠️ Tech Stack

| Category         | Technologies                              |
| ---------------- | ----------------------------------------- |
| Frontend         | React.js, Vite, JavaScript, CSS           |
| Backend          | Python, Flask                             |
| Machine Learning | Scikit-learn, PassiveAggressiveClassifier |
| NLP              | TF-IDF Vectorization                      |
| Data Processing  | Pandas, NumPy                             |
| Database         | SQLite                                    |
| Deployment       | Vercel, Render                            |
| Version Control  | Git, GitHub                               |

## ⚙️ How It Works

1. **Input:** User enters a news article or text.
2. **Preprocessing:** The text is processed and transformed into numerical features using TF-IDF.
3. **Prediction:** The trained Machine Learning model analyzes the extracted features.
4. **Classification:** The system generates a Real News, Fake News, or Uncertain prediction.
5. **Result:** The frontend displays the prediction and model-derived score.

## 🏗️ System Architecture

```text
          USER
            |
            v
     React Frontend
            |
            v
       Flask API
            |
            v
    Text Processing
            |
            v
     TF-IDF Vectorizer
            |
            v
   Trained ML Model
            |
            v
   Prediction Result
            |
            v
    Results Dashboard
```

## 🚀 Live Demo

**Try Veriscope AI here:**

🌐 [https://veriscope-bbzx76ccp-gargayannandita356-gmailcoms-projects.vercel.app/](https://veriscope-bbzx76ccp-gargayannandita356-gmailcoms-projects.vercel.app/)

**Backend API:**

[https://veriscope-ai-5e0e.onrender.com/api/health](https://veriscope-ai-5e0e.onrender.com/api/health)

## 📂 Project Structure

```text
Veriscope-AI/
│
├── backend/
│   ├── app.py
│   ├── database.py
│   ├── requirements.txt
│   ├── models/
│   │   └── fake_news_model.pkl
│   └── dataset/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── requirements.txt
```

## 🎯 Project Objectives

- Help users identify potentially misleading news content.
- Demonstrate practical applications of Machine Learning and NLP.
- Build an interactive AI-powered web application.
- Promote awareness about digital misinformation.
- Provide an accessible platform for preliminary news-content analysis.

## 🔮 Future Enhancements

- Multilingual fake news detection.
- Integration with trusted news verification sources.
- Browser extension for instant news analysis.
- Explainable AI for prediction transparency.
- Advanced NLP models and improved classification.
- Social media misinformation monitoring.

## 👥 Team Members

This project was collaboratively developed by:

- **Nandita Gargayan** – Project Development, Machine Learning & Deployment.
- **Kishan Pandey – Frontend Development, Testing & Project Design**

## ⚠️ Disclaimer

Veriscope AI is an experimental machine learning-based news classification tool. Its predictions are not definitive proof of whether a news article is true or false. Users should independently verify information through reliable sources.

## ⭐ Support

If you find this project interesting, consider giving this repository a ⭐ on GitHub!

---

\<p align="center">
&#x20; \<strong>Built with ❤️ using Machine Learning, NLP and Web Technologies.\</strong>
\</p>
