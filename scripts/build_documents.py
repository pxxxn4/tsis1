#!/usr/bin/env python3
"""Build evidence-driven TSIS PDFs and simple report figures.

Run with the project virtual environment after `pip install reportlab pillow`.
No deployment/manual evidence is inferred: absent external evidence stays PENDING.
"""
from __future__ import annotations

import html
import json
import re
import textwrap
from datetime import datetime, timezone
from pathlib import Path

from PIL import Image as PILImage, ImageDraw, ImageFont
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Image, LongTable, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle,
    XPreformatted,
)

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
RESULTS = ROOT / "test-results"
FONT_DIR = Path("/System/Library/Fonts/Supplemental")
REGULAR = FONT_DIR / "Verdana.ttf"
BOLD = FONT_DIR / "Verdana Bold.ttf"
ITALIC = FONT_DIR / "Verdana Italic.ttf"
BOLD_ITALIC = FONT_DIR / "Verdana Bold Italic.ttf"
MONO = FONT_DIR / "Andale Mono.ttf"
PAGE_WIDTH, PAGE_HEIGHT = A4
LEFT = RIGHT = 15 * mm
TOP = 18 * mm
BOTTOM = 16 * mm
AVAILABLE = PAGE_WIDTH - LEFT - RIGHT

pdfmetrics.registerFont(TTFont("Body", str(REGULAR)))
pdfmetrics.registerFont(TTFont("Body-Bold", str(BOLD)))
pdfmetrics.registerFont(TTFont("Body-Italic", str(ITALIC)))
pdfmetrics.registerFont(TTFont("Body-BoldItalic", str(BOLD_ITALIC)))
pdfmetrics.registerFont(TTFont("Mono", str(MONO)))
pdfmetrics.registerFontFamily("Body", normal="Body", bold="Body-Bold", italic="Body-Italic", boldItalic="Body-BoldItalic")

PALETTE = {
    "ink": colors.HexColor("#132018"),
    "muted": colors.HexColor("#4c5b52"),
    "accent": colors.HexColor("#315a17"),
    "line": colors.HexColor("#c7d0c9"),
    "soft": colors.HexColor("#f0f4ef"),
    "code": colors.HexColor("#f4f5f3"),
}


def styles():
    base = getSampleStyleSheet()
    return {
        "body": ParagraphStyle("BodyCustom", parent=base["BodyText"], fontName="Body", fontSize=8.7, leading=12.3, textColor=PALETTE["ink"], spaceAfter=7, splitLongWords=True),
        "title": ParagraphStyle("TitleCustom", parent=base["Title"], fontName="Body-Bold", fontSize=25, leading=30, alignment=TA_LEFT, textColor=PALETTE["ink"], spaceAfter=15),
        "h1": ParagraphStyle("H1Custom", parent=base["Heading1"], fontName="Body-Bold", fontSize=18, leading=22, textColor=PALETTE["ink"], spaceBefore=10, spaceAfter=10, keepWithNext=True),
        "h2": ParagraphStyle("H2Custom", parent=base["Heading2"], fontName="Body-Bold", fontSize=13.5, leading=17, textColor=PALETTE["accent"], spaceBefore=12, spaceAfter=7, keepWithNext=True),
        "h3": ParagraphStyle("H3Custom", parent=base["Heading3"], fontName="Body-Bold", fontSize=10.5, leading=14, textColor=PALETTE["ink"], spaceBefore=10, spaceAfter=6, keepWithNext=True),
        "h4": ParagraphStyle("H4Custom", parent=base["Heading4"], fontName="Body-Bold", fontSize=9.2, leading=12, textColor=PALETTE["ink"], spaceBefore=8, spaceAfter=5, keepWithNext=True),
        "bullet": ParagraphStyle("BulletCustom", fontName="Body", fontSize=8.7, leading=12.3, leftIndent=13, firstLineIndent=-8, bulletIndent=3, textColor=PALETTE["ink"], spaceAfter=4),
        "quote": ParagraphStyle("QuoteCustom", fontName="Body-Bold", fontSize=9, leading=13, leftIndent=12, rightIndent=12, textColor=PALETTE["accent"], backColor=PALETTE["soft"], borderPadding=10, spaceAfter=10),
        "code": ParagraphStyle("CodeCustom", fontName="Mono", fontSize=6.2, leading=8.2, textColor=colors.HexColor("#26332a"), backColor=PALETTE["code"], borderPadding=7, spaceAfter=8, splitLongWords=True),
        "caption": ParagraphStyle("CaptionCustom", fontName="Body-Italic", fontSize=7.5, leading=10, alignment=TA_CENTER, textColor=PALETTE["muted"], spaceAfter=9),
        "table": ParagraphStyle("TableCustom", fontName="Body", fontSize=6.4, leading=8.3, textColor=PALETTE["ink"], splitLongWords=True),
        "table_head": ParagraphStyle("TableHeadCustom", fontName="Body-Bold", fontSize=6.5, leading=8.4, textColor=colors.white, splitLongWords=True),
    }

STYLES = styles()


def inline(value: str) -> str:
    code_spans = []
    def hold_code(match):
        code_spans.append(match.group(1))
        return f"__CODE_SPAN_{len(code_spans) - 1}__"
    value = re.sub(r"`([^`]+)`", hold_code, value.strip())
    value = html.escape(value)
    value = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", value)
    value = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<i>\1</i>", value)
    for index, code in enumerate(code_spans):
        value = value.replace(f"__CODE_SPAN_{index}__", f'<font name="Mono" size="7">{html.escape(code)}</font>')
    value = value.replace("  ", " ")
    return value


def footer(canvas, doc, title):
    canvas.saveState()
    canvas.setStrokeColor(PALETTE["line"])
    canvas.setLineWidth(0.4)
    canvas.line(LEFT, 12 * mm, PAGE_WIDTH - RIGHT, 12 * mm)
    canvas.setFont("Body", 6.5)
    canvas.setFillColor(PALETTE["muted"])
    canvas.drawString(LEFT, 8 * mm, f"{title}  |  Kuanysh Yessimkhan  |  24B031025")
    canvas.drawRightString(PAGE_WIDTH - RIGHT, 8 * mm, f"Page {doc.page}")
    if doc.page > 1:
        canvas.drawString(LEFT, PAGE_HEIGHT - 9 * mm, "SOFTWARE ENGINEERING — TSIS #01")
        canvas.drawRightString(PAGE_WIDTH - RIGHT, PAGE_HEIGHT - 9 * mm, "06 DEC 2026")
    canvas.restoreState()


def column_widths(rows: list[list[str]]) -> list[float]:
    count = len(rows[0])
    ratios = {
        1: [1], 2: [0.28, 0.72], 3: [0.18, 0.39, 0.43],
        4: [0.16, 0.25, 0.32, 0.27], 5: [0.13, 0.10, 0.32, 0.29, 0.16],
        6: [0.12, 0.16, 0.22, 0.20, 0.15, 0.15],
    }.get(count, [1 / count] * count)
    return [AVAILABLE * ratio for ratio in ratios]


def table_flow(rows: list[list[str]]):
    if not rows:
        return Spacer(1, 1)
    cooked = [[Paragraph(inline(cell), STYLES["table_head" if i == 0 else "table"]) for cell in row] for i, row in enumerate(rows)]
    table = LongTable(cooked, colWidths=column_widths(rows), repeatRows=1, hAlign="LEFT", splitByRow=1)
    table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PALETTE["ink"]),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("GRID", (0, 0), (-1, -1), 0.35, PALETTE["line"]),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, PALETTE["soft"]]),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]))
    return table


def image_flow(relative: str, caption: str):
    path = ROOT / relative
    if not path.exists():
        return Paragraph(f"[Image missing: {html.escape(relative)}]", STYLES["quote"])
    with PILImage.open(path) as source:
        width, height = source.size
    max_height = 165 * mm if "mobile" in path.stem else 145 * mm
    scale = min(AVAILABLE / width, max_height / height)
    image = Image(str(path), width=width * scale, height=height * scale)
    image.hAlign = "CENTER"
    return [Spacer(1, 5), image, Paragraph(inline(caption), STYLES["caption"])]


def markdown_flow(text: str):
    lines = text.replace("\r\n", "\n").split("\n")
    flow, paragraph, index = [], [], 0
    seen_first_title = False

    def flush_paragraph():
        nonlocal paragraph
        if paragraph:
            joined = "\n".join(paragraph).strip()
            if joined:
                pieces = [inline(part) for part in re.split(r" {2,}\n", joined)]
                flow.append(Paragraph("<br/>".join(pieces), STYLES["body"]))
            paragraph = []

    while index < len(lines):
        line = lines[index]
        stripped = line.strip()
        if stripped == "\\pagebreak":
            flush_paragraph(); flow.append(PageBreak()); index += 1; continue
        if stripped.startswith("```"):
            flush_paragraph()
            code = []
            index += 1
            while index < len(lines) and not lines[index].strip().startswith("```"):
                code.append(lines[index]); index += 1
            index += 1
            wrapped = []
            for source_line in code:
                if len(source_line) <= 104:
                    wrapped.append(source_line)
                else:
                    indent = " " * (len(source_line) - len(source_line.lstrip()))
                    wrapped.extend(textwrap.wrap(source_line, width=104, subsequent_indent=indent + "  ", replace_whitespace=False, drop_whitespace=False) or [""])
            flow.append(XPreformatted(html.escape("\n".join(wrapped)), STYLES["code"]))
            continue
        if stripped.startswith("|") and index + 1 < len(lines) and re.match(r"^\s*\|?\s*:?-+", lines[index + 1]):
            flush_paragraph()
            raw_rows = []
            while index < len(lines) and lines[index].strip().startswith("|"):
                cells = [cell.strip() for cell in lines[index].strip().strip("|").split("|")]
                if not all(re.match(r"^:?-+:?$", cell.replace(" ", "")) for cell in cells):
                    raw_rows.append(cells)
                index += 1
            flow.extend([table_flow(raw_rows), Spacer(1, 8)])
            continue
        image_match = re.match(r"^!\[([^]]*)]\(([^)]+)\)$", stripped)
        if image_match:
            flush_paragraph(); flow.extend(image_flow(image_match.group(2), image_match.group(1))); index += 1; continue
        heading = re.match(r"^(#{1,4})\s+(.+)$", stripped)
        if heading:
            flush_paragraph()
            depth = len(heading.group(1))
            if depth == 1 and seen_first_title and (not flow or not isinstance(flow[-1], PageBreak)):
                flow.append(PageBreak())
            if depth == 1:
                seen_first_title = True
            flow.append(Paragraph(inline(heading.group(2)), STYLES["title" if depth == 1 and len(flow) == 0 else f"h{depth}"]))
            index += 1; continue
        if not stripped:
            flush_paragraph(); index += 1; continue
        if stripped.startswith(">"):
            flush_paragraph(); flow.append(Paragraph(inline(stripped.lstrip("> ")), STYLES["quote"])); index += 1; continue
        bullet = re.match(r"^\s*[-*]\s+(.+)$", line)
        numbered = re.match(r"^\s*(\d+)[.)]\s+(.+)$", line)
        if bullet or numbered:
            flush_paragraph()
            symbol = "•" if bullet else f"{numbered.group(1)}."
            content = bullet.group(1) if bullet else numbered.group(2)
            flow.append(Paragraph(inline(content), STYLES["bullet"], bulletText=symbol)); index += 1; continue
        if re.match(r"^-{3,}$", stripped):
            flush_paragraph(); flow.append(Spacer(1, 8)); index += 1; continue
        paragraph.append(line)
        index += 1
    flush_paragraph()
    return flow


def collect_specs(node, output):
    if isinstance(node, dict):
        if "specs" in node:
            output.extend(node["specs"])
        for key in ("suites",):
            for child in node.get(key, []): collect_specs(child, output)
    elif isinstance(node, list):
        for child in node: collect_specs(child, output)
    return output


def test_state(test):
    results = test.get("results", [])
    if not results:
        return "SKIP"
    final = results[-1].get("status", "unknown")
    if final == "passed": return "PASS"
    if final == "skipped": return "SKIP"
    return "FAIL"


def browser_matrix():
    path = RESULTS / "playwright-results.json"
    if not path.exists(): return {}, {"note": "Playwright result file unavailable: PENDING"}
    data = json.loads(path.read_text())
    matrix = {}
    for spec in collect_specs(data.get("suites", []), []):
        identifier = spec.get("title", "").split()[0]
        row = matrix.setdefault(identifier, {"title": spec.get("title", ""), "projects": {}})
        for test in spec.get("tests", []):
            row["projects"][test.get("projectName", "unknown")] = test_state(test)
    return matrix, data.get("stats", {})


def content_results():
    path = RESULTS / "content-results.json"
    if not path.exists(): return {}, {"note": "Content result file unavailable: PENDING"}
    data = json.loads(path.read_text())
    rows = {row["id"]: row for row in data["results"]}
    return rows, data


def result_summary():
    browsers, stats = browser_matrix()
    content, cdata = content_results()
    lines = ["| ID and verification focus | Chromium | Firefox | WebKit |", "|---|---|---|---|"]
    for identifier, row in sorted(browsers.items()):
        title = re.sub(r"^B-\d+\s*", "", row["title"]).replace("|", "\\|")
        title = title if len(title) <= 90 else title[:87] + "…"
        lines.append(f"| {identifier} {title} | {row['projects'].get('chromium', 'PENDING')} | {row['projects'].get('firefox', 'PENDING')} | {row['projects'].get('webkit', 'PENDING')} |")
    passed_content = sum(row.get("result") == "PASS" for row in content.values())
    environment = cdata.get("environment", "Node environment not recorded")
    lines.extend(["", f"**Content/static runtime:** {passed_content}/{len(content)} PASS — {environment}." if content else "**Content/static runtime:** PENDING.",
                  f"**Playwright raw stats:** {json.dumps(stats, ensure_ascii=False)}.",
                  "**Status semantics:** PASS means the assertion passed in the named engine. SKIP is used only for deliberate single-engine axe/performance/screenshot/byte-budget evidence, not for a failed common requirement. PENDING missing public/manual evidence is never converted to PASS."])
    return "\n".join(lines)


TRACE = [
    ("US-01-AC-01", ["C-02", "C-03", "C-04", "B-02", "B-03", "B-04"]),
    ("US-01-AC-02", ["C-15", "B-01", "B-02", "B-03"]),
    ("US-02-AC-01", ["C-06", "C-09", "B-01", "B-03"]),
    ("US-02-AC-02", ["C-08", "C-17"]),
    ("US-03-AC-01", ["C-07", "B-03"]),
    ("US-03-AC-02", ["C-07", "C-09", "B-03"]),
    ("US-04-AC-01", ["C-21"]),
    ("US-04-AC-02", ["C-22"]),
    ("US-05-AC-01", ["B-08"]),
    ("US-05-AC-02", ["B-06", "B-07", "B-17", "B-23"]),
    ("US-06-AC-01", ["C-10", "C-11", "B-15"]),
    ("US-06-AC-02", ["C-09", "C-14", "B-16"]),
    ("US-07-AC-01", ["B-11", "B-12"]),
    ("US-07-AC-02", ["B-13", "B-14", "B-17"]),
]


def traceability():
    browsers, _ = browser_matrix()
    content, _ = content_results()
    lines = ["| Acceptance criterion | Mapped checks | Computed automated result |", "|---|---|---|"]
    for criterion, identifiers in TRACE:
        states = []
        for identifier in identifiers:
            if identifier.startswith("B-"):
                projects = browsers.get(identifier, {}).get("projects", {})
                states.append("SKIP" if projects and all(v == "SKIP" for v in projects.values()) else "PASS" if projects and all(v in {"PASS", "SKIP"} for v in projects.values()) else "FAIL")
            else:
                states.append(content.get(identifier, {}).get("result", "PENDING"))
        result = "PASS" if states and all(state == "PASS" for state in states) else "FAIL" if "FAIL" in states else "PENDING"
        lines.append(f"| {criterion} | {', '.join(identifiers)} | {result} |")
    return "\n".join(lines)


def public_summary():
    path = DOCS / "evidence/public-smoke-results.json"
    if not path.exists():
        return "Public smoke evidence: PENDING."
    data = json.loads(path.read_text())
    rows = {}
    for item in data.get("results", []):
        rows.setdefault(item["id"], {"description": item["description"], "projects": {}})[("projects")][item["project"]] = item["result"]
    summary = data.get("summary", {})
    lines = [
        f"**Public target:** `{data.get('target')}`  ",
        f"**Executed at:** {data.get('executedAt')}. PASS: **{summary.get('passed', 0)}**; FAIL: **{summary.get('failed', 0)}**.",
        "",
        "| Public check | Chromium | Firefox | WebKit |",
        "|---|---|---|---|",
    ]
    for identifier, row in sorted(rows.items()):
        description = row["description"].replace("|", "\\|")
        lines.append(f"| {identifier} {description} | {row['projects'].get('chromium', 'PENDING')} | {row['projects'].get('firefox', 'PENDING')} | {row['projects'].get('webkit', 'PENDING')} |")
    pub07 = rows.get("PUB-07", {}).get("projects", {})
    lines.append("")
    if any(state == "FAIL" for state in pub07.values()):
        lines.append("**Outstanding public defect:** the custom 404 scenario fails: InfinityFree returns its default `404 Not Found` document instead of the local `404.html`. `.htaccess` with `ErrorDocument 404 /404.html` is now included in the source/public archives, but it must actually be uploaded and this test must be repeated. The failed rows are preserved rather than rewritten as passes. All other public scenarios are within the explicit anti-bot/navigation classification.")
    else:
        lines.append("**Custom 404:** the current public smoke file records no failed PUB-07 scenario. Hosting anti-bot and third-party limitations still apply; this result is not a physical-device or latest branded-browser guarantee.")
    return "\n".join(lines)


def read_marker(name: str, default="PENDING — artifact not yet available."):
    path = DOCS / name
    return path.read_text().strip() if path.exists() else default


def substitute_report(source: str):
    replacements = {
        "{{TEST_SUMMARY}}": result_summary(),
        "{{PUBLIC_SUMMARY}}": public_summary(),
        "{{TRACEABILITY_STATUS}}": traceability(),
        "{{DEFECT_LOG}}": read_marker("defect-log.md"),
        "{{AI_REVIEW_EVALUATION}}": read_marker("ai-review-evaluation.md"),
    }
    for marker, value in replacements.items(): source = source.replace(marker, value)
    unresolved = re.findall(r"{{[^}]+}}", source)
    if unresolved: raise ValueError(f"Unresolved report markers: {unresolved}")
    return source


def substitute_ai(source: str):
    for index in range(1, 7):
        source = source.replace(f"{{{{EXCHANGE_{index:02d}_PROMPT}}}}", read_marker(f"ai/exchange-{index:02d}-prompt.md"))
        source = source.replace(f"{{{{EXCHANGE_{index:02d}_RESPONSE}}}}", read_marker(f"ai/exchange-{index:02d}-response.md"))
    source = source.replace("{{FIRST_OUTPUT_MANIFEST}}", read_marker("ai/first-usable-output-sha256.txt"))
    source = source.replace("{{AI_REVIEW_EVALUATION}}", read_marker("ai-review-evaluation.md"))
    unresolved = re.findall(r"{{[^}]+}}", source)
    if unresolved: raise ValueError(f"Unresolved AI markers: {unresolved}")
    return source


def build_pdf(source_path: Path, output_path: Path, title: str, transform=lambda value: value):
    source = transform(source_path.read_text())
    doc = SimpleDocTemplate(str(output_path), pagesize=A4, leftMargin=LEFT, rightMargin=RIGHT, topMargin=TOP, bottomMargin=BOTTOM,
                            title=title, author="Kuanysh Yessimkhan", subject="KBTU Software Engineering TSIS #01")
    doc.build(markdown_flow(source), onFirstPage=lambda c, d: footer(c, d, title), onLaterPages=lambda c, d: footer(c, d, title))


def figure_font(size, bold=False):
    return ImageFont.truetype(str(BOLD if bold else REGULAR), size)


def centered(draw, xy, text, font, fill="#132018"):
    box = draw.textbbox((0, 0), text, font=font)
    draw.text((xy[0] - (box[2] - box[0]) / 2, xy[1] - (box[3] - box[1]) / 2), text, font=font, fill=fill)


def arrow(draw, start, end, fill="#52635a", width=3):
    draw.line([start, end], fill=fill, width=width)
    x, y = end
    draw.polygon([(x, y), (x - 9, y - 5), (x - 9, y + 5)], fill=fill)


def generate_figures():
    (DOCS / "diagrams").mkdir(parents=True, exist_ok=True)
    (DOCS / "wireframes").mkdir(parents=True, exist_ok=True)
    font, small, big = figure_font(18), figure_font(14), figure_font(24, True)

    image = PILImage.new("RGB", (1400, 820), "#f4f6f2"); draw = ImageDraw.Draw(image)
    draw.text((40, 30), "USE CASE — STATIC PERSONAL PORTFOLIO", font=big, fill="#132018")
    draw.ellipse((60, 330, 140, 410), outline="#315a17", width=4); draw.line((100, 290, 100, 330), fill="#315a17", width=4); draw.line((100, 410, 70, 455), fill="#315a17", width=4); draw.line((100, 410, 130, 455), fill="#315a17", width=4)
    centered(draw, (100, 490), "Visitor", font)
    labels = ["Select KK / RU / EN", "Navigate sections", "Read verified profile", "Read privacy", "Open public contact", "Validate contact input", "Open prepared email", "Recover from 404"]
    for i, label in enumerate(labels):
        col, row = i % 2, i // 2
        x, y = 410 + col * 475, 125 + row * 160
        draw.rounded_rectangle((x, y, x + 390, y + 75), radius=30, fill="#ffffff", outline="#6f7e74", width=2)
        centered(draw, (x + 195, y + 37), label, font)
        arrow(draw, (145, 365), (x - 8, y + 37), width=2)
    draw.text((410, 778), "Valid input only → prepared draft; no server-side submission", font=small, fill="#4c5b52")
    image.save(DOCS / "diagrams/use-case.png")

    image = PILImage.new("RGB", (1400, 950), "#f4f6f2"); draw = ImageDraw.Draw(image)
    draw.text((40, 30), "COMPONENTS — CONTENT, BEHAVIOR AND VISITOR DEVICES", font=big, fill="#132018")
    nodes = [(90,120,390,220,"index.html\nSemantic baseline"),(520,120,820,220,"content.js\nEN / RU / KK"),(950,120,1250,220,"app.js\nController"),(90,390,390,490,"styles.css\nPresentation"),(520,390,820,490,"DOM + metadata\nSafe text/attributes"),(950,390,1250,490,"localStorage\nLanguage only"),(520,660,820,760,"Contact form\nValidation + focus"),(950,660,1250,760,"Mail application\nPrepared draft only")]
    boxes = {}
    for x1,y1,x2,y2,label in nodes:
        draw.rounded_rectangle((x1,y1,x2,y2), radius=12, fill="#ffffff", outline="#52635a", width=3)
        parts=label.split("\n"); centered(draw,((x1+x2)/2,(y1+y2)/2-13),parts[0],font); centered(draw,((x1+x2)/2,(y1+y2)/2+20),parts[1],small,"#4c5b52"); boxes[label]=(x1,y1,x2,y2)
    arrow(draw,(390,170),(510,170));arrow(draw,(820,170),(940,170));arrow(draw,(1100,220),(675,380));arrow(draw,(240,220),(240,380));arrow(draw,(390,440),(510,440));arrow(draw,(1100,490),(1100,380));arrow(draw,(1100,220),(1100,380));arrow(draw,(675,490),(675,650));arrow(draw,(675,760),(940,710));arrow(draw,(820,710),(940,710))
    draw.text((90,855),"External sites are contacted only after visitor activation. No runtime third-party assets.",font=small,fill="#4c5b52")
    image.save(DOCS / "diagrams/component.png")

    for mobile in (False, True):
        width, height = (480,1120) if mobile else (1200,900)
        image = PILImage.new("RGB", (width,height), "#f4f4f1"); draw = ImageDraw.Draw(image)
        f14, f22 = figure_font(13 if mobile else 16), figure_font(21 if mobile else 27, True)
        margin = 28 if mobile else 40
        draw.text((margin,26), "MOBILE — LOW-FIDELITY" if mobile else "DESKTOP — LOW-FIDELITY WIREFRAME", font=f22, fill="#353a3e")
        draw.rectangle((margin,70,width-margin,138),outline="#777",width=2)
        draw.text((margin+15,95),"KY     [  ҚАЗ / РУС / EN  ]     [ MENU ]" if mobile else "KY / NAME          ABOUT  EDUCATION  EXPERIENCE  PROJECTS  CONTACT          ҚАЗ / РУС / EN",font=f14,fill="#353a3e")
        if mobile:
            draw.rectangle((28,164,452,400),outline="#777",width=2); draw.text((46,190),"KBTU / CSS / THIRD YEAR",font=f14,fill="#353a3e")
            for y in (235,280,325): draw.rectangle((48,y,398,y+28),fill="#e2e4e4",outline="#777")
            draw.rectangle((28,426,452,640),outline="#777",width=2); centered(draw,(240,460),"SYSTEM DIAGRAM",f14)
            for i in range(3): draw.rectangle((75+i*60,490+i*42,330+i*40,525+i*42),fill="#e2e4e4",outline="#777")
            for x in (28,246): draw.rectangle((x,665,x+206,750),outline="#777",width=2)
            draw.text((28,795),"SECTION TITLE",font=f22,fill="#353a3e")
            for y in (840,930,1020): draw.rectangle((28,y,452,y+68),outline="#777",width=2)
        else:
            draw.rectangle((40,160,760,406),outline="#777",width=2); draw.rectangle((784,160,1160,406),outline="#777",width=2)
            draw.text((65,190),"KBTU / CSS / THIRD YEAR",font=f14,fill="#353a3e")
            for y,w in ((235,570),(280,510),(335,180)): draw.rectangle((66,y,66+w,y+32),fill="#e2e4e4",outline="#777")
            for i in range(3): draw.rectangle((830+i*55,200+i*65,1030+i*40,242+i*65),fill="#e2e4e4",outline="#777")
            draw.rectangle((40,430,1160,500),outline="#777",width=2); centered(draw,(600,465),"FACT / METRIC × 4",f14)
            draw.text((40,545),"SECTION TITLE",font=f22,fill="#353a3e"); draw.rectangle((40,570,490,680),outline="#777",width=2);draw.rectangle((520,570,1160,680),outline="#777",width=2)
            draw.text((40,730),"PROJECTS / EXPERIENCE",font=f22,fill="#353a3e");draw.rectangle((40,755,590,865),outline="#777",width=2);draw.rectangle((610,755,1160,865),outline="#777",width=2)
        image.save(DOCS / f"wireframes/{'mobile' if mobile else 'desktop'}.png")


def main():
    RESULTS.mkdir(exist_ok=True)
    browsers, _ = browser_matrix()
    print(f"Browser matrix: {len(browsers)} scenarios from {RESULTS / 'playwright-results.json'}")
    expected_ids = {f"B-{index:02d}" for index in range(1, 31)}
    missing = sorted(expected_ids - set(browsers))
    if missing:
        raise ValueError(f"Full 30-scenario browser result required before PDF build; missing: {missing}")
    content, _ = content_results()
    expected_content_ids = {f"C-{index:02d}" for index in range(1, 26)}
    missing_content = sorted(expected_content_ids - set(content))
    if missing_content:
        raise ValueError(f"Run content tests after the browser suite before PDF build; missing: {missing_content}")
    print(f"Content matrix: {len(content)} checks from {RESULTS / 'content-results.json'}")
    generate_figures()
    build_pdf(DOCS / "01_Report.source.md", ROOT / "01_Report.pdf", "01 — Engineering Report", substitute_report)
    build_pdf(DOCS / "03_AI_Evidence.source.md", ROOT / "03_AI_Evidence.pdf", "03 — AI Workflow Evidence", substitute_ai)
    reflection = (DOCS / "01_Report.source.md").read_text().split("## 8.3 Reflection")[1].split("*Word-count verification note")[0]
    body = "\n".join(reflection.splitlines()[2:])
    words = re.findall(r"\b[\w’'-]+\b", body)
    print(f"Reflection: {len(words)} words (required 400–600)")
    if not 400 <= len(words) <= 600: raise ValueError("Reflection is outside 400–600 words")
    print(f"Generated {ROOT / '01_Report.pdf'}")
    print(f"Generated {ROOT / '03_AI_Evidence.pdf'}")
    print(f"UTC build: {datetime.now(timezone.utc).isoformat()}")


if __name__ == "__main__":
    main()
