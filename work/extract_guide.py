import glob
import pdfplumber
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

path = glob.glob("C:/Users/myr/Desktop/*/CouseWork2025.pdf")[0]
with pdfplumber.open(path) as pdf:
    for index in range(8, 29):
        page = pdf.pages[index]
        print(f"\n--- PAGE {index} ---")
        print((page.extract_text() or "")[:6000])
