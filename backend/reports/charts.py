import os
import matplotlib.pyplot as plt


def generate_charts(scan_data):

    os.makedirs("reports/assets", exist_ok=True)

    summary = scan_data["summary"]

    # -----------------------------
    # Bar Chart
    # -----------------------------

    labels = [
        "Hosts",
        "Ports",
        "Critical",
        "Risk"
    ]

    values = [
        summary["active_hosts"],
        summary["open_ports"],
        summary["critical_services"],
        summary["risk_score"],
    ]

    plt.figure(figsize=(7,4))

    plt.bar(labels, values)

    plt.title("Network Security Overview")

    plt.ylabel("Value")

    plt.tight_layout()

    plt.savefig(
        "reports/assets/bar_chart.png",
        dpi=250
    )

    plt.close()

    # -----------------------------
    # Pie Chart
    # -----------------------------

    severity = {
        "Critical":0,
        "High":0,
        "Medium":0,
        "Low":0
    }

    for host in scan_data["hosts"]:

        for port in host["ports"]:

            for vuln in port.get("vulnerabilities",[]):

                sev = vuln["severity"]

                if sev in severity:

                    severity[sev]+=1

    values = list(severity.values())

    labels = list(severity.keys())

    if sum(values)==0:

        values=[1]

        labels=["No Vulnerabilities"]

    plt.figure(figsize=(5,5))

    plt.pie(
        values,
        labels=labels,
        autopct="%1.0f%%",
        startangle=90
    )

    plt.title("Severity Distribution")

    plt.tight_layout()

    plt.savefig(
        "reports/assets/pie_chart.png",
        dpi=250
    )

    plt.close()