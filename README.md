# 🧠 EmoInsight – Naive Bayes Sentiment Analysis

EmoInsight is a web-based emotion classification application that uses the **Naive Bayes algorithm** to analyze text comments and identify their emotional categories.

The application classifies comments into three emotion categories: **😊 Joy, 😨 Fear, and 😡 Anger** using Natural Language Processing (NLP) and Machine Learning techniques.

## ✨ Features

- 🎯 **Emotion Classification** – Classifies text comments into Joy, Fear, or Anger.
- 📝 **Text Preprocessing** – Processes text using tokenization, stopword removal, punctuation removal, and lemmatization.
- 🤖 **Machine Learning** – Uses the Multinomial Naive Bayes algorithm for emotion prediction.
- 📊 **TF-IDF Vectorization** – Converts text data into numerical features for model training and prediction.
- 🌐 **Web Interface** – Provides an interactive interface for users to explore and test emotion classification.
- 🔗 **REST API** – Connects the frontend with the Python backend through a prediction endpoint.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| 🐍 Python | Backend development and machine learning |
| 🌶️ Flask | Backend framework and REST API |
| 🤖 Scikit-learn | Machine learning and TF-IDF vectorization |
| 🐼 Pandas | Dataset processing |
| 🔤 spaCy | Natural Language Processing |
| 🧱 HTML5 | Web structure |
| 🎨 CSS3 | Web styling |
| ⚡ JavaScript | Frontend interactions |

## ⚙️ Machine Learning Workflow

The application follows these steps to classify emotions:

1. 📂 **Data Loading** – Loads the emotion dataset from `Data_Emosi.csv`.
2. 🧹 **Text Preprocessing** – Removes stopwords and punctuation, then converts words into their base forms using lemmatization.
3. ✂️ **Data Splitting** – Splits the dataset into 80% training data and 20% testing data.
4. 🔢 **Feature Extraction** – Converts processed text into numerical features using TF-IDF Vectorization.
5. 🧠 **Model Training** – Trains a Multinomial Naive Bayes classifier.
6. 🎯 **Emotion Prediction** – Predicts the emotional category of user-submitted comments.

## 😊 Emotion Categories

| Emotion | Description |
|---|---|
| 😊 Joy | Represents happiness, pleasure, and positive feelings. |
| 😨 Fear | Represents anxiety, worry, and feelings of insecurity. |
| 😡 Anger | Represents frustration, irritation, and negative feelings. |

## 📁 Project Structure

```text
naive-bayes-sentiment-analysis/
│
├── 📂 img/                  # Application images and assets
│
├── 📄 Data_Emosi.csv        # Emotion classification dataset
│
├── 🐍 app.py                # Flask backend and ML model
│
├── 🌐 index.html            # Homepage
├── 🌐 aboutus.html          # About page
├── 🌐 testkomentar.html     # Emotion testing page
│
├── 🎨 main.css              # Application styles
├── ⚡ script.js             # Frontend JavaScript
│
└── 📖 README.md             # Project documentation
```

## 🚀 Installation and Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/DimasAryansyah/naive-bayes-sentiment-analysis.git
```

### 2️⃣ Navigate to the Project Directory

```bash
cd naive-bayes-sentiment-analysis
```

### 3️⃣ Install Dependencies

```bash
pip install flask flask-cors pandas spacy scikit-learn
```

### 4️⃣ Download the spaCy Language Model

```bash
python -m spacy download en_core_web_sm
```

### 5️⃣ Run the Backend Application

```bash
python app.py
```

The Flask backend will run at:

```text
http://127.0.0.1:5000
```

### 6️⃣ Open the Frontend

Open `index.html` in your web browser to access the EmoInsight application.

## 🔌 API Endpoint

The application provides a REST API endpoint for emotion prediction.

**POST** `/predict`

**Request Body:**

```json
{
    "comment": "I am very happy today!"
}
```

**Response:**

```json
{
    "emotion": "joy"
}
```

**Supported Prediction Results:**

- 😊 `joy`
- 😨 `fear`
- 😡 `anger`

## 🎯 Project Purpose

This project was developed to explore the implementation of Machine Learning and Natural Language Processing (NLP) in classifying emotions from textual data.

It demonstrates how text preprocessing, TF-IDF feature extraction, and the Naive Bayes algorithm can be integrated into a web-based application.

---

## 👨‍💻 Author

**Dimas Aryansyah**

- 🌐 GitHub: [@DimasAryansyah](https://github.com/DimasAryansyah)
- 💻 Repository: [Naive Bayes Sentiment Analysis](https://github.com/DimasAryansyah/naive-bayes-sentiment-analysis)

---

⭐ If you find this project interesting, feel free to explore the repository!