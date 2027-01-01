from reportlab.platypus import (
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from reportlab.lib import colors
from reportlab.lib.units import inch

from reports.styles import (
    SECTION,
    BODY,
)

from reports.components import stat_card


def build_summary(story, scan_data):

    summary = scan_data["summary"]

    # =====================================
    # PAGE TITLE
    # =====================================

    story.append(
        Paragraph(
            "Executive Summary",
            SECTION,
        )
    )

    story.append(Spacer(1, 0.25 * inch))

    story.append(
        Paragraph(
            """
This page provides a high-level overview of the network assessment.
The dashboard below summarizes the most important findings from the
latest scan.
""",
            BODY,
        )
    )

    story.append(Spacer(1, 0.35 * inch))

    # =====================================
    # KPI CARDS
    # =====================================

    row1 = [

        stat_card(
            "Active Hosts",
            summary["active_hosts"],
        ),

        stat_card(
            "Open Ports",
            summary["open_ports"],
        ),

    ]

    row2 = [

        stat_card(
            "Critical Services",
            summary["critical_services"],
        ),

        stat_card(
            "Risk Score",
            f"{summary['risk_score']}%",
        ),

    ]

    cards = Table(
        [
            row1,
            row2,
        ],
        colWidths=[220, 220],
        rowHeights=[95, 95],
    )

    cards.setStyle(

        TableStyle([

            ("BOTTOMPADDING", (0, 0), (-1, -1), 10),

            ("TOPPADDING", (0, 0), (-1, -1), 10),

            ("LEFTPADDING", (0, 0), (-1, -1), 5),

            ("RIGHTPADDING", (0, 0), (-1, -1), 5),

            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

        ])

    )

    story.append(cards)

    story.append(Spacer(1, 0.45 * inch))

    # =====================================
    # EXECUTIVE OVERVIEW
    # =====================================

    story.append(

        Paragraph(

            "Executive Overview",

            SECTION,

        )

    )

    story.append(Spacer(1, 0.15 * inch))

    overview = f"""

The Interactive Offensive Security Dashboard successfully completed
the reconnaissance and security assessment.

<b>Assessment Results</b>

• Active Hosts : {summary['active_hosts']}<br/>

• Open Ports : {summary['open_ports']}<br/>

• Critical Services : {summary['critical_services']}<br/>

• Overall Risk Score : {summary['risk_score']}%<br/><br/>

The discovered services were analysed against the internal CVE
database and the findings were used to calculate the overall
network risk.

The following sections provide detailed host information,
open services, vulnerabilities and remediation recommendations.

"""

    story.append(

        Paragraph(

            overview,

            BODY,

        )

    )

    story.append(Spacer(1, 0.2 * inch))

    # =====================================
    # RISK BAR
    # =====================================

    score = summary["risk_score"]

    if score >= 80:

        color = colors.HexColor("#DC2626")
        text = "CRITICAL"

    elif score >= 60:

        color = colors.HexColor("#EA580C")
        text = "HIGH"

    elif score >= 30:

        color = colors.HexColor("#EAB308")
        text = "MEDIUM"

    else:

        color = colors.HexColor("#22C55E")
        text = "LOW"

    risk = Table(

        [[
            f"Overall Network Risk : {text} ({score}%)"
        ]],

        colWidths=[450],
        rowHeights=[35],

    )

    risk.setStyle(

        TableStyle([

            ("BACKGROUND", (0, 0), (-1, -1), color),

            ("TEXTCOLOR", (0, 0), (-1, -1), colors.white),

            ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),

            ("FONTSIZE", (0, 0), (-1, -1), 15),

            ("ALIGN", (0, 0), (-1, -1), "CENTER"),

            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

        ])

    )

    story.append(risk)