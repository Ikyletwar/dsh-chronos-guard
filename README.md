# dsh-chronos-guard

ChronosGuard — kontrol anggaran waktu (work-time budget) yang presisi dan ultra-ringan untuk sesi kerja AI di DeepSeek Harness.

## Fitur Utama

- **Jam per sesi** — satu clock monotonic per sesi (fallback global), default 15 menit, batas 0.5–1440 menit.
- **Tool `chronos`** — aksi `status`, `set`, `extend` (wajib alasan), dan `stop`.
- **Hard stop otomatis** — saat waktu habis, agent menerima pesan STOP dan tool dikunci hingga sesi diperpanjang atau dihentikan.
- **Peringatan dini** — status warning saat sisa waktu ≤15% anggaran.
- **Konteks prompt satu baris** — sisa waktu disuntikkan sekali per langkah model.
- **Widget lokal** — timeline, play/pause, set budget, extend, dan stop lewat bridge `/api/dsh-chronos-guard/state` dengan guard same-origin.
- **Tanpa dependensi** — satu timer 1 detik, counter monotonic, tanpa library eksternal.

## Cara Instalasi

1. Letakkan folder ini di workspace, misalnya `~/Dokumen/deepseek-harness/default-workspace/chronos-guard-bundle`.
2. Di profil DSH aktif (`~/.dsh/profiles/<profil>/package.json`), tambahkan:
   ```json
   "@local/dsh-chronos-guard": "link:/path/ke/chronos-guard-bundle"
   ```
3. Tambahkan `"@local/dsh-chronos-guard"` ke `dsh.profile.bundles`.
4. Restart DSH dan refresh Web GUI.

## Contoh Penggunaan

Agent memanggil tool `chronos`:

```json
{ "action": "set", "minutes": 30 }
{ "action": "status" }
{ "action": "extend", "minutes": 10, "reason": "Menyelesaikan verifikasi build" }
{ "action": "stop" }
```

Widget ChronosGuard muncul di UI dan dapat dipakai untuk pause/play timer, mengubah budget, atau menghentikan sesi.

## Struktur File

- `index.js` — host plugin: clock per sesi, tool `chronos`, konteks prompt, bridge HTTP
- `client.js` — widget ChronosGuard
- `cordis.patch.yml` — penyisipan bundle
- `locale/*.json` — teks UI
- `docs/widget.png` — tangkapan layar widget
- `icon.svg` — ikon plugin
