# Web App Bukti Perjalanan Dinas (Google Apps Script)

## Fitur
- Input nama, tujuan, nomor ST, tanggal mulai dan tanggal selesai.
- Durasi dihitung otomatis (tanggal mulai dan selesai dihitung inklusif).
- Wajib upload empat foto: START, IN, OUT, END.
- Foto disimpan ke Google Drive.
- Data tersimpan pada Google Spreadsheet.
- Riwayat perjalanan dan export Excel `.xlsx` per perjalanan, termasuk foto pada sheet bukti.

## Instalasi
1. Buat Google Spreadsheet baru di akun Google yang akan menjadi pemilik aplikasi.
2. Buka **Extensions / Ekstensi → Apps Script**.
3. Buat file `Code.gs`, lalu salin isi file `Code.gs` dari paket ini.
4. Tambahkan file HTML bernama `Index` (tanpa ekstensi), lalu salin isi `Index.html`.
5. Pada Apps Script, pilih fungsi `setup` lalu klik **Run/Jalankan**. Berikan izin akses Spreadsheet dan Google Drive.
6. Atur zona waktu project: **Project Settings → Time zone → (GMT+07:00) Jakarta**.
7. Klik **Deploy → New deployment → Web app**.
8. Execute as: **Me**. Who has access: pilih sesuai kebutuhan (misalnya Anyone dalam organisasi atau Anyone jika memang boleh diakses publik).
9. Klik Deploy, selesaikan otorisasi, lalu buka URL Web App.

## Cara penggunaan
- Isi informasi perjalanan.
- Pilih tanggal mulai dan tanggal selesai. Durasi dihitung otomatis termasuk kedua tanggal.
- Upload keempat foto.
- Klik Simpan Perjalanan.
- Pada bagian Riwayat, klik Export untuk membuat file Excel berisi ringkasan dan empat foto.

## Catatan penting
- Export membuat file `.xlsx` di folder Google Drive `Dokumentasi Perjalanan Dinas` dan membuka tautan unduhnya.
- File foto diberi akses **Anyone with the link – Viewer** agar dokumentasi dapat diproses dan dibuka. Jika aplikasi digunakan untuk dokumen internal/rahasia, ubah kebijakan sharing di fungsi `saveTrip` dan pastikan hak akses pengguna sesuai kebijakan instansi.
- Deploy sebagai **Execute as: Me** berarti operasi Drive/Spreadsheet dilakukan menggunakan akun pemilik deployment.
- Untuk perubahan kode setelah deploy: **Deploy → Manage deployments → Edit → New version → Deploy**.
- Ukuran upload dibatasi 5 MB per foto pada antarmuka. Untuk kestabilan, gunakan JPG/PNG terkompresi.
- Perhitungan durasi memakai hitungan kalender inklusif. Contoh 17–18 September = 2 hari.




## ======================================================================
# PROGRAM KERJA INOVASI DIGITAL
## APLIKASI BUKTI PERJALANAN DINAS PPNPN BERBASIS WEB

### 1. Latar Belakang

Dalam pelaksanaan tugas kedinasan, pegawai non-ASN (PPNPN) yang melaksanakan perjalanan dinas diwajibkan untuk menyampaikan bukti dokumentasi perjalanan dinas berupa foto pada beberapa tahapan, yaitu foto keberangkatan (START), foto tiba di lokasi tujuan (IN), foto meninggalkan lokasi tujuan (OUT), dan foto kembali (END).

Namun, dalam pelaksanaannya masih terdapat kendala, khususnya bagi sebagian pegawai non-ASN yang belum memiliki kemampuan atau keterampilan dalam mengoperasikan komputer dan menggunakan aplikasi digital. Kondisi tersebut menyebabkan beberapa pegawai mengalami kesulitan dalam menginput dan mengunggah foto sebagai bukti pelaksanaan perjalanan dinas.

Akibatnya, mereka sering kali harus meminta bantuan kepada rekan kerja, khususnya kepada Bang Anshar, untuk melakukan proses penginputan dan pengunggahan dokumentasi tersebut.

Melihat kondisi tersebut, muncul inisiatif untuk menghadirkan solusi melalui pemanfaatan teknologi informasi berupa **Aplikasi Bukti Perjalanan Dinas PPNPN Berbasis Web** yang dirancang agar proses administrasi menjadi lebih mudah, praktis, terstruktur, dan efisien.

### 2. Tujuan Program

Program ini bertujuan untuk:

1. Mempermudah pegawai non-ASN dalam menyampaikan dokumentasi perjalanan dinas.
2. Mengurangi ketergantungan pegawai terhadap bantuan orang lain dalam proses administrasi.
3. Meningkatkan efektivitas dan efisiensi pengelolaan bukti perjalanan dinas.
4. Mewujudkan dokumentasi perjalanan dinas yang tertib, terstruktur, dan mudah ditelusuri.
5. Mendorong pemanfaatan teknologi digital dalam mendukung pelaksanaan tugas administrasi perkantoran.

### 3. Bentuk Inovasi dan Pelaksanaan

Inovasi yang dikembangkan adalah aplikasi berbasis web yang memungkinkan proses penginputan bukti perjalanan dinas dilakukan secara digital melalui perangkat yang terhubung dengan internet.

Fitur utama aplikasi meliputi:

- **Formulir Perjalanan Dinas:** Pengisian identitas pegawai, tujuan perjalanan, nomor Surat Tugas (ST), tanggal mulai, dan tanggal selesai perjalanan dinas.
- **Perhitungan Durasi Otomatis:** Sistem menghitung lama perjalanan dinas berdasarkan tanggal yang diinput.
- **Unggah Dokumentasi Foto:** Pegawai dapat mengunggah empat jenis dokumentasi, yaitu START, IN, OUT, dan END.
- **Penyimpanan Terpusat:** Data perjalanan dinas dan foto tersimpan secara terstruktur pada Google Spreadsheet dan Google Drive.
- **Riwayat Perjalanan Dinas:** Memudahkan pencarian dan pemeriksaan kembali data perjalanan dinas yang telah diinput.
- **Ekspor Bukti Perjalanan Dinas:** Data dapat diekspor menjadi dokumen Excel yang dilengkapi dokumentasi foto sebagai bukti pendukung.

### 4. Manfaat Program

Dengan adanya aplikasi ini, diharapkan pegawai non-ASN dapat menyampaikan bukti perjalanan dinas dengan lebih mudah tanpa harus selalu meminta bantuan rekan kerja untuk melakukan penginputan.

Bagi pengelola administrasi, aplikasi ini membantu mengurangi pekerjaan berulang, mempercepat proses pengumpulan dokumentasi, serta mempermudah pengarsipan dan penelusuran bukti perjalanan dinas.

Selain itu, inovasi ini menjadi salah satu bentuk penerapan transformasi digital dalam lingkungan kerja, khususnya dalam meningkatkan kualitas pelayanan administrasi internal.

### 5. Dampak yang Diharapkan

1. **Efisiensi waktu:** Proses pengumpulan dan pengelolaan bukti perjalanan dinas menjadi lebih cepat.
2. **Kemandirian pegawai:** Pegawai yang sebelumnya mengalami kesulitan menggunakan komputer dapat memperoleh sarana penginputan yang lebih sederhana dan mudah dipahami.
3. **Tertib administrasi:** Dokumentasi perjalanan dinas tersimpan secara sistematis dan mudah diperiksa.
4. **Transparansi dan akuntabilitas:** Setiap perjalanan dinas memiliki dokumentasi pendukung yang dapat ditelusuri.
5. **Peningkatan literasi digital:** Mendorong pegawai untuk mulai terbiasa memanfaatkan teknologi dalam pekerjaan sehari-hari.

### 6. Komitmen dan Nilai Keteladanan

Inovasi ini dilandasi oleh kepedulian terhadap kesulitan yang dihadapi rekan kerja serta keinginan untuk memberikan solusi yang bermanfaat bagi lingkungan organisasi.

Pegawai teladan tidak hanya dinilai dari kemampuan menyelesaikan pekerjaan pribadi, tetapi juga dari inisiatif, kepedulian, kreativitas, dan kontribusinya dalam membantu meningkatkan efektivitas kerja bersama.

Melalui pengembangan aplikasi ini, diharapkan tercipta lingkungan kerja yang lebih adaptif terhadap teknologi, saling membantu, dan memiliki budaya kerja yang berorientasi pada pelayanan serta perbaikan berkelanjutan.

### 7. Tampilan Aplikasi

<img width="1596" height="860" alt="Image" src="https://github.com/user-attachments/assets/3018f471-06ad-42c0-bac9-9069b651e4a8" />

<img width="1588" height="857" alt="Image" src="https://github.com/user-attachments/assets/b72b0ee5-f4f3-42a5-802c-2120d6e2303b" />

<img width="1592" height="807" alt="Image" src="https://github.com/user-attachments/assets/5c0ffc27-4c97-4156-ab9f-d40db7a28707" />

<img width="734" height="255" alt="Image" src="https://github.com/user-attachments/assets/74ac13d6-e7d7-454b-b20f-87f4112edd68" />

<img width="466" height="641" alt="Image" src="https://github.com/user-attachments/assets/0d8dd030-0269-46f2-9629-0fe426f5f468" />

**Penutup**

Aplikasi Bukti Perjalanan Dinas PPNPN merupakan bentuk inovasi sederhana yang berangkat dari permasalahan nyata di lingkungan kerja. Berawal dari kondisi ketika rekan-rekan pegawai non-ASN harus meminta bantuan untuk mengunggah foto dokumentasi perjalanan dinas, lahirlah gagasan untuk menyediakan sistem yang dapat mempermudah proses tersebut.

Inovasi ini menjadi wujud nyata bahwa kontribusi terhadap organisasi tidak harus selalu melalui program besar, tetapi dapat dimulai dari kepekaan melihat permasalahan sehari-hari dan keberanian menghadirkan solusi yang memberikan manfaat bagi banyak orang.
