function jumlahVolumeDuaBox(a,b){
    var volumeA;
    var volumeb;
    var total;

    volumeA = a * a * a;
    volumeb = b * b * b;
    total = volumeA + volumeb;
    return total;
}

alert(jumlahVolumeDuaBox(8,3));
alert(jumlahVolumeDuaBox(19,43));