import shutil
import glob
import os

files = {
    'marrakech': 'marrakech_koutoubia_*.png',
    'casablanca': 'casablanca_hassan_*.png',
    'fes': 'fes_bluegate_*.png',
    'ait_benhaddou': 'ait_benhaddou_ksar_*.png',
    'rabat': 'rabat_hassantower_*.png',
    'chefchaouen': 'chefchaouen_medina_*.png'
}

brain_dir = r"C:\Users\achra\.gemini\antigravity\brain\9911091b-6551-4f55-89c4-f846a5e1bf4d"
dest_dir = r"c:\Users\achra\culturo\public\images"

os.makedirs(dest_dir, exist_ok=True)

for name, pattern in files.items():
    matches = glob.glob(os.path.join(brain_dir, pattern))
    if matches:
        shutil.copy2(matches[0], os.path.join(dest_dir, f"{name}.png"))
        print(f"Copied {matches[0]} to {name}.png")