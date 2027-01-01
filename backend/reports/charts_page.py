from reportlab.platypus import (
    Paragraph,
    Spacer,
    Image,
    Table,
    TableStyle,
)

from reportlab.lib import colors
from reportlab.lib.units import inch

from reports.styles import SECTION, BODY


def build_charts(story, scan_data):

    summary = scan_data["summary"]

    story.append(
        Paragraph(
            "Security Analytics Dashboard",
            SECTION,
        )
    )

    story.append(Spacer(1,0.2*inch))

    story.append(
        Paragraph(
            """
The following visualizations summarize the overall security
posture of the scanned network.
""",
            BODY,
        )
    )

    story.append(Spacer(1,0.25*inch))

    # ============================
    # BAR CHART
    # ============================

    story.append(
        Paragraph(
            "<b>Network Security Overview</b>",
            BODY,
        )
    )

    story.append(Spacer(1,0.1*inch))

    story.append(
        Image(
            "reports/assets/bar_chart.png",
            width=6.2*inch,
            height=3.5*inch,
        )
    )

    story.append(Spacer(1,0.35*inch))

    # ============================
    # PIE CHART
    # ============================

    story.append(
        Paragraph(
            "<b>Severity Distribution</b>",
            BODY,
        )
    )

    story.append(Spacer(1,0.1*inch))

    story.append(
        Image(
            "reports/assets/pie_chart.png",
            width=4.2*inch,
            height=4.2*inch,
        )
    )

    story.append(Spacer(1,0.4*inch))

    # ============================
    # FINAL SCORE
    # ============================

    score = summary["risk_score"]

    if score >= 80:
        color = "#DC2626"
        text = "CRITICAL"

    elif score >= 60:
        color = "#EA580C"
        text = "HIGH"

    elif score >= 30:
        color = "#EAB308"
        text = "MEDIUM"

    else:
        color = "#22C55E"
        text = "LOW"

    table = Table(
        [[
            f"Overall Security Rating : {text} ({score}%)"
        ]],
        colWidths=[430],
        rowHeights=[40],
    )

    table.setStyle(

        TableStyle([

            ("BACKGROUND",(0,0),(-1,-1),colors.HexColor(color)),

            ("TEXTCOLOR",(0,0),(-1,-1),colors.white),

            ("FONTNAME",(0,0),(-1,-1),"Helvetica-Bold"),

            ("FONTSIZE",(0,0),(-1,-1),18),

            ("ALIGN",(0,0),(-1,-1),"CENTER"),

            ("VALIGN",(0,0),(-1,-1),"MIDDLE"),

        ])

    )

    story.append(table)