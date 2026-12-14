from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ConfigDict, model_validator
from pathlib import Path
from xgboost import DMatrix
import pandas as pd
import joblib

app = FastAPI(title="LeadMind AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"]
)

BASE_DIR = Path(__file__).resolve().parent

model = joblib.load(
    BASE_DIR / "models/leadmind_final_model.joblib"
)

threshold = joblib.load(
    BASE_DIR / "models/leadmind_threshold.joblib"
)

preprocessor = model.named_steps["preprocessing"]
encoder = preprocessor.named_transformers_["cat"]

allowed_categories = dict(zip(
    encoder.feature_names_in_,
    encoder.categories_
))


class Customer(BaseModel):
    model_config = ConfigDict(allow_inf_nan=False)

    age: int = Field(ge=18, le=100)
    job: str
    marital: str
    education: str
    default: str
    housing: str
    loan: str
    contact: str
    month: str
    day_of_week: str
    campaign: int = Field(ge=1)
    pdays: int = Field(ge=-1, le=998)
    previous: int = Field(ge=0)
    poutcome: str
    emp_var_rate: float = Field(alias="emp.var.rate")
    cons_price_idx: float = Field(alias="cons.price.idx")
    cons_conf_idx: float = Field(alias="cons.conf.idx")
    euribor3m: float
    nr_employed: float = Field(alias="nr.employed")
    previously_contacted: int = Field(ge=0, le=1)

    @model_validator(mode="after")
    def validate_customer(self):

        for name, categories in allowed_categories.items():
            if getattr(self, name) not in categories:
                raise ValueError(f"Invalid category for {name}")

        if self.previous == 0 and self.poutcome != "nonexistent":
            raise ValueError(
                "Previous campaign outcome requires previous contacts"
            )

        if self.previously_contacted != int(self.pdays >= 0):
            raise ValueError(
                "Pdays and previously contacted values do not match"
            )

        if self.previous == 0 and self.previously_contacted == 1:
            raise ValueError(
                "Previous contacts cannot be zero in this case"
            )

        return self


@app.get("/")
def home():
    return {"message": "Welcome to LeadMind AI"}


def explain_customer(data):

    processed = preprocessor.transform(data)
    booster = model.named_steps["model"].get_booster()

    impacts = booster.predict(
        DMatrix(processed), pred_contribs=True
    )[0][:-1]

    result = pd.DataFrame({
        "feature": preprocessor.get_feature_names_out(),
        "impact": impacts
    })

    return result.sort_values(
        "impact", key=abs, ascending=False
    ).head(5).to_dict("records")


@app.post("/predict")
def predict(customer: Customer):

    data = pd.DataFrame([
        customer.model_dump(by_alias=True)
    ])

    probability = model.predict_proba(data)[0][1]

    priority = "High" if probability >= threshold else "Low"

    return {
        "conversion_score": round(float(probability) * 100, 2),
        "priority": priority,
        "explanation": explain_customer(data)
    }