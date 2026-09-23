from pathlib import Path
from PIL import Image

source = Path(r"C:\Users\myr\Downloads\Главная_стр.png")
target = Path("assets")
target.mkdir(exist_ok=True)
image = Image.open(source)

# Coordinates are based on the original 1440 px-wide reference image.
for name, box in {
    "hero-dashboard.png": (0, 360, 1440, 854),
    "abarth.png": (130, 1075, 502, 1245),
    "mazda.png": (526, 1075, 899, 1245),
    "audi.png": (923, 1075, 1297, 1245),
}.items():
    image.crop(box).save(target / name, optimize=True)
