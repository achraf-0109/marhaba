import shutil
import os

brain_dir = r"C:\Users\achra\.gemini\antigravity\brain\25d64665-60a9-4913-a416-808b2dc14cbc"
dest_dir = r"c:\Users\achra\culturo\public\images"

files = {
    "media__1773163041928.jpg": "fez_monument_1.jpg",
    "media__1773163044804.jpg": "fez_monument_2.jpg",
    "media__1773163152581.jpg": "fez_monument_3.jpg"
}

os.makedirs(dest_dir, exist_ok=True)

for src, dst in files.items():
    src_path = os.path.join(brain_dir, src)
    dst_path = os.path.join(dest_dir, dst)
    if os.path.exists(src_path):
        shutil.copy2(src_path, dst_path)
        print(f"Copied {src} to {dst}")
    else:
        print(f"Source not found: {src_path}")
