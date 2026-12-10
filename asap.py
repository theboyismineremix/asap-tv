import os
import sqlite3
from contextlib import closing
from datetime import datetime

from dotenv import find_dotenv, load_dotenv
from flask import Flask, jsonify, redirect, render_template, request
from google import genai
from google.genai import types

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# --- Muat .env -------------------------------------------------------------
# 1) Coba .env di folder yang sama dengan app.py
# 2) Kalau tidak ada, cari .env dari folder tempat perintah dijalankan ke atas
# override=False supaya baris kosong di .env tidak menimpa env var yang sudah benar
ENV_PATH = os.path.join(BASE_DIR, ".env")
if os.path.exists(ENV_PATH):
    load_dotenv(ENV_PATH, override=False)
else:
    ENV_PATH = find_dotenv(usecwd=True)
    if ENV_PATH:
        load_dotenv(ENV_PATH, override=False)


def get_api_key():
    # Bersihkan spasi dan tanda kutip yang sering ikut tertulis di .env
    key = (os.getenv("GEMINI_API_KEY") or "").strip().strip('"').strip("'")
    return key or None


_key = get_api_key()
print("CEK .env  :", ENV_PATH or "TIDAK DITEMUKAN",
      "(ada)" if ENV_PATH and os.path.exists(ENV_PATH) else "")
print("CEK API KEY:", f"TERBACA ({_key[:4]}...{_key[-4:]})" if _key else "KOSONG")
if not _key and os.path.exists(BASE_DIR):
    mirip = [f for f in os.listdir(BASE_DIR) if f.lower().startswith(".env") or f.lower() == "env"]
    if mirip:
        print("  File mirip .env di folder ini:", mirip, "-> pastikan namanya persis '.env'")

# Buat client Gemini sekali saja (tidak dibuat ulang setiap request)
gemini_client = genai.Client(api_key=_key) if _key else None

app = Flask(__name__)
DB = os.path.join(app.root_path, "donasi.db")
TARGET = 250000000
MINIMAL = 10000
PAKET = ("Air Pemadam", "Napas Sehat", "Bibit Pohon", "Paket Relawan")

STREAK_SYSTEM_PROMPT = """
Kamu adalah 'Streak', asisten virtual kampanye 'ASAP TV – Darurat Karhutla Kalimantan'.

ATURAN WAJIB:
1. Jawab MAKSIMAL 2 sampai 3 kalimat pendek saja (sekitar 30-45 kata). Dilarang panjang.
2. DILARANG KERAS memakai format Markdown seperti tanda bintang (*), pagar (#), atau bullet list. Tulis dalam paragraf teks polos biasa.
3. Langsung ke inti fakta (penyebab, dampak spesifik, atau nominal paket) tanpa basa-basi pembuka maupun ajakan penutup.

Data Paket Donasi ASAP TV:
Air Pemadam Rp 25.000 (bahan bakar pompa, selang, nozzle), Napas Sehat Rp 50.000 (10 masker N95 & obat ISPA), Bibit Pohon Rp 100.000 (10 bibit lokal & perawatan 6 bulan), Paket Relawan Rp 250.000 (perlengkapan & logistik 1 minggu).
"""


def connect_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn


def query(sql, params=(), fetch=True):
    with closing(connect_db()) as conn:
        cur = conn.execute(sql, params)
        conn.commit()
        return cur.fetchall() if fetch else cur.lastrowid


def init_db():
    query("""CREATE TABLE IF NOT EXISTS donasi (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nama TEXT,
        nominal INTEGER,
        paket TEXT,
        metode TEXT,
        pesan TEXT,
        created_at TEXT
    )""")
    cols = [row["name"] for row in query("PRAGMA table_info(donasi)")]
    if "paket" not in cols:
        query("ALTER TABLE donasi ADD COLUMN paket TEXT DEFAULT 'Air Pemadam'")
    if "created_at" not in cols:
        query("ALTER TABLE donasi ADD COLUMN created_at TEXT DEFAULT ''")


init_db()


def infer_paket(nominal):
    if nominal >= 250000:
        return "Paket Relawan"
    if nominal >= 100000:
        return "Bibit Pohon"
    if nominal >= 50000:
        return "Napas Sehat"
    return "Air Pemadam"


def get_stats():
    totals = query(
        "SELECT COALESCE(SUM(nominal), 0) AS total, COUNT(*) AS jumlah FROM donasi"
    )[0]
    total, jumlah = totals["total"], totals["jumlah"]
    paket_counts = dict.fromkeys(PAKET, 0)
    for row in query("SELECT paket, COUNT(*) AS jumlah FROM donasi GROUP BY paket"):
        paket = row["paket"] or "Air Pemadam"
        if paket in paket_counts:
            paket_counts[paket] = row["jumlah"]

    donatur = [
        dict(row)
        for row in query(
            "SELECT id, nama, nominal, paket, metode, pesan, created_at "
            "FROM donasi ORDER BY id DESC LIMIT 20"
        )
    ]
    persen = round(min(100, (total / TARGET) * 100), 1) if TARGET > 0 else 0
    return {
        "total": total,
        "jumlah": jumlah,
        "persen": persen,
        "target": TARGET,
        "donatur": donatur,
        "paket_counts": paket_counts,
    }


@app.template_filter("rupiah")
def rupiah(angka):
    return "Rp " + f"{int(angka):,}".replace(",", ".")


@app.route("/")
def beranda():
    stats = get_stats()
    return render_template(
        "index.html",
        total=stats["total"],
        jumlah=stats["jumlah"],
        donatur=stats["donatur"],
        persen=stats["persen"],
        target=TARGET,
        paket_counts=stats["paket_counts"],
    )


@app.route("/api/donasi", methods=["POST"])
def api_donasi():
    data = request.get_json(silent=True) or {}
    nama = (data.get("name") or "").strip() or "Hamba Allah"
    try:
        nominal = int(data.get("amount") or 0)
    except (TypeError, ValueError):
        return jsonify({"error": "Nominal donasi harus berupa angka."}), 400

    if nominal < MINIMAL:
        return jsonify({"error": "Minimal donasi Rp 10.000."}), 400

    paket = (data.get("pkgName") or "").strip()
    if paket not in PAKET:
        paket = infer_paket(nominal)
    metode = (data.get("method") or "QRIS").strip()
    pesan = (data.get("message") or "").strip() or "Semoga hutan Kalimantan lekas pulih dan api segera padam"

    waktu = datetime.now().strftime("%H:%M")
    query(
        "INSERT INTO donasi (nama, nominal, paket, metode, pesan, created_at) VALUES (?, ?, ?, ?, ?, ?)",
        (nama, nominal, paket, metode, pesan, waktu),
        fetch=False,
    )

    stats = get_stats()
    return jsonify({
        "ok": True,
        "donor": {
            "name": nama,
            "amount": nominal,
            "pkgName": paket,
            "method": metode,
            "message": pesan,
            "time": waktu,
        },
        "stats": stats,
    })


@app.route("/api/chat", methods=["POST"])
def chat_apisiai():
    data = request.get_json(silent=True) or {}
    user_message = (data.get("message") or "").strip()

    if not user_message:
        return jsonify({"reply": "Ketik pertanyaanmu dulu ya!"}), 400

    if gemini_client is None:
        print("Streak: GEMINI_API_KEY kosong, cek file .env lalu restart server.")
        return jsonify({"reply": "Konfigurasi Streak belum tersedia."}), 503

    try:
        response = gemini_client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=user_message,
            config=types.GenerateContentConfig(
                system_instruction=STREAK_SYSTEM_PROMPT,
                thinking_config=types.ThinkingConfig(thinking_level="MINIMAL"),
                max_output_tokens=256,
            ),
        )
        raw_text = (response.text or "").strip()
        if not raw_text:
            return jsonify({"reply": "Maaf, Streak sedang gangguan sebentar. Coba kirim ulang pertanyaanmu ya!"})
        clean_text = raw_text.replace("*", "").replace("#", "").strip()
        return jsonify({"reply": clean_text})
    except Exception as e:
        print("Gemini API Error:", repr(e))
        return jsonify({"reply": "Maaf, Streak sedang gangguan sebentar. Coba kirim ulang pertanyaanmu ya!"}), 500


@app.route("/reset-demo")
def reset_demo():
    query("DELETE FROM donasi")
    return redirect("/")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=os.environ.get("FLASK_DEBUG") == "1")