from reportlab.platypus import (
    SimpleDocTemplate,
    PageBreak,
)

from reports.cover_page import build_cover
from reports.summary_page import build_summary
from reports.host_page import build_hosts
from reports.ports_page import build_ports
from reports.vulnerability_page import build_vulnerabilities
from reports.recommendation_page import build_recommendations
from reports.charts import generate_charts
from reports.charts_page import build_charts
from reports.header_footer import add_header_footer


def generate_report(scan_data, filename):
    """
    Generate Professional Security Assessment Report
    """

    # --------------------------------------------
    # Generate charts before building PDF
    # --------------------------------------------
    generate_charts(scan_data)

    # --------------------------------------------
    # PDF Configuration
    # --------------------------------------------
    doc = SimpleDocTemplate(
        filename,
        leftMargin=40,
        rightMargin=40,
        topMargin=55,
        bottomMargin=45,
    )

    story = []

    # ==========================================================
    # PAGE 1 - COVER PAGE
    # ==========================================================

    build_cover(
        story,
        scan_data,
    )

    story.append(PageBreak())

    # ==========================================================
    # PAGE 2 - EXECUTIVE SUMMARY
    # ==========================================================

    build_summary(
        story,
        scan_data,
    )

    story.append(PageBreak())

    # ==========================================================
    # PAGE 3 - HOST INVENTORY
    # ==========================================================

    build_hosts(
        story,
        scan_data,
    )

    story.append(PageBreak())

    # ==========================================================
    # PAGE 4 - OPEN PORT ANALYSIS
    # ==========================================================

    build_ports(
        story,
        scan_data,
    )

    story.append(PageBreak())

    # ==========================================================
    # PAGE 5 - VULNERABILITY ASSESSMENT
    # ==========================================================

    build_vulnerabilities(
        story,
        scan_data,
    )

    story.append(PageBreak())

    # ==========================================================
    # PAGE 6 - SECURITY RECOMMENDATIONS
    # ==========================================================

    build_recommendations(
        story,
        scan_data,
    )

    story.append(PageBreak())

    # ==========================================================
    # PAGE 7 - CHARTS & ANALYTICS
    # ==========================================================

    build_charts(
        story,
        scan_data,
    )

    # ==========================================================
    # BUILD PDF
    # ==========================================================

    doc.build(
        story,
        onFirstPage=add_header_footer,
        onLaterPages=add_header_footer,
    )