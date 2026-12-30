
import sqlite3
import os
from datetime import datetime


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "fake_news.db")


def get_connection():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    with get_connection() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS analyses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                news_text TEXT NOT NULL,
                prediction TEXT NOT NULL,
                label INTEGER NOT NULL,
                score REAL NOT NULL,
                created_at TEXT NOT NULL
            )
        """)
        conn.commit()


def save_analysis(news_text, prediction, label, score):
    created_at = datetime.now().astimezone().isoformat(
        timespec="seconds"
    )

    with get_connection() as conn:
        cursor = conn.execute("""
            INSERT INTO analyses
            (news_text, prediction, label, score, created_at)
            VALUES (?, ?, ?, ?, ?)
        """, (
            news_text,
            prediction,
            label,
            score,
            created_at
        ))

        conn.commit()
        return cursor.lastrowid


def get_all_analyses():
    with get_connection() as conn:
        rows = conn.execute("""
            SELECT id, news_text, prediction, label, score, created_at
            FROM analyses
            ORDER BY id DESC
        """).fetchall()

        return [dict(row) for row in rows]


def get_statistics():
    
    with get_connection() as conn:
        total = conn.execute(
            "SELECT COUNT(*) FROM analyses"
        ).fetchone()[0]

        real = conn.execute(
            "SELECT COUNT(*) FROM analyses WHERE label = 1"
        ).fetchone()[0]

        fake = conn.execute(
            "SELECT COUNT(*) FROM analyses WHERE label = 0"
        ).fetchone()[0]

        return {
            "total": total,
            "real": real,
            "fake": fake
        }
    

def delete_analysis(analysis_id):
    with get_connection() as conn:
        cursor = conn.execute(
            "DELETE FROM analyses WHERE id = ?",
            (analysis_id,)
        )
        conn.commit()

        return cursor.rowcount > 0
