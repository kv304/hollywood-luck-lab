"""Build the private COMM 502 submission paper from versioned source prose."""
from pathlib import Path
import json
import re
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT.parent / 'Final' / 'Submission'
OUT.mkdir(parents=True, exist_ok=True)
DOCX = OUT / 'Karan_Verma_Hollywood_Luck_Lab_Final_Paper.docx'
TITLE = 'Hollywood Luck Lab and the Communication of Film Performance'

doc = Document()
doc.core_properties.author = 'Karan Verma'
doc.core_properties.title = TITLE
doc.core_properties.subject = 'COMM 502 final project'
sec = doc.sections[0]
sec.page_width, sec.page_height = Inches(8.5), Inches(11)
sec.top_margin = sec.bottom_margin = sec.left_margin = sec.right_margin = Inches(1)
sec.header_distance = Inches(.5)
for name in ['Normal', 'Title', 'Heading 1', 'Heading 2', 'Caption']:
    style = doc.styles[name]
    style.font.name = 'Times New Roman'
    style.font.size = Pt(12)
    style.font.color.rgb = RGBColor(0, 0, 0)
    style.paragraph_format.line_spacing = 2
    style.paragraph_format.space_before = Pt(0)
    style.paragraph_format.space_after = Pt(0)
    style.element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:ascii'), 'Times New Roman')
    style.element.get_or_add_rPr().get_or_add_rFonts().set(qn('w:hAnsi'), 'Times New Roman')
    fonts = style.element.get_or_add_rPr().get_or_add_rFonts()
    for key in list(fonts.attrib):
        if 'theme' in key.lower():
            del fonts.attrib[key]
    for key in ['ascii', 'hAnsi', 'eastAsia', 'cs']:
        fonts.set(qn('w:'+key), 'Times New Roman')
    for border in list(style.element.findall('.//' + qn('w:pBdr'))):
        border.getparent().remove(border)
doc.styles['Normal'].paragraph_format.first_line_indent = Inches(.5)
doc.styles['Normal'].paragraph_format.widow_control = True
for name in ['Title', 'Heading 1', 'Heading 2']:
    doc.styles[name].font.bold = True
    doc.styles[name].paragraph_format.first_line_indent = Inches(0)
    doc.styles[name].paragraph_format.keep_with_next = True
doc.styles['Heading 1'].paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.styles['Heading 2'].paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT

header = sec.header.paragraphs[0]
header.paragraph_format.first_line_indent = Inches(0)
header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
fld = OxmlElement('w:fldSimple'); fld.set(qn('w:instr'), 'PAGE')
header._p.append(fld)

def paragraph(text='', style=None, center=False, bold=False, italic=False, indent=True):
    p = doc.add_paragraph(style=style)
    if not indent:
        p.paragraph_format.first_line_indent = Inches(0)
    if center:
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.first_line_indent = Inches(0)
    r = p.add_run(text); r.bold = bold; r.italic = italic
    return p

def hyperlink(p, label, url, bold=False, underline=False):
    rel = p.part.relate_to(url, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink', is_external=True)
    h = OxmlElement('w:hyperlink'); h.set(qn('r:id'), rel)
    r = OxmlElement('w:r'); props = OxmlElement('w:rPr')
    fonts = OxmlElement('w:rFonts'); fonts.set(qn('w:ascii'), 'Times New Roman'); fonts.set(qn('w:hAnsi'), 'Times New Roman'); props.append(fonts)
    size = OxmlElement('w:sz'); size.set(qn('w:val'), '24'); props.append(size)
    if bold:
        props.append(OxmlElement('w:b'))
    if underline:
        u = OxmlElement('w:u'); u.set(qn('w:val'), 'single'); props.append(u)
    r.append(props); t = OxmlElement('w:t'); t.text = label; r.append(t); h.append(r); p._p.append(h)

def appendix(letter, title):
    doc.add_page_break()
    paragraph('Appendix ' + letter, center=True, bold=True)
    paragraph(title, center=True, bold=True)

def table(headers, rows, widths):
    t = doc.add_table(rows=1, cols=len(headers))
    t.autofit = False
    for col, width in zip(t.columns, widths):
        col.width = Inches(width)
    for i, (cell, text) in enumerate(zip(t.rows[0].cells, headers)):
        cell.width = Inches(widths[i])
        p = cell.paragraphs[0]; p.paragraph_format.first_line_indent = Inches(0)
        p.add_run(text).bold = True
    repeat = OxmlElement('w:tblHeader'); t.rows[0]._tr.get_or_add_trPr().append(repeat)
    for row in rows:
        cells = t.add_row().cells
        for i, (cell, text) in enumerate(zip(cells, row)):
            cell.width = Inches(widths[i])
            p = cell.paragraphs[0]; p.paragraph_format.first_line_indent = Inches(0)
            p.add_run(str(text))
        no_split = OxmlElement('w:cantSplit'); cells[0]._tc.getparent().get_or_add_trPr().append(no_split)
    return t

# Student title page; no abstract is required by the assignment.
for _ in range(3): paragraph('', indent=False)
paragraph(TITLE, 'Title', center=True, bold=True)
paragraph('', center=True)
for line in ['Karan Verma', 'University of Southern California',
             'COMM 502 Theoretical Approaches to Multidisciplinary Design Projects',
             'Dr. Morten Bay', 'December 11, 2026']:
    paragraph(line, center=True)
doc.add_page_break()
paragraph(TITLE, center=True, bold=True)

body = (ROOT / 'submission/paper-body.md').read_text().replace('(FiveThirtyEight, 2014)', '(FiveThirtyEight, n.d.)')
first_heading = True
for block in re.split(r'\n\s*\n', body.strip()):
    if block.startswith('# '):
        if first_heading:
            first_heading = False
            continue
        doc.add_heading(block[2:].strip(), level=1)
    elif block.startswith('## '):
        doc.add_heading(block[3:].strip(), level=2)
    else:
        paragraph(block.replace('\n', ' '))

doc.add_page_break()
paragraph('References', center=True, bold=True)
refs = [
    ('Bay, M. (2026a). ', 'Cognition (Week 3)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026c). ', 'Emotion and affect as communication (Week 5)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026e). ', 'HMC and HAII (Week 10)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026i). ', 'The datafied self (Week 2)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026b). ', 'Computer mediated and AI mediated communication (Week 9)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026d). ', 'Ethics (Week 13)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026f). ', 'Intragroup communication collaboration and collective intelligence (Week 6)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Bay, M. (2026g). ', 'Privacy (Week 11)', ' [Lecture slides]. University of Southern California.', None),
    ('Bay, M. (2026h). ', 'Social networks and diffusion of information and innovation (Week 7)', ' [PowerPoint slides]. COMM 502, University of Southern California.', None),
    ('Dane, S. (n.d.). ', 'TMDB 5000 movie dataset', ' [Data set]. Kaggle. ', 'https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata'),
    ('FiveThirtyEight. (n.d.). ', 'Bechdel', ' [Data set]. GitHub. ', 'https://github.com/fivethirtyeight/data/tree/master/bechdel'),
    ('Kahneman, D. (2011). ', 'Thinking, fast and slow', '. Farrar, Straus and Giroux.', None),
    ('Lang, B. (2012, April 20). ', 'Rich Ross out as Walt Disney Studios chairman', '. TheWrap. ', 'https://www.thewrap.com/rich-ross-out-walt-disney-studios-chairman-37166/'),
    ('Mlodinow, L. (2008). ', 'The drunkard\'s walk: How randomness rules our lives', '. Pantheon Books.', None),
    ('Petty, R. E., & Cacioppo, J. T. (1986). The elaboration likelihood model of persuasion. In L. Berkowitz (Ed.), ', 'Advances in experimental social psychology', ' (Vol. 19, pp. 123-205). Academic Press. ', 'https://doi.org/10.1016/S0065-2601(08)60214-2'),
    ('scikit-learn developers. (n.d.). ', 'Probability calibration', '. scikit-learn. ', 'https://scikit-learn.org/stable/modules/calibration.html'),
    ('The Walt Disney Company. (2011, February 17). ', 'Disney\'s 2011 investor conference', ' [Transcript]. ', 'https://thewaltdisneycompany.com/app/uploads/ir/2011/events/ic/2011_Investor_Conference_Transcript_FINAL.pdf'),
    ('The Walt Disney Company. (2012, May 8). ', 'The Walt Disney Company reports second quarter earnings', '. ', 'https://thewaltdisneycompany.com/press-releases/y12-q2-earnings/'),
    ('Tversky, A., & Kahneman, D. (1981). The framing of decisions and the psychology of choice. ', 'Science, 211', '(4481), 453-458. ', 'https://doi.org/10.1126/science.7455683'),
]
refs.sort(key=lambda r: (re.sub(r'^The ', '', r[0]).casefold(), r[1].casefold()))
for prefix, title, suffix, url in refs:
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(.5)
    p.paragraph_format.first_line_indent = Inches(-.5)
    p.add_run(prefix); p.add_run(title).italic = True; p.add_run(suffix)
    if url: hyperlink(p, url, url)

appendix('A', 'Interface Examples')
figures = [
    ('Figure A1', 'Forecast entry and optional model help', ROOT/'presentation/assets/forecast.png',
     'Development capture from December 1, 2026. The slider records a user forecast; the separately prepared model can be inspected on request. Poster artwork belongs to its respective rights holders; image-source details are retained in the project media manifest.'),
    ('Figure A2', 'Historical career metrics and their interpretation', ROOT/'presentation/assets/career.png',
     'Development capture from December 1, 2026. The Tom Cruise selection covers 30 sampled credits from 1983-2015, not a complete current career. Gross is ticket revenue, not personal earnings. Portrait-source details are retained in the project media manifest.'),
    ('Figure A3', 'The later-period model comparison interface', ROOT/'submission/assets/model-stress-test.png',
     'Development capture from December 1, 2026. This viewport shows part of the comparison interface. Appendix C gives complete scores for the constant and richer-context pipelines at all three targets. The later cohort is selective and changes financial source.'),
]
for i, (number, label, image_path, note) in enumerate(figures):
    if i: doc.add_page_break()
    paragraph(number, bold=True, indent=False)
    paragraph(label, italic=True, indent=False)
    p = paragraph(indent=False)
    p.add_run().add_picture(str(image_path), width=Inches(6.5))
    paragraph('Note. ' + note, indent=False)

appendix('B', 'Theory and Design Connections')
paragraph('Table B1', bold=True, indent=False)
paragraph('Class frameworks and specific affordances', italic=True, indent=False)
table(['Framework or concept', 'Implemented choice', 'Evidence boundary'], [
    ('Cognition and base rates', 'Forecast first; inspect model and baseline', 'No measured learning effect'),
    ('Framing and selection', 'Career metric switch and five-film shuffle', 'Different measures; incomplete catalog'),
    ('TIME and HAII', 'Inspectable machine estimate, sources, and comparisons', 'Design rationale, not a measured credibility effect'),
    ('Warranting theory', 'External sources support executive profiles', 'Curation and sources can still be biased'),
    ('Privacy and aggregation', 'No account; limited local response storage', 'Hosting and remote images still leave traces'),
    ('Normative ethics', 'Report limits and failures; minimize harms', 'Truthful reporting; effects remain untested'),
    ('Datafied self and affect', 'Coverage labels; approachable visual references', 'No talent score or inferred emotional state'),
], [1.6, 2.5, 2.4])
paragraph('Note. Course sources and interpretation limits are discussed in the main text. Proposed network and correction features are not implemented.', indent=False)

appendix('C', 'Model Evidence and Project Access')
paragraph('Table C1', bold=True, indent=False)
paragraph('Frozen-model probability scores on 256 later films', italic=True, indent=False)
audit = json.loads((ROOT/'public/data/model-audit.json').read_text())
rows = []
for key in ['1.0', '2.5', '5.0']:
    e = audit['thresholds'][key]['evaluation']
    rows.append((str(float(key)).rstrip('0').rstrip('.')+'x', f"{100*(1-e['constant']['brier']):.2f}", f"{100*(1-e['richerContext']['brier']):.2f}"))
table(['Gross / budget target', 'Constant-rate score', 'Richer-context score'], rows, [2.2, 2.15, 2.15])
paragraph('Note. Scores equal 100 x (1 - Brier error); higher is better. Compare pipelines within a row, not scores across targets. The 2014-2015 cohort includes 256 records with positive finances and excludes 198 others. At 2.5x the paired gain interval includes zero. The favorable 5x result is exploratory. Source: the project model audit and fixed later-period protocol.', indent=False)
paragraph('Project access', bold=True, indent=False)
p = paragraph('Public portfolio: ', indent=False); hyperlink(p, 'Hollywood Luck Lab overview', 'https://kv304.github.io/hollywood-luck-lab/portfolio.html')
p = paragraph('Interactive demo: ', indent=False); hyperlink(p, 'Play and explore the lab', 'https://kv304.github.io/hollywood-luck-lab/', bold=True, underline=True)
p = paragraph('Methodology: ', indent=False); hyperlink(p, 'Models, data, and limitations', 'https://kv304.github.io/hollywood-luck-lab/methodology.html')
p = paragraph('Public code: ', indent=False); hyperlink(p, 'GitHub repository', 'https://github.com/kv304/hollywood-luck-lab')
paragraph('Release v0.7.0 includes the exact model explanation, later-period stress test, guided tour, and optional reflection described here. To explore: forecast a film, inspect its explanation, switch a career metric, reveal an executive timeline, then compare models in the Data Room. The repository retains the protocol, source hashes, and version checkpoints. An independent financial source and completed participant review remain future work.', indent=False)

for border in list(doc.element.findall('.//' + qn('w:pBdr'))):
    border.getparent().remove(border)
doc.save(DOCX)
print(json.dumps({'docx':str(DOCX),'bodyWords':len(re.sub(r'^#+ .*$', '', body, flags=re.M).split()),'references':len(refs),'figures':len(figures)}))
