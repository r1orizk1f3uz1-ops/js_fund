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

var jmAngkot = 10;
var noAngkot = 1;
while(noAngkot<= jmAngkot){
    console.log('Angkot No. ' + noAngkot + 'beroperasi dengan baik');
    noAngkot++;
}