let jumlahKlik = 0;

// Fungsi untuk menghitung klik
function hitung() {
    jumlahKlik++;
    document.getElementById('counter').innerHTML = jumlahKlik + ' kali diklik';
    
    // Efek getar dikit (kalau support)
    if (navigator.vibrate) {
        navigator.vibrate(10);
    }
}

// Muat ulang counter dari localStorage kalau ada
document.addEventListener('DOMContentLoaded', function() {
    const tersimpan = localStorage.getItem('jumlahKlik');
    if (tersimpan) {
        jumlahKlik = parseInt(tersimpan);
        document.getElementById('counter').innerHTML = jumlahKlik + ' kali diklik';
    }
});

// Simpan ke localStorage setiap kali klik
document.addEventListener('click', function() {
    localStorage.setItem('jumlahKlik', jumlahKlik);
});

// Service worker registration (buat offline nanti)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('sw.js').then(function(registration) {
            console.log('ServiceWorker registered');
        }, function(err) {
            console.log('ServiceWorker failed: ', err);
        });
    });
}