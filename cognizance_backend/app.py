from flask import Flask, request, jsonify
from flask_cors import CORS
import json

from database import get_db
from models import init_db

app = Flask(__name__)
CORS(app)

init_db()


@app.route("/register", methods=["POST"])
def register():

    data = request.json

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        (data["name"], data["email"], data["password"])
    )

    conn.commit()
    conn.close()

    return jsonify({"success": True})


@app.route("/login", methods=["POST"])
def login():

    data = request.json

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT id,name FROM users WHERE email=? AND password=?",
        (data["email"], data["password"])
    )

    user = cur.fetchone()

    conn.close()

    if user:
        return jsonify({
            "success": True,
            "user": {
                "id": user["id"],
                "name": user["name"]
            }
        })

    return jsonify({"success": False})


@app.route("/skills/<int:user_id>", methods=["GET"])
def get_skills(user_id):

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "SELECT * FROM skills WHERE user_id=?",
        (user_id,)
    )

    rows = cur.fetchall()

    skills = []

    for r in rows:

        sessions = json.loads(r["sessions"]) if r["sessions"] else []

        skills.append({
            "id": r["id"],
            "name": r["name"],
            "retentionScore": r["retentionScore"],
            "sessions": sessions
        })

    conn.close()

    return jsonify(skills)


@app.route("/skills", methods=["POST"])
def add_skill():

    data = request.json

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "INSERT INTO skills(user_id,name,retentionScore,sessions) VALUES(?,?,?,?)",
        (data["user_id"], data["name"], 50, "[]")
    )

    conn.commit()
    conn.close()

    return jsonify({"success": True})


@app.route("/updateSkill", methods=["POST"])
def update_skill():

    data = request.json

    conn = get_db()
    cur = conn.cursor()

    cur.execute(
        "UPDATE skills SET retentionScore=?, sessions=? WHERE id=?",
        (data["retentionScore"], json.dumps(data["sessions"]), data["skill_id"])
    )

    conn.commit()
    conn.close()

    return jsonify({"success": True})


if __name__ == "__main__":
    app.run(debug=True)