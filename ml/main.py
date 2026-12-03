from fastapi import FastAPI
from pydantic import BaseModel
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

# Petit jeu d'entraînement : (titre, priorité). Ajoutes-en d'autres pour améliorer le modèle.
DATA = [
    ("urgent rendre le dossier", "haute"), ("examen demain", "haute"),
    ("payer le loyer", "haute"), ("deadline projet ce soir", "haute"),
    ("réviser docker", "normale"), ("faire les courses", "normale"),
    ("appeler le banquier", "normale"), ("mettre à jour le cv", "normale"),
    ("regarder un film", "basse"), ("ranger le bureau", "basse"),
    ("trier les photos", "basse"), ("lire un article", "basse"),
    ("faire la vaiselle", "haute"), ("faire a manger", "haute"),
    ("Aller a la salle de sport", "haute"), ("Courir", "haute"),


]

# TF-IDF transforme le texte en nombres, LogisticRegression apprend à classer
model = make_pipeline(TfidfVectorizer(), LogisticRegression())
model.fit([t for t, _ in DATA], [p for _, p in DATA])  # entraînement au démarrage

app = FastAPI()

class Task(BaseModel):  # décrit le JSON attendu : {"title": "..."}
    title: str

@app.post("/predict")
def predict(task: Task):
    return {"priority": model.predict([task.title.lower()])[0]}