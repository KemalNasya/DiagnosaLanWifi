<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Gejala;
use App\Models\Penyakit;
use App\Models\Rule;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Seed Users
        User::create([
            'name' => 'Admin Pakar',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'User Biasa',
            'email' => 'user@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'user',
        ]);

        // 2. Seed Gejala
        $gejalas = [
            [
                'kode_gejala' => 'G01',
                'nama_gejala' => 'LED port switch/router tidak menyala',
                'deskripsi' => 'Lampu LED pada port ethernet di switch atau router mati saat kabel LAN dicolokkan.'
            ],
            [
                'kode_gejala' => 'G02',
                'nama_gejala' => 'Icon jaringan ada tanda seru (!) atau "No Internet"',
                'deskripsi' => 'Sistem operasi menampilkan ikon jaringan dengan peringatan segitiga kuning atau tulisan tidak ada koneksi internet.'
            ],
            [
                'kode_gejala' => 'G03',
                'nama_gejala' => 'IP address 169.254.x.x (APIPA) terdeteksi',
                'deskripsi' => 'Komputer mendapatkan IP otomatis di range APIPA, menandakan tidak mendapat alokasi IP dari DHCP server.'
            ],
            [
                'kode_gejala' => 'G04',
                'nama_gejala' => 'Tidak bisa ping default gateway',
                'deskripsi' => 'Pengujian koneksi ping ke alamat IP gateway/router menghasilkan Request Timed Out (RTO) atau Destination Host Unreachable.'
            ],
            [
                'kode_gejala' => 'G05',
                'nama_gejala' => 'Konflik IP di notifikasi Windows (Error: IP address conflict)',
                'deskripsi' => 'Sistem operasi memunculkan pop-up pemberitahuan bahwa ada perangkat lain yang memakai IP yang sama.'
            ],
            [
                'kode_gejala' => 'G06',
                'nama_gejala' => 'Tidak terdeteksi network adapter di Device Manager',
                'deskripsi' => 'Perangkat keras LAN card atau Wi-Fi card tidak muncul sama sekali di list Device Manager.'
            ],
            [
                'kode_gejala' => 'G07',
                'nama_gejala' => 'Driver adapter bertanda seru kuning di Device Manager',
                'deskripsi' => 'Network adapter terdeteksi tetapi memiliki tanda seru kuning, mengindikasikan crash driver atau driver tidak cocok.'
            ],
            [
                'kode_gejala' => 'G08',
                'nama_gejala' => 'DNS server not responding di Windows troubleshooter',
                'deskripsi' => 'Alat diagnosa sistem melaporkan bahwa server DNS tidak merespons permintaan resolusi nama.'
            ],
            [
                'kode_gejala' => 'G09',
                'nama_gejala' => 'Bisa ping IP address (misal 8.8.8.8) tapi tidak bisa buka website (domain)',
                'deskripsi' => 'Koneksi internet dasar aktif melalui IP, tetapi browser gagal membuka situs menggunakan nama domain (URL).'
            ],
            [
                'kode_gejala' => 'G10',
                'nama_gejala' => 'Koneksi putus-putus atau sering request timed out (RTO)',
                'deskripsi' => 'Aliran data tidak stabil, ditandai dengan ping yang naik turun tajam dan sering terputus sementara.'
            ],
            [
                'kode_gejala' => 'G11',
                'nama_gejala' => 'Sinyal Wi-Fi terdeteksi tapi tidak bisa konek',
                'deskripsi' => 'Nama SSID Wi-Fi muncul di daftar pencarian perangkat, namun selalu gagal saat dicoba untuk dihubungkan.'
            ],
            [
                'kode_gejala' => 'G12',
                'nama_gejala' => 'Kecepatan internet sangat lambat atau throughput rendah',
                'deskripsi' => 'Halaman website membutuhkan waktu sangat lama untuk dimuat atau download rate sangat rendah.'
            ],
            [
                'kode_gejala' => 'G13',
                'nama_gejala' => 'Error "Authentication failed" atau "Incorrect Password" saat konek Wi-Fi',
                'deskripsi' => 'Muncul kesalahan penolakan akses autentikasi saat menghubungkan ke jaringan nirkabel.'
            ],
            [
                'kode_gejala' => 'G14',
                'nama_gejala' => 'Lampu indikator (power/fiber) router mati atau berwarna merah',
                'deskripsi' => 'Indikator lampu pada hardware router menunjukkan adanya malfungsi sistem atau hilangnya koneksi fiber optik.'
            ],
            [
                'kode_gejala' => 'G15',
                'nama_gejala' => 'Semua perangkat di jaringan yang sama tidak bisa konek internet',
                'deskripsi' => 'Bukan hanya satu laptop/HP, melainkan seluruh perangkat di kantor/rumah kehilangan akses internet secara serentak.'
            ],
        ];

        foreach ($gejalas as $gejala) {
            Gejala::create($gejala);
        }

        // 3. Seed Penyakit
        $penyakits = [
            [
                'kode_penyakit' => 'P01',
                'nama_penyakit' => 'Kabel LAN putus/rusak',
                'deskripsi' => 'Kerusakan fisik atau sambungan pin tidak sempurna pada kabel ethernet UTP yang menghubungkan komputer ke switch/router.',
                'solusi' => 'Cek sambungan kabel LAN di kedua ujungnya, lakukan crimping ulang konektor RJ45 menggunakan tang crimping dan LAN tester, atau ganti dengan kabel LAN baru yang berfungsi.'
            ],
            [
                'kode_penyakit' => 'P02',
                'nama_penyakit' => 'IP Address konflik',
                'deskripsi' => 'Terjadi ketika dua atau lebih perangkat di dalam jaringan lokal yang sama dikonfigurasi dengan alamat IP yang identik.',
                'solusi' => 'Lakukan rilis dan perbarui IP (buka CMD lalu jalankan "ipconfig /release" dilanjutkan "ipconfig /renew"), atau ubah konfigurasi IPv4 ke otomatis (Obtain an IP address automatically).'
            ],
            [
                'kode_penyakit' => 'P03',
                'nama_penyakit' => 'Driver network adapter bermasalah',
                'deskripsi' => 'Driver perangkat keras LAN card atau Wi-Fi adapter rusak (corrupted), hilang, atau tidak kompatibel dengan OS yang digunakan.',
                'solusi' => 'Buka Device Manager, cari network adapter yang bermasalah, klik kanan dan pilih Uninstall Device, lalu restart komputer agar OS menginstal ulang driver default, atau download driver terbaru dari vendor laptop.'
            ],
            [
                'kode_penyakit' => 'P04',
                'nama_penyakit' => 'DHCP server tidak merespon',
                'deskripsi' => 'Router atau server DHCP lokal gagal/hang sehingga tidak memberikan alokasi IP dinamis ke klien, memaksa komputer menggunakan IP default APIPA.',
                'solusi' => 'Restart router atau modem yang bertindak sebagai DHCP server. Pastikan fitur DHCP server di router telah diaktifkan, atau atur IP address secara static sementara waktu untuk mengembalikan konektivitas.'
            ],
            [
                'kode_penyakit' => 'P05',
                'nama_penyakit' => 'DNS tidak merespon',
                'deskripsi' => 'Server DNS (Domain Name System) yang dikonfigurasi gagal menerjemahkan nama domain website menjadi alamat IP numerik.',
                'solusi' => 'Ubah pengaturan DNS server pada properti adapter jaringan Anda ke public DNS tepercaya, misalnya Google DNS (8.8.8.8 dan 8.8.4.4) atau Cloudflare DNS (1.1.1.1).'
            ],
            [
                'kode_penyakit' => 'P06',
                'nama_penyakit' => 'Router/switch mati atau hang',
                'deskripsi' => 'Perangkat keras jaringan utama (router, switch, atau modem ISP) mengalami kegagalan daya, panas berlebih (overheat), atau crash sistem.',
                'solusi' => 'Lakukan power cycle (cabut kabel daya router/switch, tunggu sekitar 30 detik, kemudian colokkan kembali). Periksa apakah indikator lampu normal kembali.'
            ],
            [
                'kode_penyakit' => 'P07',
                'nama_penyakit' => 'Sinyal Wi-Fi lemah',
                'deskripsi' => 'Jarak antara perangkat klien dengan Access Point terlalu jauh, atau terdapat halangan fisik (tembok tebal) dan interferensi frekuensi nirkabel.',
                'solusi' => 'Pindahkan posisi perangkat klien lebih dekat ke router Wi-Fi, ubah posisi antena router, gunakan Wi-Fi repeater/extender, atau ubah channel frekuensi Wi-Fi di halaman admin router ke channel yang sepi.'
            ],
            [
                'kode_penyakit' => 'P08',
                'nama_penyakit' => 'Password Wi-Fi salah / autentikasi gagal',
                'deskripsi' => 'Pengguna memasukkan security key Wi-Fi yang tidak cocok dengan security key yang terkonfigurasi di Access Point nirkabel.',
                'solusi' => 'Masuk ke pengaturan Wi-Fi di perangkat Anda, pilih nama Wi-Fi tersebut dan klik "Forget" (Lupakan Jaringan). Hubungkan kembali dan masukkan password baru yang benar dengan teliti.'
            ],
        ];

        foreach ($penyakits as $penyakit) {
            Penyakit::create($penyakit);
        }

        // 4. Seed Rules/Basis Pengetahuan (Many-to-Many)
        $rules = [
            // P01: Kabel LAN putus/rusak -> G01, G02, G04
            ['kode_penyakit' => 'P01', 'kode_gejala' => 'G01'],
            ['kode_penyakit' => 'P01', 'kode_gejala' => 'G02'],
            ['kode_penyakit' => 'P01', 'kode_gejala' => 'G04'],

            // P02: IP Address konflik -> G02, G05, G10
            ['kode_penyakit' => 'P02', 'kode_gejala' => 'G02'],
            ['kode_penyakit' => 'P02', 'kode_gejala' => 'G05'],
            ['kode_penyakit' => 'P02', 'kode_gejala' => 'G10'],

            // P03: Driver network adapter bermasalah -> G06, G07
            ['kode_penyakit' => 'P03', 'kode_gejala' => 'G06'],
            ['kode_penyakit' => 'P03', 'kode_gejala' => 'G07'],

            // P04: DHCP server tidak merespon -> G02, G03, G04
            ['kode_penyakit' => 'P04', 'kode_gejala' => 'G02'],
            ['kode_penyakit' => 'P04', 'kode_gejala' => 'G03'],
            ['kode_penyakit' => 'P04', 'kode_gejala' => 'G04'],

            // P05: DNS tidak merespon -> G02, G08, G09
            ['kode_penyakit' => 'P05', 'kode_gejala' => 'G02'],
            ['kode_penyakit' => 'P05', 'kode_gejala' => 'G08'],
            ['kode_penyakit' => 'P05', 'kode_gejala' => 'G09'],

            // P06: Router/switch mati atau hang -> G01, G14, G15
            ['kode_penyakit' => 'P06', 'kode_gejala' => 'G01'],
            ['kode_penyakit' => 'P06', 'kode_gejala' => 'G14'],
            ['kode_penyakit' => 'P06', 'kode_gejala' => 'G15'],

            // P07: Sinyal Wi-Fi lemah -> G10, G12
            ['kode_penyakit' => 'P07', 'kode_gejala' => 'G10'],
            ['kode_penyakit' => 'P07', 'kode_gejala' => 'G12'],

            // P08: Password Wi-Fi salah / autentikasi gagal -> G11, G13
            ['kode_penyakit' => 'P08', 'kode_gejala' => 'G11'],
            ['kode_penyakit' => 'P08', 'kode_gejala' => 'G13'],
        ];

        foreach ($rules as $rule) {
            Rule::create($rule);
        }
    }
}
