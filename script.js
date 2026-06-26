$(document).ready(function() {
    // FUNGSI UTAMA: Memastikan seluruh dokumen HTML sudah selesai dimuat oleh browser 
    // sebelum kode jQuery di bawah ini dijalankan. Jika ini dihapus, kode kemungkinan besar error/tidak berjalan.

    // ==========================================
    // 1. EFEK TEKS HOVER PADA TOMBOL DAFTAR
    // ==========================================
    // Menampilkan teks petunjuk saat kursor mouse masuk ke area tombol daftar (#btn)
    $("#btn").mouseenter(function() { 
        $("#info").text("Anda ingin mengirim data"); 
    });
    // Menghapus teks petunjuk saat kursor mouse keluar dari area tombol daftar (#btn)
    $("#btn").mouseleave(function() { 
        $("#info").text(""); 
    });
    /* 💡 MODIFIKASI ULANGAN: 
       - Jika ingin mengganti teksnya, cukup ubah teks di dalam .text("Teks Baru").
       - Jika bagian ini dihapus, tombol tetap berfungsi normal, hanya kehilangan efek teks petunjuk saja.
    */


    // ==========================================
    // 2. LOGIKA REAL-TIME PREVIEW UPLOAD PASFOTO
    // ==========================================
    // Mendeteksi ketika user memilih atau mengubah file gambar pada input (#foto)
    $("#foto").on("change", function() {
        let file = this.files[0]; // Mengambil data berkas pertama yang dimasukkan user
        
        if (file) { // Jika ada file yang dipilih
            let reader = new FileReader(); // Membuat objek untuk membaca file di lokal browser
            
            reader.onload = function(e) {
                $("#placeholderPreview").hide(); // Menyembunyikan icon kamera bawaan
                // Memasukkan data gambar ke tag #imgPreview lalu menampilkannya dengan efek memudar perlahan
                $("#imgPreview").attr("src", e.target.result).fadeIn(300); 
            };
            reader.readAsDataURL(file); // Membaca file sebagai URL data (Base64) agar bisa tampil di tag <img>
            $(this).valid(); // MEMAKSA jQuery mendeteksi ulang validasi foto (menghilangkan pesan error jika file valid)
        } else {
            clearFotoPreview(); // Jika user batal memilih file, jalankan fungsi pembersihan
        }
    });

    // Fungsi pembantu untuk mengosongkan area preview foto
    function clearFotoPreview() {
        $("#imgPreview").hide().attr("src", ""); // Sembunyikan gambar preview dan hapus link sumbernya
        $("#placeholderPreview").show(); // Tampilkan kembali icon kamera (placeholder)
    }


    // ==========================================
    // 3. CUSTOM METHOD VALIDASI (ATURAN BUATAN SENDIRI)
    // ==========================================
    // Membuat aturan validasi baru bernama "alphabetOnly" menggunakan Regex (Regular Expression)
    $.validator.addMethod("alphabetOnly", function(value, element) {
        // Aturan: Hanya menerima huruf besar (A-Z), huruf kecil (a-z), dan spasi (\s)
        return this.optional(element) || /^[a-zA-Z\s]+$/.test(value);
    }, "⚠️ Nama lengkap hanya diperbolehkan berisi kombinasi huruf alfabet.");
    /* 💡 MODIFIKASI ULANGAN:
       Jika guru meminta "Hanya boleh angka saja", regex-nya bisa diganti menjadi /^[0-9]+$/ 
    */


    // ==========================================
    // 4. INISIALISASI ATURAN VALIDASI UTAMA FORM
    // ==========================================
    // Mengaktifkan plugin jQuery Validate pada form pendaftaran (#formDaftar)
    let formValidator = $("#formDaftar").validate({
        // Pemicu validasi real-time saat user mengetik, berpindah kolom, atau mengklik opsi
        onkeyup: function(element) { $(element).valid(); },
        onfocusout: function(element) { $(element).valid(); },
        onclick: function(element) { $(element).valid(); },

        // ATURAN VALIDASI (RULES): Berdasarkan atribut 'name' pada tag HTML
        rules: {
            nim: { required: true, digits: true, minlength: 8 }, // Wajib diisi, harus angka, minimal 8 digit
            nama: { required: true, minlength: 5, alphabetOnly: true }, // Wajib diisi, minimal 5 huruf, pakai aturan kustom diatas
            email: { required: true, email: true }, // Wajib diisi, harus berformat email (mengandung '@')
            nohp: { required: true, digits: true, minlength: 10 }, // Wajib diisi, harus angka, minimal 10 digit
            jk: { required: true }, // Wajib dipilih salah satu (Radio Button)
            prodi: { required: true }, // Wajib dipilih (Dropdown select)
            alamat: { required: true, minlength: 10 }, // Wajib diisi, deskripsi minimal 10 karakter
            foto: { required: true, accept: "image/jpeg,image/jpg,image/png" } // Wajib upload, ekstensi file harus gambar
        },

        // PESAN ERROR CUSTOM (MESSAGES): Muncul jika aturan di bagian 'rules' dilanggar
        messages: {
            nim: {
                required: "⚠️ NIM tidak boleh dikosongkan!",
                digits: "⚠️ Input NIM hanya boleh berupa angka numerik!",
                minlength: "⚠️ Nomor induk mahasiswa minimal harus berjumlah 8 digit."
            },
            nama: {
                required: "⚠️ Nama lengkap tidak boleh dikosongkan!",
                minlength: "⚠️ Komponen nama mahasiswa minimal terdiri dari 5 karakter."
            },
            email: {
                required: "⚠️ Alamat email tidak boleh dikosongkan!",
                email: "⚠️ Penulisan format email tidak valid (harus menyertakan '@')."
            },
            nohp: {
                required: "⚠️ Nomor HP aktif wajib dilampirkan!",
                digits: "⚠️ Pengisian nomor HP hanya diizinkan menggunakan angka!",
                minlength: "⚠️ Nomor handphone minimal berukuran 10 digit angka."
            },
            jk: { required: "⚠️ Silakan pilih salah satu opsi jenis kelamin!" },
            prodi: { required: "⚠️ Silakan tentukan program studi pilihan kamu!" },
            alamat: {
                required: "⚠️ Alamat tempat tinggal tidak boleh kosong!",
                minlength: "⚠️ Deskripsi alamat rumah minimal harus diisi 10 karakter."
            },
            foto: {
                required: "⚠️ Pas foto wajah mahasiswa wajib diunggah!",
                accept: "⚠️ Format berkas ditolak! Hanya menerima tipe file JPG, JPEG, atau PNG."
            }
        },

        // MENGATUR POSISI MUNCULNYA PESAN ERROR
        errorPlacement: function(error, element) {
            // Jika yang error adalah input foto, masukkan pesan error ke dalam <div id="errorFotoPlace">
            if (element.attr("name") == "foto") {
                error.appendTo("#errorFotoPlace");
            // Jika yang error adalah input jenis kelamin (jk), masukkan ke <div id="errorJkPlace">
            } else if (element.attr("name") == "jk") {
                error.appendTo("#errorJkPlace");
            // Selain itu (NIM, Nama, dll), letakkan pesan error tepat di bawah/setelah input-nya secara otomatis
            } else {
                error.insertAfter(element);
            }
        },

        // SUBMIT HANDLER: Berjalan OTOMATIS jika tombol Daftar diklik DAN semua input lolos validasi
        submitHandler: function(form) {
            alert("Pendaftaran Anda Berhasil.");

            // PROSES TRANSFER DATA: Mengambil nilai dari form input (.val()) dan dipasang ke teks kartu hasil (.text())
            $("#resNim").text($("#nim").val());
            $("#resNama").text($("#nama").val());
            $("#resEmail").text($("#email").val());
            $("#resNohp").text($("#nohp").val());
            $("#resJk").text($("input[name='jk']:checked").val()); // Khusus radio, ambil yang statusnya tercentang (:checked)
            $("#resProdi").text($("#prodi").val());
            $("#resAlamat").text($("#alamat").val());
            $("#imgResult").attr("src", $("#imgPreview").attr("src")); // Salin gambar preview ke foto kartu hasil

            // ANIMASI TRANSISI ELEMEN
            $("#formDaftar").hide(); // Menyembunyikan form pendaftaran seketika
            $("#cardRingkasan").hide().slideDown(400); // Menampilkan kartu bukti pendaftaran dengan efek meluncur ke bawah (400ms)

            return false; // SANGAT PENTING: Mencegah browser me-refresh/reload halaman web setelah klik submit
        }
    });


    // ==========================================
    // 5. FITUR: TOMBOL CLEAR DATA FORM / RESET
    // ==========================================
    $("#btnReset").on("click", function() {
        // Memunculkan kotak konfirmasi (OK / Cancel)
        if (confirm("Apakah kamu yakin ingin menghapus dan mengosongkan seluruh isi formulir?")) {
            $("#formDaftar")[0].reset();    // Mengosongkan isian/tulisan di semua kolom form
            formValidator.resetForm();       // Menghapus semua notifikasi error warna merah yang sedang tampil
            clearFotoPreview();             // Mengembalikan preview foto ke logo kamera awal
            alert("Formulir Pendaftaran Berhasil Dihapus");
        }
    });


    // ==========================================
    // 6. TOMBOL KEMBALI EDIT DATA
    // ==========================================
    $("#btnEdit").on("click", function() {
        $("#cardRingkasan").hide(); // Sembunyikan kartu hasil
        $("#formDaftar").slideDown(400); // Tampilkan kembali formulir pendaftaran dengan efek meluncur ke bawah
    });


    // ==========================================
    // 7. FITUR: TOMBOL CETAK & UNDUH PDF
    // ==========================================
    $("#btnCetak").on("click", function() {
        window.print(); // Memanggil fitur/dialog cetak bawaan dari browser komputer/HP
    });

});