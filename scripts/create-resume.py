"""Build the downloadable resume from the same factual content as the website."""
from pathlib import Path
import json
from html import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'src' / 'content.json').read_text(encoding='utf-8'))
ink = colors.HexColor('#65263d')
body = colors.HexColor('#49343c')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=30, leading=34, textColor=ink, spaceAfter=10),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=15, leading=20, textColor=ink, spaceBefore=21, spaceAfter=12),
    'title': ParagraphStyle('title', fontName='Helvetica-Bold', fontSize=11, leading=15, textColor=ink, spaceAfter=3),
    'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=9, leading=14, textColor=body, spaceAfter=6),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9.5, leading=15, textColor=body, spaceAfter=13, alignment=TA_LEFT),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=9, leading=15, textColor=body, spaceAfter=8),
}
def clean(value):
    return escape(value.replace('\u2013', '-').replace('\u2014', '-').replace('\u2019', "'").replace('\u201c', '"').replace('\u201d', '"'))
def paragraph(value, style='body'):
    return Paragraph(clean(value), styles[style])

story = [paragraph(data['name'], 'name'), paragraph('Business Administration | Creative Communications', 'title')]
story += [Paragraph(f'<link href="mailto:{data["email"]}">{data["email"]}</link>  |  {data["phone"]}<br/><link href="{data["linkedin"]}">linkedin.com/in/alizamaedomingo</link>', styles['contact'])]
story += [paragraph('Education', 'section'), paragraph(data['education']['school'], 'title'), paragraph(data['education']['degree'], 'body'), paragraph(f'{data["education"]["dates"]} | GWA: {data["education"]["gwa"]}', 'meta')]
story += [paragraph('Work Experience', 'section')]
for item in data['experience']:
    story += [paragraph(item['organization'], 'title'), paragraph(f'{item["role"]} | {item["dates"]}', 'meta'), paragraph(item['description'])]
story += [PageBreak(), paragraph(data['name'], 'name'), paragraph('Leadership, skills & creative toolkit', 'title'), paragraph('Leadership & Affiliations', 'section')]
for item in data['leadership']:
    story += [paragraph(item['organization'], 'title'), paragraph(f'{item["role"]} | {item["dates"]}', 'meta'), paragraph(item['description'])]
for title, key in [('Skills', 'skills'), ('Tool Proficiency', 'tools'), ('Personal Strengths', 'strengths')]:
    story += [paragraph(title, 'section'), paragraph(' | '.join(data[key]))]

def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor('#dbc7ce'))
    canvas.line(44, 43, A4[0] - 44, 43)
    canvas.setFont('Helvetica', 8)
    canvas.setFillColor(body)
    canvas.drawString(44, 28, 'Ali Domingo | Resume')
    canvas.drawRightString(A4[0] - 44, 28, str(doc.page))
    canvas.restoreState()

destination = ROOT / 'public' / 'ali-domingo-resume.pdf'
SimpleDocTemplate(str(destination), pagesize=A4, rightMargin=44, leftMargin=44, topMargin=44, bottomMargin=60, title='Ali Domingo - Resume', author='Ali Domingo').build(story, onFirstPage=footer, onLaterPages=footer)
print(destination)
