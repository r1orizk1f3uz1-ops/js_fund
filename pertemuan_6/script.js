// ===================
// 1. ALERT DAN FOR
// ===================

// kode alert dan for
alert('mulai');
for(var i = 0; i < 5; i++) {
    alert('Hello World!');
}
alert('Selesai');

// ===================
// 2. PROMPT DAN IF ELSE
// ===================

// kode prompt dan if else
var angka = prompt('Masukan angka :');
if ( angka % 2 === 0){
    alert (angka + 'adalah bilangan GENAP');
} else{
    alert (angka + 'adalah bilangan GANJIL');
}

// ===================
// 3. WHILE LOOP
// ===================

// kode while 
var jmAngkot = 10;
var noAngkot = 1;
while(noAngkot<= jmAngkot){
    console.log('Angkot No. ' + noAngkot + 'beroperasi dengan baik');
    noAngkot++;
}

// ==================
// 4. For loop
// ==================

//kode for
for( var nilaiAwal = 1; nilaiAwal <= 10; nilaiAwal++){
   console.log('hello world!') 
}