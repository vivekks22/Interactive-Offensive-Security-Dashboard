from reportlab.platypus import (
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from reportlab.lib import colors
from reportlab.lib.units import inch

from reports.styles import SECTION, BODY


def build_ports(story, scan_data):

    story.append(
        Paragraph(
            "Open Port Analysis",
            SECTION,
        )
    )

    story.append(Spacer(1, 0.20 * inch))

    story.append(
        Paragraph(
            """
The following network services were identified during the Nmap scan.
Each detected service represents a potential attack surface and should
be reviewed based on business requirements and security best practices.
""",
            BODY,
        )
    )

    story.append(Spacer(1, 0.30 * inch))

    for host in scan_data["hosts"]:

        story.append(
            Paragraph(
                f"<b>Host :</b> {host['ip']}",
                BODY,
            )
        )

        story.append(Spacer(1, 0.15 * inch))

        table_data = [[
            "Port",
            "Service",
            "Product",
            "Version",
            "Risk"
        ]]

        for port in host["ports"]:

            service = port["service"].lower()

            if service in ["ssh"]:
                risk = "Medium"

            elif service in ["http"]:
                risk = "High"

            elif service in ["ftp", "telnet"]:
                risk = "Critical"

            elif service in ["rpcbind"]:
                risk = "Medium"

            else:
                risk = "Low"

            table_data.append([
                str(port["port"]),
                port["service"].upper(),
                port["product"] or "-",
                port["version"] or "-",
                risk,
            ])

        table = Table(
            table_data,
            colWidths=[55, 85, 135, 110, 70],
        )

        table.setStyle(

            TableStyle([

                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0F172A")),

                ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),

                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),

                ("FONTSIZE", (0, 0), (-1, 0), 11),

                ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#CBD5E1")),

                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),

                ("TOPPADDING", (0, 0), (-1, -1), 10),

                ("BACKGROUND", (0, 1), (-1, -1), colors.white),

                ("ALIGN", (0, 0), (-1, -1), "CENTER"),

                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

            ])

        )

        # Risk colors

        for row in range(1, len(table_data)):

            risk = table_data[row][4]

            if risk == "Critical":

                color = colors.HexColor("#DC2626")

            elif risk == "High":

                color = colors.HexColor("#EA580C")

            elif risk == "Medium":

                color = colors.HexColor("#EAB308")

            else:

                color = colors.HexColor("#22C55E")

            table.setStyle(

                TableStyle([

                    ("BACKGROUND", (4, row), (4, row), color),

                    ("TEXTCOLOR", (4, row), (4, row), colors.white),

                    ("FONTNAME", (4, row), (4, row), "Helvetica-Bold"),

                ])

            )

        story.append(table)

        story.append(Spacer(1, 0.40 * inch))