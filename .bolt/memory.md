# Project memory

## Product intent & audience

- **AeroMed Logistik**: aplikasi mobile (Indonesia) untuk operasi drone pengantar obat/logistik medis; target pengembangan ke backend/IoT (Raspberry Pi 5, MQTT/WebSocket, Supabase) selanjutnya.
- Dua platform drone: **Platform A VTOL** (beban ≤1,5 kg) dan **Platform B Heavy-Lift X8** (≤20 kg); rekomendasi platform otomatis saat pemesanan.
- Alur utama: auth → order (pemilih koordinat + rekomendasi platform) → live tracking (telemetri, FPV, interkom) → handover via winch dengan bukti AI → riwayat → pengaturan akun.
- Telemetri: suhu box obat 3,8–4,5°C (DS18B20), 4 sensor obstacle, GPS, fase terbang, progres winch — saat ini disimulasikan lokal.
- Fitur order mendukung berbagi lokasi ala WhatsApp (lihat Keputusan).

## Brand personality & voice

- Bahasa Indonesia konsisten di seluruh teks, label, notifikasi, dan modal.
- Nuansa operasional/teknis presisi, terasa seperti aplikasi native.

## Visual design & UX direction

- **Mobile App Shell**: `max-w-[430px] min-h-screen mx-auto`, bersih seperti native; di desktop terpusat dengan bingkai halus. Desain dasar 390×844.
- **TopHeader** dan **BottomNavBar (5 tab: Dashboard, Order, Live, Handover, Riwayat)** sticky/fixed di dalam shell, tidak bergeser saat scroll.
- Layout, warna, tipografi harus 100% mengikuti desain Figma — tidak berubah saat refactoring.
- Stack: Vite + React + JSX, Tailwind, `lucide-react`; alias impor `@/` → `src/` (instruksi global ada di `.bolt/prompt`).

## Decisions, constraints & rationale

- Arsitektur modular per fitur:
  - `src/types/drone.ts` (User, DronePlatform, MissionOrder, TelemetryData, HandoverProof)
  - `src/context/AppContext.tsx` (state global: auth, armada, misi aktif, simulasi telemetri, riwayat — persist di **localStorage**, mudah diganti API/Supabase)
  - `src/services/droneTelemetryService.ts` (simulasi real-time terpisah dari UI; swap point ke MQTT/WebSocket)
  - `src/components/layout/` (MobileShell, TopHeader, BottomNavBar)
  - `src/features/{auth,dashboard,order,live,handover,history,account}`
- **Berbagi lokasi di order (baru)**: tombol "Bagikan Lokasi" pada pemilih koordinat mengambil lokasi perangkat (geolocation), membuka Web Share API (lembar berbagi native, pilihan WhatsApp); fallback: salin tautan lokasi ke clipboard. Koordinat yang dibagikan otomatis disimpan sebagai tujuan order. Tombol "Gunakan Lokasi Saya" juga memperbarui pin tujuan langsung.
- Autentikasi di context + localStorage; tanpa sandi/token mentah di kode atau memori. Halaman auth: Login, Register, ResetPassword; AccountSettings punya ubah/reset sandi, pilihan jaringan 4G/Satelit IoT, logout.
- Verifikasi wajib: tombol, form auth, navigasi tab, simulasi tracking, kontrol winch, filter riwayat bebas error impor; TypeScript + build produksi lulus pada refactor terakhir.
- Tampilan dianggap sudah ada (Figma); perubahan visual dilarang kecuali diminta eksplisit.

## Open questions & assumptions

- Tampilan Figma dibangun ulang dari referensi; kesesuaian visual diasumsikan diterima user.
- Backend belum ada: localStorage + simulasi adalah jembatan; endpoint Supabase/protokol MQTT (topik, payload) belum ditentukan.
- Kamera FPV, interkom, AI proof capture masih simulasi UI; integrasi hardware nyata belum dirancang.
- Detail skema auth backend (mis. Supabase Auth) belum diputuskan.
- Berbagi lokasi mengandalkan Web Share API + geolocation; fallback clipboard di desktop/perangkat tanpa dukungan — perilaku yang diinginkan user untuk produksi belum dikonfirmasi.