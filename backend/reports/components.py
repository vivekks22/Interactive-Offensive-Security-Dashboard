from reportlab.platypus import Table, TableStyle
from reportlab.lib import colors

from reports.styles import ACCENT


def stat_card(title, value):

    table = Table(
        [
            [title],
            [str(value)]
        ],
        colWidths=170,
        rowHeights=[30,50]
    )

    table.setStyle(
        TableStyle(
            [

                ("BACKGROUND",(0,0),(-1,-1),colors.white),

                ("BOX",(0,0),(-1,-1),1,ACCENT),

                ("BACKGROUND",(0,0),(-1,0),ACCENT),

                ("TEXTCOLOR",(0,0),(-1,0),colors.white),

                ("TEXTCOLOR",(0,1),(-1,1),colors.black),

                ("FONTNAME",(0,0),(-1,0),"Helvetica-Bold"),

                ("FONTNAME",(0,1),(-1,1),"Helvetica-Bold"),

                ("FONTSIZE",(0,1),(-1,1),24),

                ("ALIGN",(0,0),(-1,-1),"CENTER"),

                ("VALIGN",(0,0),(-1,-1),"MIDDLE"),

            ]
        )
    )

    return table