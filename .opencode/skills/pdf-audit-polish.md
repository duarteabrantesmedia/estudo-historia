# Skill: PDF Audit & Text Polish for Study Apps

## When to use
Use this skill when auditing the accuracy and narrative quality of a study app's module content against source PDF lecture slides, and applying fixes.

## Workflow

### Step 1: Extract PDF Content
Use PyPDF2 to extract text from all PDF pages. Each page is typically 1-3 bullet points on a lecture slide.

### Step 2: Parse data.js Module
Find the module (`"id": "mN"`) in data.js. Parse its sections by brace-counting within the `"sections"` array (must track string state with `in_string`/`escape` flags to ignore braces inside string values).

For each section, extract:
- `title`
- `text` (find between `"text": "` and the unescaped `"` preceding `", "images"` or `", "quizzes"`)
- `images` array

### Step 3: Map PDF Pages → Sections
Build a coverage table mapping each PDF page to the data.js section that covers it. Identify:
- ✅ Fully covered
- ⚠️ Partially covered
- ❌ Not covered

### Step 4: Check Factual Accuracy
Cross-reference claims in data.js against PDF content. Flag:
- Dates, names, numbers, classifications
- Any invented content not supported by PDF slides
- PDF self-contradictions (note which resolution is used)

### Step 5: Assess Narrative Flow
Evaluate:
- Does it tell a story? (chronological/logical arc)
- Are there clear transitions between sections?
- Is there a conclusion/closing?
- Does it humanize the subject (named individuals, context)?

### Step 6: Apply Fixes
For each gap/discrepancy found:
1. Read the exact text context from data.js (use `repr()` to see escaped quote format — JSON uses `\"` which is `\\"` in Python strings, or use single-quoted Python strings for readability)
2. Use string replacement to add missing content at natural insertion points (paragraph breaks)
3. Verify JavaScript syntax with `node -c data.js`
4. Verify ref counts: every image in arrays must have exactly one `data-img` ref in text

### Critical data.js Format Rules
- Text fields contain HTML with `\"` for escaped quotes (JSON encoding)
- img-ref tags: `<span class=\\"img-ref\\" data-img=\\"images/mX_slideY.png\\" data-caption=\\"...\\">slide Y</span>`
- Labels must match file number: `"slide 40"` → `mX_slide40.png`
- No duplicate slide refs across sections
- All slide numbers in a module's images arrays must be referenced in text
- Work from end-of-file backwards when making multiple edits to avoid position shifts
- Always verify with `node -c data.js` after edits

### File Locations
- PDFs: `/Users/duarteabrantes/Desktop/webapp/pdfs/`
- data.js: `/Users/duarteabrantes/Desktop/webapp/data.js`
- Images: `/Users/duarteabrantes/Desktop/webapp/images/`
- MEMORY.md: `/Users/duarteabrantes/Desktop/webapp/MEMORY.md`
