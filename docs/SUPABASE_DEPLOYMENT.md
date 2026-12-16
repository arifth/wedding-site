# SOP Deployment Supabase (RSVP)

Panduan men-deploy backend konfirmasi kehadiran: tabel `rsvps` dan Edge Function `submit-rsvp`.

| Bagian | Lokasi di repo |
|---|---|
| Migrasi tabel | `supabase/migrations/20261213000000_create_rsvps.sql` |
| Migrasi kolom moderasi | `supabase/migrations/20261214000000_rsvps_hidden.sql` |
| Edge Function (simpan) | `supabase/functions/submit-rsvp/index.ts` |
| Edge Function (daftar ucapan) | `supabase/functions/list-rsvps/index.ts` |
| Pemanggil di frontend | `src/lib/rsvp.js` |

Alur data: form RSVP → `POST {SUPABASE_URL}/functions/v1/submit-rsvp` → fungsi memvalidasi → upsert ke tabel `rsvps` memakai service role. Tabel memakai RLS tanpa kebijakan, jadi browser tidak bisa membaca atau menulis tabel secara langsung.

## 1. Prasyarat

- Akun Supabase dan satu project (catat **Project Ref**, yaitu bagian depan URL `https://<ref>.supabase.co`).
- Supabase CLI: `brew install supabase/tap/supabase`, lalu cek dengan `supabase --version`.
- Login CLI: `supabase login`.
- Akses ke repo GitHub `arifth/wedding-site` (menu Settings → Secrets).

## 2. Buat tabel

Pilih salah satu.

**A. SQL Editor (paling mudah)**
1. Buka Dashboard → **SQL Editor** → New query.
2. Tempel seluruh isi `supabase/migrations/20261213000000_create_rsvps.sql`, lalu **Run**.
3. Ulangi untuk `supabase/migrations/20261214000000_rsvps_hidden.sql` (menambah kolom `hidden` untuk moderasi ucapan). Urutan harus sesuai nama file.

**B. CLI**
```bash
supabase link --project-ref <ref>
supabase db push
```
Perintah ini meminta database password project. Kalau CLI mengeluh belum ada `supabase/config.toml`, jalankan `supabase init` sekali dari root repo. Perintah itu tidak menimpa folder `migrations` dan `functions`.

**Cek:** Dashboard → Table Editor → tabel `rsvps` muncul, dan ikon RLS menunjukkan aktif.

## 3. Deploy Edge Function

```bash
supabase functions deploy submit-rsvp --project-ref <ref>
supabase functions deploy list-rsvps --project-ref <ref>
```

`list-rsvps` dipakai seksi "Ucapan & Doa" di situs. Fungsi ini hanya mengembalikan nama, status hadir, pesan, dan tanggal (maksimal 100 terbaru), tanpa jumlah tamu dan tanpa `invited_as`. Entri dengan `hidden = true` tidak ikut tampil.

Kedua fungsi memakai JWT bawaan (`verify_jwt` aktif). Setiap permintaan wajib membawa anon key, dan `src/lib/rsvp.js` sudah mengirimnya. Jangan menambahkan `--no-verify-jwt`.

### Secret (opsional)

`SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` disediakan otomatis oleh Supabase. Tidak perlu diisi.

Origin yang boleh memanggil fungsi (CORS) bawaannya `https://undangan.arifth.my.id` dan `http://localhost:5173`. Untuk mengubahnya:
```bash
supabase secrets set ALLOWED_ORIGINS="https://undangan.arifth.my.id,http://localhost:5173" --project-ref <ref>
```
Setelah mengubah secret, deploy ulang fungsi.

## 4. Isi variabel frontend

Ambil dua nilai dari Dashboard → **Project Settings → API**:
- **Project URL** → `VITE_SUPABASE_URL`. Isi hanya `https://<ref>.supabase.co`, tanpa `/functions/v1/...`. Kode mengambil bagian origin-nya saja, tapi nilai yang bersih lebih aman.
- **anon public key** → `VITE_SUPABASE_ANON_KEY`

**Produksi (GitHub Actions):** Settings → Secrets and variables → Actions → New repository secret. Buat `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`. Workflow `.github/workflows/deploy.yml` meneruskannya ke langkah build.

**Lokal:** salin `.env.example` menjadi `.env.local`, isi dua nilai tadi, lalu jalankan `npm run dev`. File `.env*` sudah diabaikan git.

> Nilai `VITE_*` ikut masuk ke bundle JavaScript dan terlihat oleh siapa pun. Itu wajar untuk anon key. **Jangan pernah** memasukkan `service_role` key ke variabel `VITE_*`, ke repo, atau ke chat.

## 5. Uji

**Langsung ke fungsi**
```bash
curl -i -X POST "https://<ref>.supabase.co/functions/v1/submit-rsvp" \
  -H "Content-Type: application/json" \
  -H "apikey: <ANON_KEY>" \
  -H "Authorization: Bearer <ANON_KEY>" \
  -d '{"name":"Tes Tamu","guests":2,"attending":true,"message":"Selamat!","invitedAs":"Tes"}'
```
Harapannya `HTTP 200` dengan `{"ok":true}`. Baris baru muncul di Table Editor. Kirim ulang dengan nama yang sama (huruf besar atau kecil tidak berpengaruh) dan pastikan barisnya diperbarui, bukan bertambah.

**Kasus gagal yang perlu dicoba**

| Kiriman | Hasil |
|---|---|
| tanpa `name` | `400` "Nama wajib diisi." |
| `guests: 99` | `400` "Jumlah tamu tidak valid." |
| `attending: "ya"` | `400` "Status kehadiran tidak valid." |
| tanpa header `Authorization` | `401` |
| isi field `website` | `200`, tapi tidak ada baris baru (jebakan bot) |

**Dari situs:** buka `https://undangan.arifth.my.id/?to=Tes+Tamu`, buka undangan, kirim RSVP, lalu cek tabel. Hapus baris uji setelahnya.

## 6. Melihat data

- Dashboard → **Table Editor → rsvps**. Bisa diekspor ke CSV lewat tombol Export.
- Ringkasan lewat SQL Editor:
```sql
select count(*) filter (where attending)  as hadir,
       count(*) filter (where not attending) as tidak_hadir,
       coalesce(sum(guests) filter (where attending), 0) as total_tamu
from public.rsvps;
```

### Moderasi ucapan

Untuk menyembunyikan ucapan dari situs: Table Editor → `rsvps` → ubah kolom `hidden` menjadi `true` pada barisnya. Perubahan terlihat di situs dalam sekitar 30 detik (cache fungsi).

## 7. Update berikutnya

| Perubahan | Langkah |
|---|---|
| Kode fungsi | edit `index.ts`, lalu `supabase functions deploy submit-rsvp --project-ref <ref>` |
| Struktur tabel | buat file migrasi baru (`supabase migration new <nama>`), lalu `supabase db push`. Jangan mengedit migrasi lama. |
| Frontend | merge ke `main`, workflow GitHub Actions yang men-deploy |

Fungsi dan frontend dideploy terpisah. Kalau kontrak data berubah, deploy fungsinya lebih dulu.

## 8. Troubleshooting

| Gejala | Penyebab dan solusi |
|---|---|
| Form menampilkan "Layanan konfirmasi belum dikonfigurasi." | `VITE_SUPABASE_*` kosong saat build. Isi secret GitHub, lalu jalankan ulang workflow deploy. |
| Error CORS di console browser | Origin situs tidak ada di `ALLOWED_ORIGINS`. Atur secret, lalu deploy ulang fungsi. |
| `401` dari fungsi | Header `apikey` atau `Authorization` hilang, atau anon key salah project. |
| `500` "Konfirmasi gagal disimpan" | Tabel belum dibuat atau migrasi belum jalan. Lihat Dashboard → Edge Functions → `submit-rsvp` → **Logs**. |
| Data baru tidak muncul | Cek filter di Table Editor, dan pastikan Anda melihat project yang benar. |

## 9. Keamanan

- `service_role` key hanya hidup di dalam Supabase (secret otomatis fungsi). Jangan disalin ke mana pun.
- Jangan menambahkan kebijakan RLS yang mengizinkan `anon` membaca `rsvps`. Tabel ini berisi nama dan ucapan tamu.
- Fungsi belum punya pembatasan jumlah permintaan per IP. Kalau ada penyalahgunaan, tambahkan rate limit atau Cloudflare Turnstile.
- Kalau anon key atau service role key terlanjur terekspos, rotasi lewat Project Settings → API.
