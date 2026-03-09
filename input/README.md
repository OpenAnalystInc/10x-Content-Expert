# Input Folder

Place your files here for editing and processing.

## What Goes Here

Put any files you want the Content Expert to **edit or modify**:

```
input/
├── presentations/        # PPT, PPTX files to edit
│   ├── sales_deck.pptx
│   └── quarterly_report.pptx
├── documents/            # DOC, DOCX files to edit
│   ├── proposal.docx
│   └── whitepaper.docx
├── pdfs/                 # PDF files to edit
│   ├── brochure.pdf
│   └── ebook.pdf
├── spreadsheets/         # XLS, XLSX files to edit
│   └── content_calendar.xlsx
└── other/                # Any other files
```

## IMPORTANT: Your Files Are NEVER Modified

**The Content Expert NEVER edits your original files.**

Here's what happens when you request an edit:

```
Your File (input/)         Working Copy (output/working/)      Result (output/)
   sales_deck.pptx    →    sales_deck_copy.pptx           →    sales_deck_modified.pptx
   [PROTECTED]              [ALL EDITS HERE]                    [YOUR OUTPUT]
   Never touched            Safe to modify                      Final result
```

### The Safety Pattern

1. Your original file stays **completely untouched** in `input/`
2. A working copy is created in `output/working/`
3. All edits happen on the working copy
4. Final result is saved to `output/[type]/`
5. You can always re-run edits from your pristine original

## How to Use

### For File Editing

1. Place your file in `input/` (e.g., `input/my_presentation.pptx`)
2. Ask Claude: "Edit my_presentation.pptx and change Q3 to Q4"
3. Find your edited file in `output/pptx/my_presentation_modified.pptx`
4. Your original remains unchanged in `input/`

### For Content Analysis

If you want to analyze documents for insights (not edit them):
- Place them in `references/` instead
- Use `content-analyzer` to extract themes and quotes

## Folder Organization Tips

You can organize files however you want:

```
input/
├── client_a/
│   ├── proposal.docx
│   └── presentation.pptx
├── client_b/
│   └── report.pdf
└── internal/
    └── template.pptx
```

The Content Expert will find files regardless of subfolder structure.

## Supported File Types

| Type | Extensions | What You Can Do |
|------|------------|-----------------|
| PowerPoint | .pptx, .ppt | Edit slides, text, notes, images |
| Word | .docx, .doc | Edit text, tables, formatting |
| PDF | .pdf | Extract text, modify, merge, split |
| Excel | .xlsx, .xls | Edit cells, formulas, sheets |

## Don't Put These Here

- **Transcripts for learning** → Put in `references/transcripts/`
- **Example content** → Put in `references/examples/`
- **Brand guidelines** → Put in `references/brand-voice/`

The `input/` folder is specifically for files you want to **edit and get back**.
