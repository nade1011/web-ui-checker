import os
import threading

from fastapi import FastAPI
from pydantic import BaseModel
from backend.ui_checker import check_ui

class CheckRequest(BaseModel):
    url: str


app = FastAPI()

check_lock = threading.Lock()

@app.post("/check")
def check(request: CheckRequest):
    demo_url = os.getenv("DEMO_TARGET_URL")

    if demo_url:
        target_url = demo_url
    else:
        target_url = request.url
        
    with check_lock:
        result = check_ui(target_url)

    return result