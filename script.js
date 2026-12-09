alert('mulai');
for(var i = 0; i < 5; i++) {
    alert('Hello World!');
}
alert('Selesai');

var angka = prompt('Masukan angka :');
if ( angka % 2 === 0){
    alert (angka + 'adalah bilangan GENAP');
} else{
    alert (angka + 'adalah bilangan GANJIL');
}

var nilaiAwal = 1;
while(nilaiAwal <= 10){
    console.log('Angkot No. ' + nilaiAwal + 'beroperasi dengan baik');
    nilaiAwal++;
}