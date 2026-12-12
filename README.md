# Discover Alexandria

A simple, responsive travel guide website introducing Alexandria, Egypt, its landmarks, Mediterranean coastline, and practical travel tips.

## Live Website

After enabling GitHub Pages, the website will be available at:

https://sama930-wq.github.io/Discover-Alex-Website/

## Project Preview

The website includes:
- About Alexandria
- Famous places: Bibliotheca Alexandrina, Qaitbay Citadel, Montaza Gardens, and Stanley Bridge
- Alexandria Corniche
- Travel tips
- Responsive layout for desktop and mobile screens

## Technologies

- HTML5
- CSS3
- Python
- WeasyPrint (to generate the PDF version)

## Project Structure

```
Discover-Alex-Website/
├── images/
├── output/
│   └── Discover-Alexandria-Guide.pdf
├── generate_pdf.py
├── index.html
└── style.css
```

## Run Locally

1. Download or clone this repository.
2. Open `index.html` in a web browser.

## Generate the PDF

Install WeasyPrint in your Python environment:

```bash
python -m pip install weasyprint
```

Then run:

```bash
python generate_pdf.py
```

The generated PDF will be saved in `output/Discover-Alexandria-Guide.pdf`.

## PDF Version

[Open the Discover Alexandria PDF](output/Discover-Alexandria-Guide.pdf)
