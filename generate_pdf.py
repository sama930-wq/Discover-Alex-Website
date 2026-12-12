
from weasyprint import HTML
import os

os.makedirs("output", exist_ok=True)

HTML(
    filename="index.html",
    base_url="."
).write_pdf(
    "output/Discover-Alexandria-Guide.pdf"
)

print("PDF created successfully!")
