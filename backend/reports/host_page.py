from reportlab.platypus import (
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from reportlab.lib import colors
from reportlab.lib.units import inch

from reports.styles import SECTION, BODY


def build_hosts(story, scan_data):

    story.append(
        Paragraph(
            "Discovered Hosts",
            SECTION,
        )
    )

    story.append(Spacer(1, 0.25 * inch))

    for host in scan_data["hosts"]:

        ip = host.get("ip", "Unknown")
        hostname = host.get("hostname", "Unknown")
        os_name = host.get("os", "Unknown")
        mac = host.get("mac", "Unknown")
        vendor = host.get("vendor", "Unknown")
        risk = host.get("risk", 0)

        if risk >= 80:
            risk_color = "#DC2626"
        elif risk >= 60:
            risk_color = "#EA580C"
        elif risk >= 30:
            risk_color = "#EAB308"
        else:
            risk_color = "#22C55E"

        info = [

            ["Host IP", ip],

            ["Hostname", hostname],

            ["Operating System", os_name],

            ["MAC Address", mac],

            ["Vendor", vendor],

            ["Risk Score", f"{risk}%"],

        ]

        table = Table(
            info,
            colWidths=[170, 280],
        )

        table.setStyle(

            TableStyle([

                ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#0F172A")),

                ("TEXTCOLOR", (0, 0), (0, -1), colors.white),

                ("BACKGROUND", (1, 0), (1, -2), colors.white),

                ("BACKGROUND", (1, -1), (1, -1), colors.HexColor(risk_color)),

                ("TEXTCOLOR", (1, -1), (1, -1), colors.white),

                ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),

                ("GRID", (0, 0), (-1, -1), 1, colors.HexColor("#CBD5E1")),

                ("TOPPADDING", (0, 0), (-1, -1), 12),

                ("BOTTOMPADDING", (0, 0), (-1, -1), 12),

                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

            ])

        )

        story.append(table)

        story.append(Spacer(1, 0.45 * inch))

        ports = []

        for p in host["ports"]:

            ports.append(
                f"""
<b>{p['service'].upper()}</b>
&nbsp;&nbsp;&nbsp;
Port {p['port']}
&nbsp;&nbsp;&nbsp;
{p['product']}
&nbsp;&nbsp;&nbsp;
{p['version']}
"""
            )

        story.append(

            Paragraph(

                "<b>Open Services</b>",

                BODY,

            )

        )

        story.append(Spacer(1, 0.12 * inch))

        for port in ports:

            card = Table(

                [[Paragraph(port, BODY)]],

                colWidths=[450],

                rowHeights=[35],

            )

            card.setStyle(

                TableStyle([

                    ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#EEF8FF")),

                    ("BOX", (0, 0), (-1, -1), 1, colors.HexColor("#06B6D4")),

                    ("LEFTPADDING", (0, 0), (-1, -1), 12),

                    ("RIGHTPADDING", (0, 0), (-1, -1), 12),

                ])

            )

            story.append(card)

            story.append(Spacer(1, 0.08 * inch))

        story.append(Spacer(1, 0.3 * inch))