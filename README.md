# Jelajah Antariksa — game 3D dari GPT 6.3 Astra

Game web 3D eksplorasi luar angkasa dalam satu file HTML (Three.js).

Dibuat dengan **GPT 6.3 Astra** (reasoning extra high, ChatGPT Plus / Codex) dari PRD yang ada di repo ini: [`jelajah-antariksa-PRD.md`](jelajah-antariksa-PRD.md).

## Isi repo

| File | Isi |
| --- | --- |
| `jelajah-antariksa.html` | Game-nya, satu file. Three.js dan font sudah ada di dalam file. |
| `jelajah-antariksa-PRD.md` | PRD yang dikasih ke model. |
| `index.html` + `assets/` | Landing page untuk game ini, termasuk trailer 20 detik (`assets/astra.mp4`). |

## Cara menjalankan

Buka `jelajah-antariksa.html` langsung di browser (Chrome, Edge, Safari, atau Firefox versi terbaru). Tidak perlu install atau build.

Landing page: buka `index.html`. Kalau browser menolak membuka file lokal, jalankan server statis dari folder ini lalu buka alamat yang muncul:

```bash
npx serve .
```
