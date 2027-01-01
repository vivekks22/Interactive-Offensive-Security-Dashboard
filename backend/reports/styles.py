from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.enums import TA_CENTER, TA_LEFT

styles = getSampleStyleSheet()

# ----------------------------------
# Dashboard Colors
# ----------------------------------

PRIMARY = colors.HexColor("#0F172A")
SECONDARY = colors.HexColor("#1E293B")
ACCENT = colors.HexColor("#06B6D4")

SUCCESS = colors.HexColor("#22C55E")
WARNING = colors.HexColor("#F59E0B")
DANGER = colors.HexColor("#EF4444")
INFO = colors.HexColor("#3B82F6")

LIGHT = colors.HexColor("#F8FAFC")
GREY = colors.HexColor("#64748B")

# ----------------------------------
# Title
# ----------------------------------

TITLE = ParagraphStyle(
    "TITLE",
    parent=styles["Heading1"],
    fontName="Helvetica-Bold",
    fontSize=28,
    leading=36,
    textColor=PRIMARY,
    alignment=TA_CENTER,
)

# ----------------------------------
# Subtitle
# ----------------------------------

SUBTITLE = ParagraphStyle(
    "SUBTITLE",
    parent=styles["Heading2"],
    fontName="Helvetica",
    fontSize=18,
    leading=24,
    textColor=ACCENT,
    alignment=TA_CENTER,
)

# ----------------------------------
# Section Heading
# ----------------------------------

SECTION = ParagraphStyle(
    "SECTION",
    parent=styles["Heading2"],
    fontName="Helvetica-Bold",
    fontSize=18,
    leading=22,
    textColor=PRIMARY,
    alignment=TA_LEFT,
)

# ----------------------------------
# Body
# ----------------------------------

BODY = ParagraphStyle(
    "BODY",
    parent=styles["BodyText"],
    fontName="Helvetica",
    fontSize=11,
    leading=20,
    textColor=PRIMARY,
)

# ----------------------------------
# Small
# ----------------------------------

SMALL = ParagraphStyle(
    "SMALL",
    parent=styles["BodyText"],
    fontName="Helvetica",
    fontSize=9,
    leading=12,
    textColor=GREY,
)

# ----------------------------------
# Card Title
# ----------------------------------

CARD_TITLE = ParagraphStyle(
    "CARD_TITLE",
    parent=styles["Heading3"],
    fontName="Helvetica-Bold",
    fontSize=12,
    textColor=PRIMARY,
)

# ----------------------------------
# Card Value
# ----------------------------------

CARD_VALUE = ParagraphStyle(
    "CARD_VALUE",
    parent=styles["Heading1"],
    fontName="Helvetica-Bold",
    fontSize=22,
    textColor=ACCENT,
)