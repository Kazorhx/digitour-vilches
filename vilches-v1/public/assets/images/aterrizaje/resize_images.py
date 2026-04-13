import os
from PIL import Image, ImageOps

TARGET_WIDTH = 1920
TARGET_HEIGHT = 1080

files = [
    "image.png",
    "sideways-traveler-looking-phone.jpg",
    "backpacker-standing-sunrise-viewpoint-ja-bo-village-mae-hong-son-province-thailand (2).jpg"
]

for f in files:
    try:
        img = Image.open(f)
        # Convert transparent items to RGB if saving back, but we can just use ImageOps.fit on the native format.
        # ImageOps.fit crops from the center to match exact dimensions
        fitted = ImageOps.fit(img, (TARGET_WIDTH, TARGET_HEIGHT), method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))
        # Ensure correct mode
        if f.endswith('.jpg') and fitted.mode != 'RGB':
            fitted = fitted.convert('RGB')
        fitted.save(f)
        print(f"Processed: {f}")
    except Exception as e:
        print(f"Failed {f}: {e}")
