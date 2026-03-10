import shutil
import os
import sys

src_dir = r"C:\Users\achra\.gemini\antigravity\brain\25d64665-60a9-4913-a416-808b2dc14cbc"
dst_dir = r"c:\Users\achra\culturo\public\images"

files = {
    "media__1773163041928.jpg": "fez_monument_1.jpg",
    "media__1773163044804.jpg": "fez_monument_2.jpg",
    "media__1773163152581.jpg": "fez_monument_3.jpg"
}

if not os.path.exists(dst_dir):
    os.makedirs(dst_dir)

for src_name, dst_name in files.items():
    src_path = os.path.join(src_dir, src_name)
    dst_path = os.path.join(dst_dir, dst_name)
    
    print(f"Checking {src_path}...")
    if os.path.exists(src_path):
        try:
            shutil.copy2(src_path, dst_path)
            print(f"SUCCESS: Copied to {dst_path}")
        except Exception as e:
            print(f"ERROR: Failed to copy {src_name}: {e}")
    else:
        print(f"ERROR: Source file not found: {src_path}")

print("Done.")
