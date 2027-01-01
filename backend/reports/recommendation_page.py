from reportlab.platypus import (
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from reportlab.lib import colors
from reportlab.lib.units import inch

from reports.styles import SECTION, BODY


def build_recommendations(story, scan_data):

    story.append(
        Paragraph(
            "Security Recommendations",
            SECTION,
        )
    )

    story.append(Spacer(1, 0.25 * inch))

    recommendations = []

    for host in scan_data["hosts"]:

        for port in host["ports"]:

            service = port["service"].lower()

            if service == "http":
                recommendations.append([
                    "High",
                    "Apache HTTP Server",
                    "Upgrade Apache HTTP Server to the latest supported version and disable unnecessary modules."
                ])

            elif service == "ssh":
                recommendations.append([
                    "Medium",
                    "SSH Service",
                    "Disable password authentication and use SSH key-based authentication."
                ])

            elif service == "ftp":
                recommendations.append([
                    "Critical",
                    "FTP Service",
                    "Disable FTP and migrate to SFTP or FTPS."
                ])

            elif service == "rpcbind":
                recommendations.append([
                    "Medium",
                    "RPCBind",
                    "Restrict RPCBind access using firewall rules."
                ])

            elif service == "telnet":
                recommendations.append([
                    "Critical",
                    "Telnet",
                    "Disable Telnet immediately and replace it with SSH."
                ])

    # Remove duplicate recommendations
    unique = []
    seen = set()

    for item in recommendations:
        key = (item[0], item[1])

        if key not in seen:
            seen.add(key)
            unique.append(item)

    if not unique:
        unique.append([
            "Info",
            "General",
            "No major security recommendations were generated."
        ])

    table_data = [[
        "Priority",
        "Service",
        "Recommendation"
    ]]

    table_data.extend(unique)

    table = Table(
        table_data,
        colWidths=[80, 120, 260],
    )

    style = [

        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0F172A")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
        ("TOPPADDING", (0, 0), (-1, -1), 10),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),

    ]

    for row in range(1, len(table_data)):

        priority = table_data[row][0]

        if priority == "Critical":
            color = colors.HexColor("#DC2626")

        elif priority == "High":
            color = colors.HexColor("#EA580C")

        elif priority == "Medium":
            color = colors.HexColor("#EAB308")

        else:
            color = colors.HexColor("#22C55E")

        style.append(
            ("BACKGROUND", (0, row), (0, row), color)
        )

        style.append(
            ("TEXTCOLOR", (0, row), (0, row), colors.white)
        )

        style.append(
            ("FONTNAME", (0, row), (0, row), "Helvetica-Bold")
        )

    table.setStyle(TableStyle(style))

    story.append(table)

    story.append(Spacer(1, 0.40 * inch))

    story.append(
        Paragraph(
            "<b>General Best Practices</b>",
            BODY,
        )
    )

    story.append(Spacer(1, 0.10 * inch))

    story.append(
        Paragraph(
            """
• Regularly update operating systems and applications.<br/>
• Disable unused network services and close unnecessary ports.<br/>
• Use strong passwords and multi-factor authentication.<br/>
• Restrict administrative access using firewall rules.<br/>
• Perform periodic vulnerability assessments and penetration tests.<br/>
• Maintain regular backups and monitor system logs.
            """,
            BODY,
        )
    )