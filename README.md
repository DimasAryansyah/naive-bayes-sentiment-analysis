EmoInsight – Emotion Classification Using Naive Bayes

EmoInsight is a web-based emotion classification application that analyzes text comments and predicts the emotions expressed in them using Machine Learning.

The application uses TF-IDF (Term Frequency-Inverse Document Frequency) for text feature extraction and Multinomial Naive Bayes as the classification algorithm.

EmoInsight provides a simple and interactive web interface that allows users to submit comments and receive automatic emotion predictions.

Features
Emotion Classification – Classifies text comments into three emotion categories: Joy, Fear, and Anger.
Text Preprocessing – Processes text using spaCy, including lemmatization, stopword removal, and punctuation removal.
TF-IDF Feature Extraction – Converts text data into numerical features for machine learning.
Naive Bayes Classification – Uses Multinomial Naive Bayes to predict emotions.
Interactive Web Interface – Provides a user-friendly interface built with HTML, Tailwind CSS, and Vite.
REST API Integration – Connects the frontend and backend using Flask API.
Technologies Used
Frontend
HTML5
Tailwind CSS 4
JavaScript
Vite
Backend
Python
Flask
Flask-CORS
Pandas
spaCy
Machine Learning
Scikit-learn
TF-IDF Vectorizer
Multinomial Naive Bayes
Emotion Categories

The application currently supports three emotion categories:

Emotion	Description
Joy	Represents happiness, pleasure, and positive feelings.
Fear	Represents anxiety, worry, and feelings of fear.
Anger	Represents frustration, irritation, and anger.
Project Structure
text
SPK/
│
├── app.py
├── Data_Emosi.csv
│
├── index.html
├── aboutus.html
├── testkomentar.html
│
├── src/
│   ├── main.js
│   └── style.css
│
├── img/
│
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md

Installation and Setup

Make sure the following tools are installed:

Python 3.9 or later
Node.js and npm
Git
1. Clone the Repository
bash
git clone https://github.com/DimasAryansyah/naive-bayes-sentiment-analysis.git


Navigate to the project directory:

bash
cd naive-bayes-sentiment-analysis

2. Backend Setup (Python & Flask)

Create a Python virtual environment:

bash
python -m venv venv


Activate the virtual environment.

Windows PowerShell:

bash
venv\Scripts\Activate.ps1


Windows Git Bash:

bash
source venv/Scripts/activate


Install the required Python libraries:

bash
pip install flask flask-cors pandas spacy scikit-learn


Download the spaCy English language model:

bash
python -m spacy download en_core_web_sm


Run the Flask backend:

bash
python app.py


The backend will run at:

text
http://127.0.0.1:5001

3. Frontend Setup (Vite & Tailwind CSS)

Open another terminal in the project directory.

Install the frontend dependencies:

bash
npm install


Start the Vite development server:

bash
npm run dev


The frontend will be available at:

text
http://localhost:5173

4. Build for Production

To generate the production build, run:

bash
npm run build


The production files will be generated in the dist/ directory.

To preview the production build:

bash
npm run preview

Machine Learning Workflow

EmoInsight uses the following workflow to classify emotions from text comments:

Dataset Loading – Loads the emotion dataset from Data_Emosi.csv.
Text Preprocessing – Uses spaCy to perform lemmatization, stopword removal, and punctuation removal.
Label Encoding – Converts emotion labels into numerical values.
Data Splitting – Splits the dataset into 80% training data and 20% testing data.
Feature Extraction – Uses TF-IDF Vectorizer to transform text into numerical features.
Model Training – Trains a Multinomial Naive Bayes classifier.
Emotion Prediction – Predicts the emotion category of a new comment.
Classification Algorithm

The application uses Multinomial Naive Bayes, a probabilistic machine learning algorithm commonly used for text classification.

TF-IDF is applied to represent the importance of words in the dataset before the classification process.

API Documentation

The backend provides a REST API endpoint for emotion prediction.

Predict Emotion

Endpoint:

http
POST /predict


Request Body:

json
{
  "comment": "I am very happy today"
}


Response:

json
{
  "emotion": "joy"
}


The API returns one of the following emotion labels:

joy
fear
anger

The frontend communicates with the Flask backend through the Vite development proxy.

Dataset

The application uses Data_Emosi.csv as its emotion classification dataset.

The dataset contains two main columns:

Column	Description
Comment	Text comments used as classification input.
Emotion	Emotion labels associated with each comment.

The dataset is used to train and test the machine learning model.

Note: The current preprocessing implementation uses the spaCy English language model (en_core_web_sm), so the application is designed for English text comments.

Development

The frontend and backend run independently during development:

Component	Development URL
Frontend (Vite)	http://localhost:5173
Backend (Flask)	http://127.0.0.1:5001

Make sure both servers are running when testing the complete application.

License

This project is developed for educational and academic purposes.

EmoInsight – Understand Emotions Through Text.