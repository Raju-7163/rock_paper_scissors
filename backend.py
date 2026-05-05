from pathlib import Path
import random

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles


app = FastAPI()
BASE_DIR = Path(__file__).resolve().parent
STATIC_DIR = BASE_DIR / "static"

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/")
def index():
    return FileResponse(STATIC_DIR / "index.html")


def is_win(player, opponent):
    return (
        (player == "r" and opponent == "s")
        or (player == "p" and opponent == "r")
        or (player == "s" and opponent == "p")
    )


@app.get("/play")
def play(user: str):
    if user not in {"r", "p", "s"}:
        raise HTTPException(status_code=400, detail="Choose rock, paper, or scissors.")

    computer = random.choice(["r", "p", "s"])

    if user == computer:
        result = "It's a tie!"
    elif is_win(user, computer):
        result = "You win!"
    else:
        result = "You lose!"

    return {
        "user": user,
        "computer": computer,
        "result": result,
    }
