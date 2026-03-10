import shutil
import glob
import os

files = {
    'marrakech': 'marrakech.png',
    'casablanca': 'casablanca.png',
    'fes': 'fes.png',
    'ait_benhaddou': 'ait_benhaddou.png',
    'rabat': 'rabat.png',
    'chefchaouen': 'chefchaouen.png',
    'moroccan_art': 'media__1773101735287.jpg',
    'moroccan_food': 'media__1773101774959.jpg'
}

brain_dir = r"C:\Users\achra\.gemini\antigravity\brain\0e57a385-3241-468e-b4ca-7109909f62ac"
dest_dir = r"c:\Users\achra\culturo\public\images"

os.makedirs(dest_dir, exist_ok=True)

for name, pattern in files.items():
    source_path = os.path.join(brain_dir, pattern)
    if os.path.exists(source_path):
        ext = os.path.splitext(pattern)[1]
        shutil.copy2(source_path, os.path.join(dest_dir, f"{name}{ext}"))
        print(f"Copied {source_path} to {name}{ext}")
    else:
        print(f"Skipping {name}: source not found at {source_path}")