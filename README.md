# MizuDeck

Media server pribadi untuk menonton film dan series dari koleksi sendiri.
File hasil unduhan dimasukkan ke folder media di server, lalu ditonton lewat browser tanpa memenuhi penyimpanan perangkat.

> Proyek ini untuk penggunaan pribadi. Jangan dibuka ke publik dan jangan dibagikan ke orang lain.

## Fitur

- Pindai folder media otomatis (film dan batch series, dikenali dari pola nama seperti `S01E03`)
- Poster, sinopsis, dan metadata dari TMDB
- Streaming dengan HTTP Range, bisa seek tanpa mengunduh penuh
- Lanjutkan menonton (progres per episode)
- Daftar tonton
- Subtitle (`.srt` dikonversi ke `.vtt`), pilihan audio dan kualitas
- Login dan pengaturan pemutaran
- Remux/transcoding dengan FFmpeg untuk format yang tidak didukung browser (MKV, HEVC)

## Teknologi

| Bagian | Pilihan |
|---|---|
| Backend | Java + Spring Boot (Gradle Kotlin DSL) |
| Frontend | React + Vite (khusus PC) |
| Database | MySQL (migrasi dengan Flyway) |
| Media | FFmpeg |
| Metadata | TMDB API |
| Deploy | Docker (opsional) |

## Struktur folder

```
mizudeck/
├── .github/workflows/   CI
├── docs/                api, database, design, architecture
├── scripts/             dev, deploy, backup
├── docker/              server, web, nginx
├── storage/             media, subtitles, cache (tidak ikut git)
├── server/              backend Spring Boot (proyek Gradle sendiri)
│   └── src/
│       ├── main/java/com/mizudeck/server/
│       │   ├── config/        keamanan, CORS, properti aplikasi
│       │   ├── common/        exception, response, util
│       │   ├── auth/          login dan token
│       │   ├── user/
│       │   ├── library/       pemindai folder dan pembaca nama file
│       │   ├── movie/
│       │   ├── series/        series, musim, episode
│       │   ├── metadata/      klien TMDB
│       │   ├── streaming/     streaming dengan Range
│       │   ├── transcoding/   FFmpeg
│       │   ├── subtitle/      konversi srt ke vtt
│       │   ├── watchlist/
│       │   ├── progress/      lanjutkan menonton
│       │   └── settings/
│       ├── main/resources/db/migration/
│       └── test/
└── web/                 frontend React
    └── src/             app, api, components, features, pages,
                         hooks, store, styles, types, utils
```

Tiap paket fitur di `server` berisi lapisan sendiri (controller, service, repository, entity, dto) sesuai kebutuhannya.

## Layar

Beranda, Film, Series, Daftar tonton, Pengaturan, Detail, dan Player.
Mockup ada di `docs/design/`.

## Memulai

### Server

Buat proyek lewat https://start.spring.io dengan:

- Project: Gradle - Kotlin
- Language: Java
- Group: `com.mizudeck`, Artifact: `server`, Package name: `com.mizudeck.server`
- Dependencies: Spring Web, Spring Security, Spring Data JPA, Validation, MySQL Driver, Flyway Migration (tambahkan juga library `flyway-mysql` di `build.gradle.kts`)

Ekstrak hasilnya ke dalam folder `server/` (gabungkan dengan folder yang sudah ada, jangan menimpa kerangka paketnya).

### Web

Dari folder `web/`, buat proyek React dengan Vite, lalu pasang dependensi yang dibutuhkan.

## Konfigurasi

Salin `.env.example` menjadi `.env`, lalu isi:

- lokasi folder media
- kunci API TMDB
- rahasia JWT untuk login
- koneksi database

## Urutan pengerjaan

1. Backend: pindai folder, simpan metadata ke database, endpoint streaming dengan Range
2. Frontend: daftar judul dan halaman player
3. Integrasi TMDB (poster dan sinopsis)
4. Login, progres tontonan, daftar tonton, subtitle
5. Upload dari browser dan transcoding/HLS

## Catatan

- Film dan file media tidak pernah masuk git (lihat `.gitignore`).
- Server wajib memakai login. Untuk akses dari luar rumah, pakai VPN pribadi seperti Tailscale, bukan membuka port ke internet.
