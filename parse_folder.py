import re

with open("folder_demolicao.html", "r", encoding="utf-8") as f:
    html = f.read()

# Let's search for webp, jpg, jpeg, png, etc.
# Typically, file names are in some JSON-like metadata or aria-labels
patterns = [
    r'aria-label="([^"]+\.webp)"',
    r'aria-label="([^"]+\.jpg)"',
    r'aria-label="([^"]+\.png)"',
    r'aria-label="([^"]+\.jpeg)"',
    r'"([A-Za-z0-9_\-\(\)\s]+\.webp)"',
    r'"([A-Za-z0-9_\-\(\)\s]+\.jpg)"',
    r'"([A-Za-z0-9_\-\(\)\s]+\.png)"',
]

all_files = []
for p in patterns:
    matches = re.findall(p, html, re.IGNORECASE)
    for m in matches:
        if m not in all_files:
            all_files.append(m)

print(f"Found {len(all_files)} potential file names:")
for f in all_files:
    print("  File name:", f)

# Let's see if we can find file ID pairings. In GDrive public folder page, we might find:
# [id, name, mimeType, ...] or similar structures in the JS state.
# Let's look for files with their corresponding Google Drive IDs.
# A file ID is 33 characters (or occasionally 28-33) long.
# Let's search for "pdf (1)" or "pdf (1).webp" or "pfd" and see what JSON block it is in.
pos = html.find("pdf")
if pos == -1:
    pos = html.find("pfd")

if pos != -1:
    print("\nFound 'pdf' or 'pfd' in the file. Context:")
    print(html[max(0, pos-200):min(len(html), pos+300)])
else:
    print("\n'pdf' or 'pfd' NOT found in folder_demolicao.html")
    # Let's search for any .webp or other names
    for ext in [".webp", ".jpg", ".png"]:
        p = html.find(ext)
        if p != -1:
            print(f"Found '{ext}' context:")
            print(html[max(0, p-100):min(len(html), p+200)])
            break
