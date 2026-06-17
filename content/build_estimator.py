"""
Prestige Backyard — Sport Court Cost Estimator
Generates: Prestige-Court-Cost-Estimator.xlsx
Requires:  openpyxl
"""

import os
from openpyxl import Workbook
from openpyxl.styles import (
    PatternFill, Font, Alignment, Border, Side, GradientFill
)
from openpyxl.styles.numbers import FORMAT_NUMBER_COMMA_SEPARATED1
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.page import PageMargins
from openpyxl.formatting.rule import CellIsRule
from openpyxl.chart import BarChart, Reference

OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "site-surveys", "Prestige-Court-Cost-Estimator.xlsx")

# ── Brand colours ─────────────────────────────────────────────────────────────
GREEN       = "166534"
GREEN_MID   = "16A34A"
GREEN_LIGHT = "DCFCE7"
GREEN_PALE  = "F0FDF4"
SLATE       = "1E293B"
GRAY        = "64748B"
BORDER_CLR  = "CBD5E1"
HEADER_BG   = "F8FAFC"
WHITE       = "FFFFFF"
ORANGE      = "EA580C"
RED_LIGHT   = "FEE2E2"
AMBER       = "D97706"

# ── Style helpers ──────────────────────────────────────────────────────────────
def fill(hex_color):
    return PatternFill("solid", fgColor=hex_color)

def border(style="thin", color=BORDER_CLR):
    s = Side(style=style, color=color)
    return Border(left=s, right=s, top=s, bottom=s)

def thin_bottom(color=BORDER_CLR):
    s = Side(style="thin", color=color)
    n = Side(style=None)
    return Border(bottom=s, left=n, right=n, top=n)

def font(bold=False, size=11, color=SLATE, italic=False, name="Calibri"):
    return Font(bold=bold, size=size, color=color, italic=italic, name=name)

def align(h="left", v="center", wrap=False):
    return Alignment(horizontal=h, vertical=v, wrap_text=wrap)

def set_row(ws, row, height):
    ws.row_dimensions[row].height = height

def merge_style(ws, cell_range, value, bg, fg=WHITE, bold=True, size=13,
                h_align="center", border_style=None):
    ws.merge_cells(cell_range)
    c = ws[cell_range.split(":")[0]]
    c.value = value
    c.fill = fill(bg)
    c.font = font(bold=bold, size=size, color=fg)
    c.alignment = align(h=h_align, v="center")
    if border_style:
        c.border = border_style

def style_header_row(ws, row, cols, labels, bg=GREEN, fg=WHITE, size=11):
    for col, label in zip(cols, labels):
        c = ws.cell(row=row, column=col, value=label)
        c.fill = fill(bg)
        c.font = font(bold=True, size=size, color=fg)
        c.alignment = align(h="center", v="center")
        c.border = border()

def style_data_row(ws, row, col_vals, alt=False):
    bg = HEADER_BG if alt else WHITE
    for col, val in col_vals:
        c = ws.cell(row=row, column=col, value=val)
        c.fill = fill(bg)
        c.font = font(size=10)
        c.border = border("thin")
        c.alignment = align(v="center")

def currency(ws, row, col):
    ws.cell(row=row, column=col).number_format = '"$"#,##0.00'

def pct_fmt(ws, row, col):
    ws.cell(row=row, column=col).number_format = '0.0%'

# ── Sheet 1: Quote Builder ────────────────────────────────────────────────────
def build_quote_sheet(wb):
    ws = wb.active
    ws.title = "Quote Builder"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 2
    ws.column_dimensions["B"].width = 32
    ws.column_dimensions["C"].width = 22
    ws.column_dimensions["D"].width = 14
    ws.column_dimensions["E"].width = 14
    ws.column_dimensions["F"].width = 14
    ws.column_dimensions["G"].width = 14
    ws.column_dimensions["H"].width = 2

    row = 1

    # ── Title banner ──────────────────────────────────────────────────────────
    set_row(ws, row, 10); row += 1
    ws.merge_cells(f"B{row}:G{row}")
    c = ws[f"B{row}"]
    c.value = "PRESTIGE BACKYARD"
    c.fill = fill(GREEN)
    c.font = font(bold=True, size=20, color=WHITE)
    c.alignment = align(h="center")
    set_row(ws, row, 38); row += 1

    ws.merge_cells(f"B{row}:G{row}")
    c = ws[f"B{row}"]
    c.value = "Sport Court Cost Estimator"
    c.fill = fill(GREEN_MID)
    c.font = font(bold=False, size=12, color=WHITE, italic=True)
    c.alignment = align(h="center")
    set_row(ws, row, 22); row += 1
    set_row(ws, row, 8); row += 1

    # ── Section: Client Info ──────────────────────────────────────────────────
    merge_style(ws, f"B{row}:G{row}", "CLIENT INFORMATION", GREEN, fg=WHITE, size=11)
    set_row(ws, row, 22); row += 1

    client_fields = [
        ("Client Name",         ""),
        ("Property Address",    ""),
        ("City / Zip",          ""),
        ("Phone",               ""),
        ("Email",               ""),
        ("Sales Rep",           ""),
        ("Proposal Date",       ""),
        ("Proposal #",          ""),
    ]
    for label, _ in client_fields:
        ws.cell(row=row, column=2, value=label).font = font(bold=True, size=10, color=SLATE)
        ws.cell(row=row, column=2).fill = fill(GREEN_PALE)
        ws.cell(row=row, column=2).border = border("thin")
        ws.cell(row=row, column=2).alignment = align(v="center")
        inp = ws.cell(row=row, column=3, value="")
        inp.border = border("thin")
        inp.alignment = align(v="center")
        ws.merge_cells(f"C{row}:G{row}")
        set_row(ws, row, 18)
        row += 1

    set_row(ws, row, 10); row += 1

    # ── Section: Court Configuration ─────────────────────────────────────────
    merge_style(ws, f"B{row}:G{row}", "COURT CONFIGURATION", GREEN, fg=WHITE, size=11)
    set_row(ws, row, 22); row += 1

    # Row labels and input cells
    config_labels = [
        ("Court Type",         "C", "Pickleball,Tennis,Basketball,Multi-Sport (Pickleball + Basketball),Multi-Sport (Tennis + Basketball),Futsal / Volleyball"),
        ("Number of Courts",   "C", None),
        ("Court Length (ft)",  "C", None),
        ("Court Width (ft)",   "C", None),
        ("Concrete Thickness", "C", '3.5",4",4.5",5"'),
        ("Base Depth",         "C", '4",6",8"'),
        ("Surface Type",       "C", "SportMaster ColorPlus,Laykold Masters,DecoTurf II,Plexipave"),
        ("Primary Color",      "C", "Pacific Blue,Forest Green,Slate Gray,Cardinal Red,Midnight Navy,Charcoal"),
        ("Key/Kitchen Color",  "C", "Light Blue,Cream,White,Cadet Blue"),
        ("Line Color",         "C", "White,Yellow,Black"),
    ]

    # Named reference row for config inputs (for formulas)
    config_start_row = row

    for label, col, choices in config_labels:
        lc = ws.cell(row=row, column=2, value=label)
        lc.font = font(bold=True, size=10, color=SLATE)
        lc.fill = fill(GREEN_PALE)
        lc.border = border("thin")
        lc.alignment = align(v="center")
        ic = ws.cell(row=row, column=3, value="")
        ic.border = border("thin")
        ic.alignment = align(v="center")
        ic.fill = fill(WHITE)
        ws.merge_cells(f"C{row}:G{row}")
        if choices:
            dv = DataValidation(type="list", formula1=f'"{choices}"', allow_blank=True, showDropDown=False)
            ws.add_data_validation(dv)
            dv.add(ic)
        set_row(ws, row, 18)
        row += 1

    # Calculated sq ft (length × width × courts)
    len_row  = config_start_row + 2  # Court Length row
    wid_row  = config_start_row + 3  # Court Width row
    qty_row  = config_start_row + 1  # Number of Courts row

    set_row(ws, row, 10); row += 1

    # ── Section: Add-Ons ─────────────────────────────────────────────────────
    merge_style(ws, f"B{row}:G{row}", "ADD-ONS & UPGRADES", GREEN, fg=WHITE, size=11)
    set_row(ws, row, 22); row += 1

    style_header_row(ws, row, [2,3,4,5,6,7],
        ["Add-On", "Include? (Yes/No)", "Qty / Detail", "Unit Price", "Total", "Notes"],
        bg=SLATE, size=10)
    set_row(ws, row, 20)
    addon_header_row = row
    row += 1

    addons = [
        ("Chain-Link Fencing (galvanized)",           200),
        ("Chain-Link Fencing (vinyl-coated black)",   280),
        ("LED Sport Lighting (2-pole package)",      3200),
        ("LED Sport Lighting (4-pole package)",      5800),
        ("Pickleball Net & Posts (permanent)",        480),
        ("Tennis Net & Posts (permanent)",            890),
        ("Basketball Hoop (in-ground adjustable)",    1200),
        ("Windscreen / Privacy Screen",               350),
        ("Bench Seating (per unit)",                  420),
        ("Ball Machine Storage Box",                  280),
        ("Shade Structure / Pergola",                6500),
        ("Court Perimeter Landscaping",              1800),
        ("Permit Expediting Fee",                     450),
        ("Premium Crack-Fill (existing slab only)",   680),
    ]

    addon_rows = []
    for i, (name, unit_price) in enumerate(addons):
        alt = i % 2 == 0
        bg = HEADER_BG if alt else WHITE
        c2 = ws.cell(row=row, column=2, value=name);       c2.font = font(size=10); c2.fill = fill(bg); c2.border = border("thin"); c2.alignment = align(v="center")
        c3 = ws.cell(row=row, column=3, value="No");       c3.font = font(size=10); c3.fill = fill(WHITE); c3.border = border("thin"); c3.alignment = align(h="center", v="center")
        c4 = ws.cell(row=row, column=4, value=1);          c4.font = font(size=10); c4.fill = fill(WHITE); c4.border = border("thin"); c4.alignment = align(h="center", v="center")
        c5 = ws.cell(row=row, column=5, value=unit_price); c5.font = font(size=10); c5.fill = fill(bg);    c5.border = border("thin"); c5.alignment = align(h="right", v="center"); c5.number_format = '"$"#,##0.00'
        # Total = IF(C3="Yes", D3*E3, 0)
        c6 = ws.cell(row=row, column=6)
        c6.value = f'=IF(C{row}="Yes",D{row}*E{row},0)'
        c6.font = font(size=10, bold=True); c6.fill = fill(GREEN_PALE); c6.border = border("thin"); c6.alignment = align(h="right", v="center"); c6.number_format = '"$"#,##0.00'
        c7 = ws.cell(row=row, column=7, value="");         c7.font = font(size=10, color=GRAY, italic=True); c7.fill = fill(bg); c7.border = border("thin"); c7.alignment = align(v="center")
        # Dropdown Yes/No
        dv = DataValidation(type="list", formula1='"Yes,No"', allow_blank=False)
        ws.add_data_validation(dv)
        dv.add(c3)
        set_row(ws, row, 18)
        addon_rows.append(row)
        row += 1

    addon_total_row = row
    ws.merge_cells(f"B{row}:E{row}")
    t = ws.cell(row=row, column=2, value="Add-Ons Subtotal")
    t.font = font(bold=True, size=11, color=GREEN)
    t.fill = fill(GREEN_LIGHT)
    t.border = border("thin")
    t.alignment = align(h="right", v="center")
    addon_sum = ws.cell(row=row, column=6)
    addon_sum.value = "=SUM(F{}:F{})".format(addon_rows[0], addon_rows[-1])
    addon_sum.font = font(bold=True, size=11, color=GREEN)
    addon_sum.fill = fill(GREEN_LIGHT)
    addon_sum.border = border("thin")
    addon_sum.alignment = align(h="right", v="center")
    addon_sum.number_format = '"$"#,##0.00'
    set_row(ws, row, 22); row += 1

    set_row(ws, row, 10); row += 1

    # ── Section: Pricing Summary ──────────────────────────────────────────────
    merge_style(ws, f"B{row}:G{row}", "PRICING SUMMARY", GREEN, fg=WHITE, size=11)
    set_row(ws, row, 22); row += 1

    # Base price lookup table (hidden in pricing sheet, referenced here)
    # We'll embed simple flat pricing here
    sqft_formula_row = row
    ws.merge_cells(f"B{row}:D{row}")
    ws.cell(row=row, column=2, value="Court Area (sq ft)").font = font(bold=True, size=10)
    ws.cell(row=row, column=2).fill = fill(GREEN_PALE)
    ws.cell(row=row, column=2).border = border("thin")
    ws.cell(row=row, column=2).alignment = align(v="center")
    sq = ws.cell(row=row, column=5)
    sq.value = f"=C{len_row}*C{wid_row}*IF(ISNUMBER(C{qty_row}),C{qty_row},1)"
    sq.font = font(bold=True, size=10, color=GREEN)
    sq.fill = fill(GREEN_PALE)
    sq.border = border("thin")
    sq.alignment = align(h="right", v="center")
    sq.number_format = '#,##0 "sq ft"'
    ws.merge_cells(f"E{row}:G{row}")
    set_row(ws, row, 18); row += 1

    summary_items = [
        ("Site Preparation & Excavation",  "lot",    1,     2800),
        ("Base Construction (road base)",  "lot",    1,     1800),
        ("Concrete Slab",                  "sq ft",  None,  12.50),
        ("SportMaster Surface System",     "sq ft",  None,  4.20),
        ("Finish Color Coat (2 coats)",    "sq ft",  None,  1.80),
        ("Line Striping (all sports)",     "lot",    1,     650),
        ("Equipment & Cleanup",            "lot",    1,     400),
        ("Permits & Inspections",          "lot",    1,     750),
    ]

    style_header_row(ws, row, [2,3,4,5,6,7],
        ["Line Item", "Unit", "Qty", "Unit Price", "Total", "Notes"],
        bg=SLATE, size=10)
    set_row(ws, row, 20)
    row += 1

    summary_data_rows = []
    for i, (desc, unit, qty, unit_p) in enumerate(summary_items):
        alt = i % 2 == 0
        bg = HEADER_BG if alt else WHITE
        ws.cell(row=row, column=2, value=desc).font = font(size=10); ws.cell(row=row, column=2).fill = fill(bg); ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).alignment = align(v="center")
        ws.cell(row=row, column=3, value=unit).font = font(size=10); ws.cell(row=row, column=3).fill = fill(bg); ws.cell(row=row, column=3).border = border("thin"); ws.cell(row=row, column=3).alignment = align(h="center", v="center")
        # Qty: for per-sq-ft items, reference the calc cell
        qc = ws.cell(row=row, column=4)
        if qty is None:
            qc.value = f"=E{sqft_formula_row}"
        else:
            qc.value = qty
        qc.font = font(size=10); qc.fill = fill(bg); qc.border = border("thin"); qc.alignment = align(h="center", v="center")
        # Unit price (editable)
        up = ws.cell(row=row, column=5, value=unit_p)
        up.font = font(size=10); up.fill = fill(WHITE); up.border = border("thin"); up.alignment = align(h="right", v="center"); up.number_format = '"$"#,##0.00'
        # Total
        tc = ws.cell(row=row, column=6)
        tc.value = f"=D{row}*E{row}"
        tc.font = font(size=10, bold=True); tc.fill = fill(GREEN_PALE); tc.border = border("thin"); tc.alignment = align(h="right", v="center"); tc.number_format = '"$"#,##0.00'
        ws.cell(row=row, column=7, value="").border = border("thin")
        set_row(ws, row, 18)
        summary_data_rows.append(row)
        row += 1

    # Base subtotal
    base_subtotal_row = row
    ws.merge_cells(f"B{row}:E{row}")
    ws.cell(row=row, column=2, value="Base Work Subtotal").font = font(bold=True, size=10, color=SLATE)
    ws.cell(row=row, column=2).fill = fill(HEADER_BG); ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).alignment = align(h="right", v="center")
    base_sub = ws.cell(row=row, column=6)
    base_sub.value = "=SUM(F{}:F{})".format(summary_data_rows[0], summary_data_rows[-1])
    base_sub.font = font(bold=True, size=10); base_sub.fill = fill(HEADER_BG); base_sub.border = border("thin"); base_sub.alignment = align(h="right", v="center"); base_sub.number_format = '"$"#,##0.00'
    ws.cell(row=row, column=7).fill = fill(HEADER_BG); ws.cell(row=row, column=7).border = border("thin")
    set_row(ws, row, 20); row += 1

    # Add-ons total (reference from above)
    ws.merge_cells(f"B{row}:E{row}")
    ws.cell(row=row, column=2, value="Add-Ons Total").font = font(bold=True, size=10, color=SLATE)
    ws.cell(row=row, column=2).fill = fill(HEADER_BG); ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).alignment = align(h="right", v="center")
    ao = ws.cell(row=row, column=6)
    ao.value = f"=F{addon_total_row}"
    ao.font = font(bold=True, size=10); ao.fill = fill(HEADER_BG); ao.border = border("thin"); ao.alignment = align(h="right", v="center"); ao.number_format = '"$"#,##0.00'
    ws.cell(row=row, column=7).fill = fill(HEADER_BG); ws.cell(row=row, column=7).border = border("thin")
    set_row(ws, row, 20); row += 1

    # Subtotal
    subtotal_row = row
    ws.merge_cells(f"B{row}:E{row}")
    ws.cell(row=row, column=2, value="Subtotal").font = font(bold=True, size=11, color=SLATE)
    ws.cell(row=row, column=2).fill = fill(HEADER_BG); ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).alignment = align(h="right", v="center")
    sub = ws.cell(row=row, column=6)
    sub.value = f"=F{base_subtotal_row}+F{subtotal_row-1}"
    sub.font = font(bold=True, size=11); sub.fill = fill(HEADER_BG); sub.border = border("thin"); sub.alignment = align(h="right", v="center"); sub.number_format = '"$"#,##0.00'
    ws.cell(row=row, column=7).fill = fill(HEADER_BG); ws.cell(row=row, column=7).border = border("thin")
    set_row(ws, row, 20); row += 1

    # Discount
    discount_row = row
    ws.merge_cells(f"B{row}:C{row}")
    ws.cell(row=row, column=2, value="Discount (%)").font = font(bold=True, size=10, color=GRAY)
    ws.cell(row=row, column=2).fill = fill(WHITE); ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).alignment = align(h="right", v="center")
    disc_pct = ws.cell(row=row, column=4, value=0.00)
    disc_pct.font = font(bold=True, size=10, color=AMBER); disc_pct.fill = fill(WHITE); disc_pct.border = border("thin"); disc_pct.alignment = align(h="center", v="center"); disc_pct.number_format = '0.0%'
    disc_val = ws.cell(row=row, column=6)
    disc_val.value = f"=-D{row}*F{subtotal_row}"
    disc_val.font = font(bold=True, size=10, color=AMBER); disc_val.fill = fill(WHITE); disc_val.border = border("thin"); disc_val.alignment = align(h="right", v="center"); disc_val.number_format = '"$"#,##0.00'
    ws.merge_cells(f"E{row}:E{row}"); ws.cell(row=row, column=5).border = border("thin")
    ws.cell(row=row, column=7).border = border("thin")
    set_row(ws, row, 18); row += 1

    # Grand total
    grand_row = row
    ws.merge_cells(f"B{row}:E{row}")
    gt_label = ws.cell(row=row, column=2, value="TOTAL INVESTMENT")
    gt_label.font = font(bold=True, size=14, color=WHITE)
    gt_label.fill = fill(GREEN); gt_label.border = border("medium", GREEN); gt_label.alignment = align(h="right", v="center")
    gt_val = ws.cell(row=row, column=6)
    gt_val.value = f"=F{subtotal_row}+F{discount_row}"
    gt_val.font = font(bold=True, size=14, color=WHITE); gt_val.fill = fill(GREEN); gt_val.border = border("medium", GREEN); gt_val.alignment = align(h="right", v="center"); gt_val.number_format = '"$"#,##0.00'
    ws.merge_cells(f"G{row}:G{row}")
    ws.cell(row=row, column=7).fill = fill(GREEN); ws.cell(row=row, column=7).border = border("medium", GREEN)
    set_row(ws, row, 30); row += 1

    set_row(ws, row, 10); row += 1

    # ── Section: Profit Margin Calculator ─────────────────────────────────────
    merge_style(ws, f"B{row}:G{row}", "MARGIN CALCULATOR  (internal — not for client)", SLATE, fg=WHITE, size=10)
    set_row(ws, row, 20); row += 1

    margin_items = [
        ("Materials estimate (40% of base)",   f"=F{base_subtotal_row}*0.40"),
        ("Labour estimate (35% of base)",       f"=F{base_subtotal_row}*0.35"),
        ("Equipment & overhead (10%)",          f"=F{base_subtotal_row}*0.10"),
        ("Estimated COGS",                      f"=F{row+2}+F{row+3}+F{row+4}" if False else None),
        ("Gross Profit",                        None),
        ("Gross Margin %",                      None),
    ]

    cogs_rows = []
    for i, (label, formula) in enumerate(margin_items[:3]):
        ws.cell(row=row, column=2, value=label).font = font(size=10, color=GRAY)
        ws.cell(row=row, column=2).border = thin_bottom(); ws.cell(row=row, column=2).alignment = align(v="center")
        vc = ws.cell(row=row, column=6)
        vc.value = formula; vc.font = font(size=10, color=GRAY); vc.border = thin_bottom(); vc.alignment = align(h="right", v="center"); vc.number_format = '"$"#,##0.00'
        cogs_rows.append(row); set_row(ws, row, 16); row += 1

    # COGS total
    cogs_row = row
    ws.cell(row=row, column=2, value="Estimated Total COGS").font = font(bold=True, size=10)
    ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).alignment = align(v="center"); ws.cell(row=row, column=2).fill = fill(HEADER_BG)
    cogs_val = ws.cell(row=row, column=6)
    cogs_val.value = f"=SUM(F{cogs_rows[0]}:F{cogs_rows[-1]})"
    cogs_val.font = font(bold=True, size=10); cogs_val.border = border("thin"); cogs_val.alignment = align(h="right", v="center"); cogs_val.fill = fill(HEADER_BG); cogs_val.number_format = '"$"#,##0.00'
    set_row(ws, row, 18); row += 1

    # Gross profit
    gp_row = row
    ws.cell(row=row, column=2, value="Gross Profit").font = font(bold=True, size=10, color=GREEN)
    ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).fill = fill(GREEN_PALE); ws.cell(row=row, column=2).alignment = align(v="center")
    gp_val = ws.cell(row=row, column=6)
    gp_val.value = f"=F{grand_row}-F{cogs_row}"
    gp_val.font = font(bold=True, size=10, color=GREEN); gp_val.border = border("thin"); gp_val.fill = fill(GREEN_PALE); gp_val.alignment = align(h="right", v="center"); gp_val.number_format = '"$"#,##0.00'
    set_row(ws, row, 18); row += 1

    # Gross margin %
    ws.cell(row=row, column=2, value="Gross Margin %").font = font(bold=True, size=10, color=GREEN)
    ws.cell(row=row, column=2).border = border("thin"); ws.cell(row=row, column=2).fill = fill(GREEN_PALE); ws.cell(row=row, column=2).alignment = align(v="center")
    gm_val = ws.cell(row=row, column=6)
    gm_val.value = f"=IF(F{grand_row}>0,F{gp_row}/F{grand_row},0)"
    gm_val.font = font(bold=True, size=10, color=GREEN); gm_val.border = border("thin"); gm_val.fill = fill(GREEN_PALE); gm_val.alignment = align(h="right", v="center"); gm_val.number_format = '0.0%'
    set_row(ws, row, 18); row += 1

    set_row(ws, row, 10); row += 1

    # ── Footer note ───────────────────────────────────────────────────────────
    ws.merge_cells(f"B{row}:G{row}")
    fn = ws.cell(row=row, column=2, value="Prestige Backyard  •  (602) 555-0000  •  info@prestigebackyard.com  •  For internal use only. Prices subject to final site survey.")
    fn.font = font(size=9, color=GRAY, italic=True); fn.alignment = align(h="center", v="center")
    set_row(ws, row, 18)

    # Freeze panes below header
    ws.freeze_panes = "B5"


# ── Sheet 2: Price Reference ──────────────────────────────────────────────────
def build_price_sheet(wb):
    ws = wb.create_sheet("Price Reference")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 2
    ws.column_dimensions["B"].width = 40
    ws.column_dimensions["C"].width = 18
    ws.column_dimensions["D"].width = 18
    ws.column_dimensions["E"].width = 18
    ws.column_dimensions["F"].width = 2

    row = 1
    set_row(ws, row, 10); row += 1
    ws.merge_cells(f"B{row}:E{row}")
    c = ws[f"B{row}"]; c.value = "PRICE REFERENCE  —  Prestige Backyard"
    c.fill = fill(GREEN); c.font = font(bold=True, size=14, color=WHITE); c.alignment = align(h="center")
    set_row(ws, row, 30); row += 1
    ws.merge_cells(f"B{row}:E{row}")
    ws.cell(row=row, column=2, value="Master pricing for bid preparation. Update quarterly.").font = font(italic=True, size=10, color=GRAY)
    ws.cell(row=row, column=2).alignment = align(h="center"); set_row(ws, row, 18); row += 1
    set_row(ws, row, 10); row += 1

    sections = [
        ("BASE WORK — PER LOT", [
            ("Site Preparation (standard backyard)",  "lot",   "$1,800",  "$2,800"),
            ("Site Preparation (difficult access)",   "lot",   "$2,500",  "$3,800"),
            ("Base Construction (4\" road base)",    "lot",   "$1,200",  "$2,000"),
            ("Base Construction (6\" road base)",    "lot",   "$1,600",  "$2,600"),
            ("Permits & Inspections",                 "lot",   "$400",    "$900"),
        ]),
        ("CONCRETE — PER SQ FT", [
            ("3.5\" slab (standard)",                "sq ft", "$10.50",  "$12.50"),
            ("4\" slab (reinforced)",                "sq ft", "$12.50",  "$14.50"),
            ("4.5\" slab (heavy use)",               "sq ft", "$14.50",  "$17.00"),
            ("5\" slab (commercial)",                "sq ft", "$16.00",  "$19.50"),
        ]),
        ("SURFACING — PER SQ FT", [
            ("SportMaster ColorPlus (base coats)",   "sq ft", "$3.80",   "$4.60"),
            ("Finish color coat × 2",                "sq ft", "$1.40",   "$2.00"),
            ("Laykold Masters premium system",        "sq ft", "$5.20",   "$6.80"),
            ("Line striping (per sport, per court)",  "sport", "$200",    "$450"),
        ]),
        ("FENCING — PER LINEAR FT", [
            ("Chain-link, galvanized, 10 ft height", "lin ft","$18",     "$28"),
            ("Chain-link, black vinyl-coated",        "lin ft","$24",     "$38"),
            ("Windscreen / privacy screen",           "lin ft","$6",      "$12"),
        ]),
        ("LIGHTING — PER FIXTURE", [
            ("LED sport light, 400W, pole mount",    "fixture","$1,200", "$1,800"),
            ("Pole (25 ft galvanized steel)",         "pole",  "$800",   "$1,200"),
            ("Electrical rough-in (per pole)",        "pole",  "$400",   "$700"),
        ]),
        ("ACCESSORIES — EACH", [
            ("Pickleball net & posts, permanent",    "set",   "$380",   "$520"),
            ("Tennis net & posts, permanent",         "set",   "$750",   "$1,050"),
            ("Basketball hoop, in-ground adjustable","unit",  "$950",   "$1,450"),
            ("Bench seating, powder-coated steel",   "unit",  "$380",   "$520"),
            ("Shade structure / pergola (basic)",     "unit",  "$5,500", "$8,000"),
        ]),
    ]

    for section_title, items in sections:
        ws.merge_cells(f"B{row}:E{row}")
        ws.cell(row=row, column=2, value=section_title).font = font(bold=True, size=11, color=WHITE)
        ws.cell(row=row, column=2).fill = fill(GREEN)
        ws.cell(row=row, column=2).alignment = align(h="left")
        set_row(ws, row, 22); row += 1

        style_header_row(ws, row, [2,3,4,5], ["Item", "Unit", "Min Price", "Max Price"], bg=SLATE, size=10)
        set_row(ws, row, 18); row += 1

        for i, (desc, unit, lo, hi) in enumerate(items):
            alt = i % 2 == 0
            bg = HEADER_BG if alt else WHITE
            for col, val in [(2, desc), (3, unit), (4, lo), (5, hi)]:
                c = ws.cell(row=row, column=col, value=val)
                c.font = font(size=10); c.fill = fill(bg); c.border = border("thin")
                c.alignment = align(v="center", h="right" if col >= 4 else "left")
            set_row(ws, row, 16)
            row += 1

        set_row(ws, row, 8); row += 1


# ── Sheet 3: Print Summary ────────────────────────────────────────────────────
def build_summary_sheet(wb):
    ws = wb.create_sheet("Print Summary")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 2
    ws.column_dimensions["B"].width = 36
    ws.column_dimensions["C"].width = 26
    ws.column_dimensions["D"].width = 2

    ws.page_setup.orientation = "portrait"
    ws.page_setup.paperSize = 9   # Letter
    ws.page_setup.fitToPage = True
    ws.page_margins = PageMargins(left=0.6, right=0.6, top=0.7, bottom=0.7, header=0.3, footer=0.3)

    row = 1
    set_row(ws, row, 10); row += 1

    ws.merge_cells(f"B{row}:C{row}")
    c = ws[f"B{row}"]; c.value = "PRESTIGE BACKYARD"
    c.fill = fill(GREEN); c.font = font(bold=True, size=18, color=WHITE); c.alignment = align(h="center")
    set_row(ws, row, 34); row += 1

    ws.merge_cells(f"B{row}:C{row}")
    c = ws[f"B{row}"]; c.value = "Sport Court Installation — Project Summary"
    c.fill = fill(GREEN_MID); c.font = font(italic=True, size=11, color=WHITE); c.alignment = align(h="center")
    set_row(ws, row, 20); row += 1
    set_row(ws, row, 12); row += 1

    ref_items = [
        ("Client Name",     "='Quote Builder'!C5"),
        ("Property Address","='Quote Builder'!C6"),
        ("Court Type",      f"='Quote Builder'!C{13}"),
        ("Number of Courts",f"='Quote Builder'!C{14}"),
        ("Dimensions",      f"='Quote Builder'!C{15}&\" ft × \"&'Quote Builder'!C{16}&\" ft\""),
        ("Surface Type",    f"='Quote Builder'!C{19}"),
        ("Primary Color",   f"='Quote Builder'!C{20}"),
    ]

    for label, formula in ref_items:
        ws.cell(row=row, column=2, value=label).font = font(bold=True, size=10)
        ws.cell(row=row, column=2).fill = fill(GREEN_PALE)
        ws.cell(row=row, column=2).border = border("thin")
        ws.cell(row=row, column=2).alignment = align(v="center")
        vc = ws.cell(row=row, column=3)
        try:
            vc.value = formula
        except Exception:
            vc.value = ""
        vc.font = font(size=10)
        vc.border = border("thin")
        vc.alignment = align(v="center")
        set_row(ws, row, 18)
        row += 1

    set_row(ws, row, 12); row += 1

    ws.merge_cells(f"B{row}:C{row}")
    ws.cell(row=row, column=2, value="Refer to Quote Builder sheet for full pricing detail.").font = font(italic=True, size=10, color=GRAY)
    ws.cell(row=row, column=2).alignment = align(h="center")
    set_row(ws, row, 18); row += 1

    ws.merge_cells(f"B{row}:C{row}")
    ws.cell(row=row, column=2, value="(602) 555-0000  •  info@prestigebackyard.com  •  prestigebackyard.com").font = font(size=9, color=GRAY, italic=True)
    ws.cell(row=row, column=2).alignment = align(h="center")


# ── Main ──────────────────────────────────────────────────────────────────────
def main():
    wb = Workbook()
    build_quote_sheet(wb)
    build_price_sheet(wb)
    build_summary_sheet(wb)
    wb.save(OUT_PATH)
    print(f"XLSX written: {OUT_PATH}")

if __name__ == "__main__":
    main()
