from reportlab.platypus import (
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

from reportlab.lib import colors
from reportlab.lib.units import inch
from datetime import datetime

from reports.styles import TITLE, SUBTITLE, BODY


def build_cover(story, scan_data):

    summary = scan_data["summary"]
    host = scan_data["hosts"][0]

    risk = summary["risk_score"]
    # ==========================================
    # Report Information
    # ==========================================

    now = datetime.now()

    report_id = f"IOSD-{now.strftime('%Y%m%d-%H%M%S')}"
    scan_mode = "Full Scan (-A)"
    generated = now.strftime("%d %B %Y, %I:%M:%S %p")

    if risk >= 80:
        risk_text = "CRITICAL"
        risk_color = colors.HexColor("#DC2626")

    elif risk >= 60:
        risk_text = "HIGH"
        risk_color = colors.HexColor("#EA580C")

    elif risk >= 30:
        risk_text = "MEDIUM"
        risk_color = colors.HexColor("#EAB308")

    else:
        risk_text = "LOW"
        risk_color = colors.HexColor("#22C55E")

    # ==================================================
    # TOP SPACE
    # ==================================================

    story.append(Spacer(1, 0.45 * inch))

    # ==================================================
    # PROJECT NAME
    # ==================================================

    story.append(
        Paragraph(
            "<para align='center'><font color='#06B6D4' size='18'><b>INTERACTIVE OFFENSIVE SECURITY DASHBOARD</b></font></para>",
            BODY,
        )
    )

    story.append(Spacer(1, 0.18 * inch))

    story.append(
        Paragraph(
            "<para align='center'><font size='28'><b>Security Assessment Report</b></font></para>",
            TITLE,
        )
    )

    story.append(Spacer(1, 0.12 * inch))

    story.append(
        Paragraph(
            "<para align='center'><font color='#64748B' size='13'>Professional Network Security Assessment</font></para>",
            SUBTITLE,
        )
    )

    story.append(Spacer(1, 0.55 * inch))

    # ==================================================
    # INFORMATION TABLE
    # ==================================================

    info = [

        ["Target Host", host["ip"]],

        ["Operating System", host["os"]],

        ["Risk Score", f"{risk}%"],

        ["Risk Level", risk_text],

        ["Active Hosts", summary["active_hosts"]],

        ["Open Ports", summary["open_ports"]],

        ["Critical Services", summary["critical_services"]],

    ]

    table = Table(
        info,
        colWidths=[190, 240],
    )

    table.setStyle(

        TableStyle([

            ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#0F172A")),

            ("TEXTCOLOR", (0, 0), (0, -1), colors.white),

            ("BACKGROUND", (1, 0), (1, -1), colors.white),

            ("GRID", (0, 0), (-1, -1), 0.6, colors.HexColor("#CBD5E1")),

            ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),

            ("FONTSIZE", (0, 0), (-1, -1), 12),

            ("BOTTOMPADDING", (0, 0), (-1, -1), 12),

            ("TOPPADDING", (0, 0), (-1, -1), 12),

            ("ALIGN", (1, 0), (1, -1), "CENTER"),

        ])

    )

    story.append(table)

    story.append(Spacer(1, 0.55 * inch))

    # ==================================================
    # RISK BADGE
    # ==================================================

    badge = Table(
        [[f"OVERALL RISK : {risk_text} ({risk}%)"]],
        colWidths=[430],
        rowHeights=[42],
    )

    badge.setStyle(

        TableStyle([

            ("BACKGROUND", (0, 0), (-1, -1), risk_color),

            ("TEXTCOLOR", (0, 0), (-1, -1), colors.white),

            ("ALIGN", (0, 0), (-1, -1), "CENTER"),

            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

            ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),

            ("FONTSIZE", (0, 0), (-1, -1), 16),

        ])

    )

    story.append(badge)

    story.append(Spacer(1, 0.8 * inch))

    # ==================================================
    # PREPARED BY
    # ==================================================

    story.append(
        Paragraph(
            "<para align='center'><font size='20' color='#06B6D4'><b>Prepared By</b></font></para>",
            BODY,
        )
    )

    story.append(Spacer(1, 0.18 * inch))

    story.append(
        Paragraph(
            "<para align='center'><font size='14'><b>Vivek K S</b></font></para>",
            BODY,
        )
    )

    story.append(Spacer(1, 0.05 * inch))

    story.append(
        Paragraph(
            "<para align='center'><font color='#475569'>Master of Computer Applications (Cyber Security)</font></para>",
            BODY,
        )
    )

    story.append(Spacer(1, 0.55 * inch))

    footer = Table(
        [["Interactive Offensive Security Dashboard"]],
        colWidths=[430],
        rowHeights=[30],
    )

    footer.setStyle(

        TableStyle([

            ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#0F172A")),

            ("TEXTCOLOR", (0, 0), (-1, -1), colors.white),

            ("ALIGN", (0, 0), (-1, -1), "CENTER"),

            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

            ("FONTNAME", (0, 0), (-1, -1), "Helvetica-Bold"),

        ])

    )