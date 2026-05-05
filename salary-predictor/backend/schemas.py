from pydantic import BaseModel
from typing import Optional

class SalaryPrediction(BaseModel):
    experience: float
    education: float
    city: float  # 0 for small, 1 for big
    training_hours: int

class PredictionResponse(BaseModel):
    predicted_salary: float

