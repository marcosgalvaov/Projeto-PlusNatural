import os
import pymysql
from dotenv import load_dotenv

load_dotenv()


def conectar_db():
    return pymysql.connect(
        host=os.getenv("DB_HOST", "localhost"),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD"),
        port=int(os.getenv("DB_PORT", 3307)),
        database=os.getenv("DB_NAME", "plusnatural"),
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
        connect_timeout=5
    )