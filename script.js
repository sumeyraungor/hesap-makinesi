let ekran = document.getElementById("ekran");

function ekle(deger) {
    ekran.value += deger;
}

function temizle() {
    ekran.value = "";
}

function sil() {
    ekran.value = ekran.value.slice(0, -1);
}

function hesapla() {
    try {
        let sonuc = Function('"use strict"; return (' + ekran.value + ')')();

        if (!Number.isFinite(sonuc)) {
            ekran.value = "Hata";
        } else {
            ekran.value = sonuc;
        }
    } catch {
        ekran.value = "Hata";
    }
}