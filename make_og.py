#!/usr/bin/env python3
"""Génère assets/og-cover.jpg (1200×630) — image de partage Facebook / TikTok."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "assets" / "og-cover.jpg"
W, H = 1200, 630

C059_B = "/usr/share/fonts/urw-base35/C059-Bold.otf"
C059_I = "/usr/share/fonts/urw-base35/C059-Italic.otf"
C059_R = "/usr/share/fonts/urw-base35/C059-Roman.otf"
MONT_SB = "/usr/share/fonts/julietaula-montserrat-fonts/Montserrat-SemiBold.otf"

PAPER = (253, 251, 247)
INK = (34, 33, 31)
SAGE = (108, 138, 114)
TERRA = (191, 119, 91)
OCHRE = (197, 154, 74)
MUTED = (112, 106, 96)
LINE = (228, 221, 209)


def fnt(p, s):
    return ImageFont.truetype(p, s)


def main():
    img = Image.new("RGB", (W, H), PAPER)
    # --- halos doux
    blobs = Image.new("RGB", (W, H), PAPER)
    d = ImageDraw.Draw(blobs)
    d.ellipse([-180, -220, 300, 260], fill=SAGE)
    d.ellipse([840, -160, 1420, 400], fill=TERRA)
    d.ellipse([380, 430, 780, 800], fill=OCHRE)
    blobs = blobs.filter(ImageFilter.GaussianBlur(120))
    img = Image.blend(img, blobs, 0.14)

    # --- papier posé à droite
    sheet = Image.new("RGBA", (372, 492), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sheet)
    sd.rounded_rectangle([2, 2, 370, 490], radius=20, fill=(255, 254, 251, 255),
                         outline=(*LINE, 255), width=2)
    # texte de la couverture
    for txt, f, y, col, sp in [
        ("GUIDE PRATIQUE", fnt(MONT_SB, 15), 62, SAGE, 4),
    ]:
        total = sum(sd.textlength(c, font=f) + sp for c in txt) - sp
        x = (372 - total) / 2
        for c in txt:
            sd.text((x, y), c, font=f, fill=(*col, 255))
            x += sd.textlength(c, font=f) + sp
    sd.rounded_rectangle([156, 96, 216, 100], radius=2, fill=(*TERRA, 255))
    t = "Bien commencer"
    size = 42
    while size > 20 and sd.textlength(t, font=fnt(C059_B, size)) > 300:
        size -= 1
    f = fnt(C059_B, size)
    sd.text((186, 140), t, font=f, fill=(*INK, 255), anchor="mm")
    sd.text((186, 252), "2027", font=fnt(C059_B, 128), fill=(*TERRA, 255), anchor="mm")
    sd.line([70, 330, 302, 330], fill=(*LINE, 255), width=2)
    sd.text((186, 368), "Le plan clair pour", font=fnt(C059_I, 21), fill=(*MUTED, 255), anchor="mm")
    sd.text((186, 396), "bien démarrer janvier.", font=fnt(C059_I, 21), fill=(*MUTED, 255), anchor="mm")
    x = 122
    for c in "ÉDITION 2027":
        sd.text((x, 444), c, font=fnt(MONT_SB, 11), fill=(*SAGE, 255))
        x += sd.textlength(c, font=fnt(MONT_SB, 11)) + 2.6

    # ombre + pose tournée
    sh = Image.new("RGBA", (460, 560), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle([50, 50, 418, 540], radius=24, fill=(70, 56, 40, 70))
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    sheet = sheet.rotate(-5, expand=True, resample=Image.BICUBIC)
    img.paste(sh, (800, 68), sh)
    img.paste(sheet, (798, 62), sheet)

    # --- pièces décoratives
    d = ImageDraw.Draw(img)
    d.ellipse([772, 30, 794, 52], fill=OCHRE)
    d.ellipse([1090, 560, 1110, 580], fill=SAGE)

    # --- texte gauche
    x0 = 88
    # kicker
    d.rectangle([x0, 112, x0 + 38, 114], fill=SAGE)
    kx = x0 + 52
    kf = fnt(MONT_SB, 16)
    for c in "STUDIO 27 · GUIDE GRATUIT 2027":
        d.text((kx, 104), c, font=kf, fill=SAGE)
        kx += d.textlength(c, font=kf) + 3.4

    d.text((x0, 164), "Ton année,", font=fnt(C059_B, 84), fill=INK)
    d.text((x0, 254), "noir sur blanc.", font=fnt(C059_I, 84), fill=TERRA)

    d.text((x0, 386), "Trois étapes pour bien démarrer :", font=fnt(C059_R, 27), fill=(70, 65, 58))
    d.text((x0, 422), "Clarifier · Installer · Avancer", font=fnt(MONT_SB, 21), fill=MUTED)

    # petit bouton
    pill = [x0, 484, x0 + 300, 544]
    d.rounded_rectangle(pill, radius=30, fill=INK)
    d.text((x0 + 32, 514), "Guide PDF gratuit", font=fnt(MONT_SB, 18), fill=(252, 249, 243), anchor="lm")
    d.text((x0 + 252, 514), "→", font=fnt(MONT_SB, 22), fill=(252, 249, 243), anchor="mm")

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, quality=92)
    print("written", OUT, img.size)


if __name__ == "__main__":
    main()
