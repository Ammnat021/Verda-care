import firebase_admin
from firebase_admin import credentials, firestore
from pathlib import Path
from seed_data import PRODUCTS, NEWS

cred = credentials.Certificate(str(Path(__file__).parent / "serviceAccountKey.json"))
firebase_admin.initialize_app(cred)
db = firestore.client()

batch = db.batch()
for p in PRODUCTS:
    doc = dict(p)
    doc["img"] = f"/images/products/{p['id']}.jpg"
    batch.set(db.collection("products").document(p["id"]), doc)
for n in NEWS:
    batch.set(db.collection("news").document(n["id"]), n)
batch.commit()
print(f"Seeded {len(PRODUCTS)} products and {len(NEWS)} news items")