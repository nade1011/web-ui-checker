from fastapi import FastAPI
from pydantic import BaseModel
from backend.ui_checker import check_ui

class CheckRequest(BaseModel):
    url: str


app = FastAPI()

@app.post("/check")
def check(request: CheckRequest):
    result = check_ui(request.url)

    return result