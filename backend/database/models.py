from datetime import datetime
from database.sqlite_db import get_connection


# ----------------------------------------------------
# Risk Level
# ----------------------------------------------------

def calculate_risk_level(score):

    if score >= 75:
        return "Critical"

    elif score >= 50:
        return "High"

    elif score >= 25:
        return "Medium"

    return "Low"


# ----------------------------------------------------
# Save Complete Scan
# ----------------------------------------------------

def create_scan(target_ip, scan_data):

    conn = get_connection()
    cursor = conn.cursor()

    summary = scan_data["summary"]

    risk_score = summary["risk_score"]
    risk_level = calculate_risk_level(risk_score)

    # ------------------------------------------
    # Insert Scan Summary
    # ------------------------------------------

    cursor.execute("""
        INSERT INTO scan_history(
            target_ip,
            scan_date,
            risk_score,
            risk_level,
            active_hosts,
            open_ports,
            critical_services,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (

        target_ip,
        datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        risk_score,
        risk_level,
        summary["active_hosts"],
        summary["open_ports"],
        summary["critical_services"],
        "Completed"

    ))

    scan_id = cursor.lastrowid

    # ------------------------------------------
    # Save Hosts
    # ------------------------------------------

    for host in scan_data["hosts"]:

        cursor.execute("""
            INSERT INTO hosts(
                scan_id,
                ip,
                hostname,
                operating_system,
                mac_address,
                vendor
            )
            VALUES (?, ?, ?, ?, ?, ?)
        """, (

            scan_id,
            host["ip"],
            host["hostname"],
            host["os"],
            host["mac"],
            host["vendor"]

        ))

        # ------------------------------------------
        # Save Ports
        # ------------------------------------------

        for port in host["ports"]:

            risk = "Low"

            if len(port["vulnerabilities"]) >= 3:
                risk = "Critical"

            elif len(port["vulnerabilities"]) == 2:
                risk = "High"

            elif len(port["vulnerabilities"]) == 1:
                risk = "Medium"

            cursor.execute("""
                INSERT INTO ports(
                    scan_id,
                    host_ip,
                    port,
                    service,
                    product,
                    version,
                    risk
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)
            """, (

                scan_id,
                host["ip"],
                port["port"],
                port["service"],
                port["product"],
                port["version"],
                risk

            ))

            # ------------------------------------------
            # Save Vulnerabilities
            # ------------------------------------------

            for vuln in port["vulnerabilities"]:
                cursor.execute("""
                    INSERT INTO vulnerabilities(
                        scan_id,
                        host_ip,
                        service,
                        cve,
                        severity,
                        cvss,
                        description
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                """, (

                    scan_id,
                    host["ip"],
                    port["service"],
                    vuln.get("cve", ""),
                    vuln.get("severity", ""),
                    vuln.get("cvss", 0),
                    vuln.get("description", "")

                ))

    conn.commit()
    conn.close()

    return scan_id


# ----------------------------------------------------
# Scan History
# ----------------------------------------------------

def get_scan_history():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT *
        FROM scan_history
        ORDER BY id DESC
    """)

    rows = cursor.fetchall()

    conn.close()

    return [dict(row) for row in rows]


# ----------------------------------------------------
# Get Single Scan
# ----------------------------------------------------

def get_scan(scan_id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM scan_history WHERE id=?",
        (scan_id,)
    )

    scan = cursor.fetchone()

    if scan is None:
        conn.close()
        return None

    cursor.execute(
        "SELECT * FROM hosts WHERE scan_id=?",
        (scan_id,)
    )

    hosts = [dict(row) for row in cursor.fetchall()]

    cursor.execute(
        "SELECT * FROM ports WHERE scan_id=?",
        (scan_id,)
    )

    ports = [dict(row) for row in cursor.fetchall()]

    cursor.execute(
        "SELECT * FROM vulnerabilities WHERE scan_id=?",
        (scan_id,)
    )

    vulnerabilities = [
        dict(row)
        for row in cursor.fetchall()
    ]

    conn.close()

    return {

        "scan": dict(scan),
        "hosts": hosts,
        "ports": ports,
        "vulnerabilities": vulnerabilities

    }


# ----------------------------------------------------
# Delete Scan
# ----------------------------------------------------

def delete_scan(scan_id):

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "DELETE FROM vulnerabilities WHERE scan_id=?",
        (scan_id,)
    )

    cursor.execute(
        "DELETE FROM ports WHERE scan_id=?",
        (scan_id,)
    )

    cursor.execute(
        "DELETE FROM hosts WHERE scan_id=?",
        (scan_id,)
    )

    cursor.execute(
        "DELETE FROM scan_history WHERE id=?",
        (scan_id,)
    )

    conn.commit()
    conn.close()