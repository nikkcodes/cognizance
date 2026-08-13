# COGNIZANCE

## AI-Driven Skill Retention and Decay Detection Platform

Cognizance is an intelligent learning platform designed to monitor **skill retention, detect knowledge decay, and recommend personalized revision**.

The platform helps learners identify which skills are strong, which require attention, and what they should revise or practice next.

---

## 1. THE PROBLEM

Learning something once does not guarantee that it will be remembered.

Previously learned concepts can gradually fade due to:

* Lack of revision
* Infrequent practice
* Poor reinforcement
* Uneven learning patterns
* Focusing on new topics while forgetting older ones

Most learning platforms focus on **learning new content**.

Cognizance focuses on:

> **What have you learned, and how much of it are you still retaining?**

---

## 2. THE SOLUTION

Cognizance monitors learner skills and uses performance information to identify potential knowledge decay.

The platform provides:

* Skill health monitoring
* Retention tracking
* Decay-risk detection
* Flashcard-based revision
* Skill-based quizzes
* Performance analytics
* Personalized recommendations
* Alerts for skills requiring attention

---

## 3. HOW IT WORKS

```text
                    +------------------+
                    |      LEARNER     |
                    +--------+---------+
                             |
                             v
                    +------------------+
                    |   ADD / SELECT   |
                    |      SKILLS      |
                    +--------+---------+
                             |
                             v
                    +------------------+
                    | STUDY & PRACTICE |
                    | Flashcards + Quiz|
                    +--------+---------+
                             |
                             v
                    +------------------+
                    | PERFORMANCE DATA |
                    +--------+---------+
                             |
                             v
                    +------------------+
                    | RETENTION / RISK |
                    |     ANALYSIS     |
                    +--------+---------+
                             |
                             v
                    +------------------+
                    | RECOMMENDATIONS  |
                    |   & ALERTS       |
                    +------------------+
```

---

## 4. KEY FEATURES

### Skill Dashboard

* Total skills
* Average retention
* High-risk skills
* Learning streak
* Skill health
* Retention trends
* Decay-risk monitoring
* Quick practice actions

### Skill Management

Learners can add and manage the skills they want to track.

### Learning and Flashcards

Users can:

1. Select a skill
2. Review learning material
3. Flip flashcards
4. Rate their confidence
5. Continue the revision session

Confidence ratings include **Hard, OK, and Easy**.

### Practice Quizzes

* Skill selection
* Variable question counts
* Timed practice
* Question progress
* Answer feedback
* Performance tracking

Quiz results update learner retention information.

### Retention Analytics

The platform visualizes retention trends over time, including **7-day and 30-day retention trends**.

### Decay Risk Detection

Cognizance identifies skills that require additional attention and helps learners prioritize revision.

### Personalized Recommendations

Recommendations are based on skill performance and retention.

### Alerts

Alerts highlight skills that require attention.

---

## 5. SYSTEM ARCHITECTURE

```text
                         COGNIZANCE
                              |
             +----------------+----------------+
             |                                 |
             v                                 v
    +-------------------+             +-------------------+
    |     FRONTEND      |             |      BACKEND      |
    |                   |             |                   |
    | Dashboard         |             | app.py            |
    | Skills            |             | database.py       |
    | Learning          |             | models.py         |
    | Flashcards        |             | database.sql      |
    | Quizzes           |             |                   |
    | Analytics         |             | API / Logic       |
    | Recommendations   |             | Data Management   |
    +---------+---------+             +---------+---------+
              |                                 |
              +---------------+-----------------+
                              |
                              v
                    +-------------------+
                    |      DATABASE     |
                    +-------------------+
```

---

## 6. PROJECT STRUCTURE

```text
cognizance/
|
+-- cognizance_frontend/
|   |
|   +-- Dashboard
|   +-- Skills
|   +-- Learning / Flashcards
|   +-- Quiz
|   +-- Analytics
|   +-- Recommendations
|   +-- Alerts
|   +-- Authentication
|   +-- Frontend assets
|
+-- cognizance_backend/
    |
    +-- app.py
    +-- database.py
    +-- models.py
    +-- database.sql
    +-- __pycache__/
```

---

## 7. TECHNOLOGY STACK

### Frontend

* Dashboard
* Skill management
* Learning
* Quizzes
* Analytics
* Recommendations
* Alerts

### Backend

* Python
* `app.py`
* `database.py`
* `models.py`

### Database

* `database.sql`

---

## 8. GETTING STARTED

### Prerequisites

* Git
* Python 3
* Node.js
* npm

### Clone the Repository

```bash
git clone https://github.com/nikkcodes/cognizance.git
cd cognizance
```

### Backend Setup

```bash
cd cognizance_backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the required Python dependencies and start the backend using `app.py`.

### Database Setup

Use `database.sql` to initialize the database and configure the connection in `database.py`.

### Frontend Setup

```bash
cd cognizance_frontend
npm install
npm run dev
```

---

## 9. USER WORKFLOW

```text
LOGIN
  |
  v
DASHBOARD
  |
  +----> ADD / VIEW SKILLS
  |
  +----> CHECK RETENTION
  |
  +----> IDENTIFY DECAY RISK
  |
  +----> STUDY FLASHCARDS
  |
  +----> TAKE QUIZ
  |
  +----> VIEW ANALYTICS
  |
  +----> FOLLOW RECOMMENDATIONS
  |
  v
IMPROVED RETENTION
```

---

## 10. WHY COGNIZANCE?

Traditional learning systems often measure whether a learner completed a lesson.

Cognizance focuses on what happens **after learning**.

```text
Learning
   ↓
Practice
   ↓
Performance
   ↓
Retention
   ↓
Decay Detection
   ↓
Targeted Revision
   ↓
Improved Retention
```

---

## 11. FUTURE DEVELOPMENT

* AI-powered personalized study plans
* Spaced-repetition scheduling
* Advanced retention prediction
* Adaptive quiz difficulty
* AI-generated revision material
* Natural-language learning assistant
* Multi-language learning support
* Detailed learner analytics
* Mobile application
* Cloud deployment
* Automated notifications
* External learning platform integration

---

## 12. SECURITY

* Keep credentials outside source code
* Use environment variables
* Never commit database passwords
* Never commit API keys
* Add `__pycache__/` to `.gitignore`
* Validate backend requests
* Use secure database credentials in production

---

## 13. PROJECT STATUS

Cognizance is an actively developed full-stack learning and skill-retention platform with a separate frontend, Python backend, and database layer.

---

## 14. CONTRIBUTING

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test the application
5. Commit your changes
6. Open a pull request

---

## 15. LICENSE

Add the project's chosen license here.

---

# COGNIZANCE

**Learn. Retain. Improve.**

*A smarter approach to continuous skill development and knowledge retention.*
