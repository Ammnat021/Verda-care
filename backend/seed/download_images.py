import urllib.request
from pathlib import Path
from seed_data import PRODUCTS

ROOT = Path(__file__).parent.parent.parent / "frontend" / "public" / "images"
PRODUCTS_DIR = ROOT / "products"
SITE_DIR = ROOT / "site"

SITE_IMAGES = {
    "hero.jpg": "https://images.unsplash.com/photo-1778034758286-d58d597db0a4?auto=format&fit=crop&w=1200&q=80",
    "boutique.jpg": "https://images.unsplash.com/photo-1758188753373-5b01a0fc6d9d?auto=format&fit=crop&w=900&q=80",
    "lab.jpg": "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    "medical.jpg": "https://images.unsplash.com/photo-1758691461935-202e2ef6b69f?auto=format&fit=crop&w=900&q=80",
    "col-skin.jpg": "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=700&q=80",
    "col-hair.jpg": "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=700&q=80",
    "col-body.jpg": "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80",
    "col-baby.jpg": "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80",
    "col-disinfection.jpg": "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=700&q=80",
    "col-medskin.jpg": "https://images.unsplash.com/photo-1748543668676-ea8241cb3886?auto=format&fit=crop&w=700&q=80",
    "col-pain.jpg": "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?auto=format&fit=crop&w=700&q=80",
}

def dl(url, path):
    if path.exists():
        return
    urllib.request.urlretrieve(url, path)
    print("saved", path.name)

PRODUCTS_DIR.mkdir(parents=True, exist_ok=True)
SITE_DIR.mkdir(parents=True, exist_ok=True)

for p in PRODUCTS:
    dl(p["img"], PRODUCTS_DIR / f"{p['id']}.jpg")

for name, url in SITE_IMAGES.items():
    dl(url, SITE_DIR / name)

print(f"Done — {len(PRODUCTS)} product images + {len(SITE_IMAGES)} site images")