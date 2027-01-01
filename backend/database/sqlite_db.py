import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "iosd.db"


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("PRAGMA foreign_keys = ON")

    # ======================================================
    # Scan History
    # ======================================================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS scan_history (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            target_ip TEXT NOT NULL,
            scan_date TEXT NOT NULL,

            risk_score INTEGER,
            risk_level TEXT,

            active_hosts INTEGER,
            open_ports INTEGER,
            critical_services INTEGER,

            status TEXT DEFAULT 'Completed'

        )
    """)

    # ======================================================
    # Hosts
    # ======================================================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS hosts (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            scan_id INTEGER,

            ip TEXT,
            hostname TEXT,
            operating_system TEXT,

            mac_address TEXT,
            vendor TEXT,

            FOREIGN KEY(scan_id)
            REFERENCES scan_history(id)
            ON DELETE CASCADE

        )
    """)

    # ======================================================
    # Ports
    # ======================================================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS ports (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            scan_id INTEGER,

            host_ip TEXT,

            port INTEGER,

            service TEXT,
            product TEXT,
            version TEXT,

            risk TEXT,

            FOREIGN KEY(scan_id)
            REFERENCES scan_history(id)
            ON DELETE CASCADE

        )
    """)

    # ======================================================
    # Vulnerabilities
    # ======================================================

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS vulnerabilities (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            scan_id INTEGER,

            host_ip TEXT,

            service TEXT,

            cve TEXT,
            severity TEXT,
            cvss REAL,

            description TEXT,

            FOREIGN KEY(scan_id)
            REFERENCES scan_history(id)
            ON DELETE CASCADE

        )
    """)

    conn.commit()
    conn.close()

    print("✅ SQLite Database Ready")