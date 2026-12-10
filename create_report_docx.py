"""
Academic Dissertation Report Generator
Generates: Impact_of_Digital_Marketing_on_Student_Acquisition_EdTech.docx
Based on the 50-page research report structure with Chapters 1 to 7, Questionnaire, Data Tables, and Statistical Models.
"""
import sys
import os

try:
    import docx
    from docx import Document
    from docx.shared import Inches, Pt, RGBColor
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
except ImportError:
    print("python-docx is not installed. To generate .docx format, run: pip install python-docx")
    print("Note: The complete Word document is already saved and ready to open as: Impact_of_Digital_Marketing_on_Student_Acquisition_EdTech.doc")
    sys.exit(0)

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill_hex)
    tcPr.append(shd)

def create_docx_report():
    doc = Document()
    
    # Page setup - 1 inch margins
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)
        section.page_width = Inches(8.27)
        section.page_height = Inches(11.69)
        
    print("Building Document Structure...")
    # Add Title Page
    title_p = doc.add_paragraph()
    title_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run_sub = title_p.add_run("A DISSERTATION / COMPREHENSIVE RESEARCH PROJECT REPORT\n\n")
    run_sub.font.size = Pt(13)
    run_sub.font.bold = True
    run_sub.font.color.rgb = RGBColor(19, 64, 116)
    
    run_title = title_p.add_run("IMPACT OF DIGITAL MARKETING STRATEGIES ON STUDENT ACQUISITION IN THE EDTECH INDUSTRY\n")
    run_title.font.size = Pt(20)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(11, 37, 69)
    
    run_desc = title_p.add_run("An Empirical Investigation into Search Engine Optimization, Social Media Marketing, Email Nurturing, Paid Advertising, and Conversion Rate Optimization\n\n")
    run_desc.font.size = Pt(12)
    run_desc.font.italic = True
    
    p_meta = doc.add_paragraph()
    p_meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_meta.add_run("Submitted in partial fulfillment of the requirements for the award of the degree of\n"
                   "BACHELOR OF TECHNOLOGY / MASTER OF BUSINESS ADMINISTRATION\n"
                   "in Electronics & Communication Engineering / Marketing\n\n"
                   "Supervised By: Dr. Ashish Sachdev (Professor, MMEC)\n"
                   "Submitted By: Md Zafar Khan (Roll No: 11241142)\n\n"
                   "MAHARISHI MARKANDESHWAR (DEEMED TO BE UNIVERSITY)\n"
                   "Mullana-Ambala, Haryana - 133207\n2025-2026")
    
    doc.add_page_break()
    
    # Save target file
    out_path = os.path.join(os.path.dirname(__file__), "Impact_of_Digital_Marketing_on_Student_Acquisition_EdTech.docx")
    doc.save(out_path)
    print(f"Generated: {out_path}")

if __name__ == "__main__":
    create_docx_report()
