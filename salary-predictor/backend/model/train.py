import pandas as pd
import joblib
import numpy as np
from sklearn.linear_model import LinearRegression

# Dummy training data
data = {
    'experience': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    'education': [12, 14, 14, 16, 16, 16, 18, 18, 20, 20],
    'city': [0, 0, 0, 1, 1, 1, 1, 1, 1, 1],
    'training_hours': [50, 60, 70, 80, 90, 100, 110, 120, 130, 140],
    'salary': [30000, 35000, 40000, 50000, 55000, 60000, 70000, 75000, 80000, 90000]
}
df = pd.DataFrame(data)

X = df[['experience', 'education', 'city', 'training_hours']]
y = df['salary']

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, 'model.pkl')
print("Model trained and saved as model.pkl")

