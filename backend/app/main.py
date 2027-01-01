from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse

import subprocess
import os
import shutil

from parser.nmap_parser import parse_nmap
from reports.report_generator import generate_report

# -------------------------------
# Database Imports
# -------------------------------
from database.sqlite_db import initialize_database
from database.models import (
    create_scan,
    get_scan_history,
    get_scan,
    delete_scan
)

app = FastAPI(
    title="Interactive Offensive Security Dashboard API",
    version="1.0.0",
    description="Backend API for Interactive Offensive Security Dashboard"
)

# -------------------------------
# Initialize SQLite Database
# -------------------------------
initialize_database()

# -------------------------------------------------
# CORS
# -------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------------------------
# Home
# -------------------------------------------------

@app.get("/")
def home():
    return {
        "status": "success",
        "message": "Interactive Offensive Security Dashboard Backend Running 🚀"
    }

# -------------------------------------------------
# Health
# -------------------------------------------------

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

# -------------------------------------------------
# Get Latest Scan
# -------------------------------------------------

@app.get("/scan")
def get_scan_result():

    xml_path = os.path.join("uploads", "latest_scan.xml")

    if not os.path.exists(xml_path):
        return {
            "success": False,
            "message": "No scan has been performed yet."
        }

    return parse_nmap(xml_path)

# -------------------------------------------------
# Run New Scan
# -------------------------------------------------

@app.post("/run-scan")
def run_scan(data: dict = Body(...)):

    target = data.get("target")

    if not target:
        return {
            "success": False,
            "message": "Target IP is required."
        }

    os.makedirs("uploads", exist_ok=True)

    xml_path = os.path.join("uploads", "latest_scan.xml")

    NMAP_PATH = r"C:\Program Files (x86)\Nmap\nmap.exe"

    detected = shutil.which(NMAP_PATH)

    print("=" * 60)
    print("Detected Nmap:", detected)
    print("Scanning Target:", target)
    print("=" * 60)

    if detected is None:
        return {
            "success": False,
            "message": "Nmap was not found."
        }

    command = [
        detected,
        "-A",
        "-oX",
        xml_path,
        target
    ]

    try:

        result = subprocess.run(
            command,
            capture_output=True,
            text=True,
            check=True
        )

        scan_data = parse_nmap(xml_path)

        create_scan(
            target,
            scan_data
        )

        return {
            "success": True,
            "message": "Scan completed successfully.",
            "stdout": result.stdout
        }

    except subprocess.CalledProcessError as e:

        return {
            "success": False,
            "message": e.stderr if e.stderr else str(e)
        }

    except Exception as e:

        return {
            "success": False,
            "message": str(e)
        }

# -------------------------------------------------
# Generate PDF Report
# -------------------------------------------------

@app.get("/report")
def generate_pdf_report():

    xml_path = os.path.join("uploads", "latest_scan.xml")

    if not os.path.exists(xml_path):
        return {
            "success": False,
            "message": "No scan available."
        }

    scan_data = parse_nmap(xml_path)

    os.makedirs("reports", exist_ok=True)

    pdf_path = os.path.join("reports", "Security_Report.pdf")

    generate_report(scan_data, pdf_path)

    return FileResponse(
        path=pdf_path,
        media_type="application/pdf",
        filename="Security_Report.pdf"
    )

# -------------------------------------------------
# Scan History
# -------------------------------------------------

@app.get("/scan-history")
def scan_history():

    history = get_scan_history()

    return {
        "success": True,
        "history": history
    }

# -------------------------------------------------
# Get Single Scan
# -------------------------------------------------

@app.get("/scan-history/{scan_id}")
def get_single_scan(scan_id: int):

    scan = get_scan(scan_id)

    if scan is None:
        return {
            "success": False,
            "message": "Scan not found."
        }

    return {
        "success": True,
        "data": scan
    }

# -------------------------------------------------
# Delete Scan
# -------------------------------------------------

@app.delete("/scan-history/{scan_id}")
def remove_scan(scan_id: int):

    delete_scan(scan_id)

    return {
        "success": True,
        "message": "Scan deleted successfully."
    }