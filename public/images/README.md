# Images

Aset visual hasil export dari FigCraft **Portfolio Landing — Gede Yoga**.
Bukan foto final — ini gambar placeholder dari desain, dipakai sampai pemilik punya file asli.

Semua berformat `.webp`, dua ukuran (`1x` dan `@2x`), sudah dikonversi dari source PNG
FigCraft lalu di-resize + dikompres (quality 85, method 6). Total ±457 KB.

| File | Dimensi 1x | Dimensi 2x | Sumber FigCraft | Dipakai di |
| --- | --- | --- | --- | --- |
| `portrait-gede-yoga.webp` | 350×330 | 700×660 | `Profile portrait` (12610) | Hero landing (grayscale) |
| `thumb-01.webp` | 350×210 | 700×420 | `Thumbnail` (12655) | Work row — Balimmo |
| `thumb-02.webp` | 350×210 | 700×420 | `Thumbnail` (12656) | Work row — Marketplace |
| `thumb-03.webp` | 350×210 | 700×420 | `Thumbnail` (12657) | Work row — Brand site |
| `hero-project.webp` | 720×280 | 1440×560 | `Field heroImage` (3757) | Cover project detail |
| `about-01.webp` | 330×220 | 660×440 | `Field aboutImage about-1.jpg` (3172) | About gallery 1 |
| `about-02.webp` | 330×220 | 660×440 | `Field aboutImage about-2.jpg` (3175) | About gallery 2 |

Aset root:

| File | Ukuran | Catatan |
| --- | --- | --- |
| `icon.png` | 512×512 | Favicon monogram `GY`, ink on paper, border 1px |
| `apple-icon.png` | 180×180 | Apple touch icon |
| `favicon.ico` | 16/32/48 | Fallback lama |
| `og-default.png` | 1200×630 | OG default, crop dari Hero landing FigCraft |
| `og-default.jpg` | 1200×630 | Versi JPEG (47 KB) untuk OG |

## Catatan penting

- **Portrait sudah grayscale** (filters saturation −1, contrast +15 di desain). Jangan di-apply
  filter CSS lagi — akan terlalu kontras.
- `thumb-01` **bukan** screenshot produk; itu gambar abstrak dari desain. Ganti bila ada
  screenshot asli.
- `portrait` dan `hero-project` diekspor dari node yang benar; `hero-project` di-crop 1440×560
  sesuai frame desain.
- OG default masih memuat teks hero dari FigCraft (termasuk copy dummy). Regenerasi dari
  `opengraph-image.tsx` setelah konten nyata siap.

## Cara regenerate

1. Di FigCraft, ekspor node ke PNG (1x dan 2x).
2. Konversi:

```bash
python -c "
from PIL import Image
im = Image.open('source.png').convert('RGB')
im.resize((W, H), Image.LANCZOS).save('out@2x.webp', 'WEBP', quality=85, method=6)
im.resize((W // 2, H // 2), Image.LANCZOS).save('out.webp', 'WEBP', quality=85, method=6)
"
```

3. Update tabel di atas.

## Mengganti dengan foto asli

Nama file dan rasio **harus** tetap sama agar `next/image` tidak perlu diubah:
portrait 35:33, thumb 5:3, hero project 36:14, about 3:2. Ganti isinya saja.