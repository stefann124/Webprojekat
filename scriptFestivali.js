

document.addEventListener('DOMContentLoaded', (event) => {

    
    

// URL projekta - Obratiti paznju da je uklonjen znak / sa kraja!
var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';

var glavniHeader = document.getElementById("glavni-header");
var H2Header = document.getElementById("h2-header");
var GlavniOpis = document.getElementById("glavni-opis");
var t_naziv = document.getElementById("t-naziv");
var t_opis = document.getElementById("t-opis");
var t_tip = document.getElementById("t-tip");
var t_prevoz = document.getElementById("t-prevoz");
var t_cijena = document.getElementById("t-cijena");
var t_osoba = document.getElementById("t-osoba");
var t_prvaSlika = document.getElementById("prva-slika")
var t_drugaSlika = document.getElementById("druga-slika")





function VratiPrvi() {
    var request = new XMLHttpRequest();

    request.onreadystatechange = function () {
        if (this.readyState == 4) {
            if (this.status == 200) {
                
                

                var festivali = JSON.parse(request.responseText);
                

                // Izvajanje svakog pojedinacnog automobila iteriranjem kroz atribute objekta
               

                       
                        var festival;


                        
                        festival_trazen_id = festivali["otvoren"];

                        var festivali_svi = festivali["festivali"];

                        for(var id in festivali_svi){
                            var grupa = festivali_svi[id];

                            for(var id_jednog in grupa){
                                    if(id_jednog == festival_trazen_id){
                                        festival = grupa[id_jednog];
                                    }
                            }
                        }




                        promjeni(festival)
                        
                        return



                   
            } else {
                alert('Error occurred. Cars could not be loaded.')
            }
        }
    }

    request.open('GET', firebaseUrl + '.json');
    request.send();
};



 function promjeni(Festival){
    console.log("UDJOSMO U FUNKCIJU KUME");
    var cena = Festival["cena"];
    var maxOsoba = Festival["maxOsoba"];
    var naziv = Festival["naziv"];
    var opis = Festival["opis"];
    var prevoz = Festival["prevoz"];
    var tip = Festival["tip"];
    var slike = Festival["slike"];

    glavniHeader.innerText = naziv;
    H2Header.innerText = naziv;
    GlavniOpis.innerText = opis;
    t_naziv.innerText = naziv;
    t_opis.innerText = naziv;
    t_tip.innerText = tip;
    t_prevoz.innerText = prevoz;
    t_cijena.innerText = cena;
    t_osoba.innerHTML = maxOsoba;
    t_prvaSlika.src = slike[0];
    t_drugaSlika.src = slike[1];
    
    console.log(slike.length);


    var cloningSpace = document.getElementById("cloning-space");
    var column_to_clone = document.getElementById("to-be-cloned");
    var row_to_clone = document.getElementById("to-be-cloned2");
    dinamickoUcitavanje(slike.length - 2,column_to_clone,row_to_clone,2,cloningSpace,updateSlike,slike,2);
    console.log(slike.length)


 }
 

 
 
 function dinamickoUcitavanje(Kolicina,jednaStvar,jedanRed,velicinaReda,mjesto,funkcija,odakle,poRedu){
    var x = 0;
    while(x < Kolicina){
        console.log(jedanRed);
        var novRed = jedanRed.cloneNode(true);
        var y = 0;
        while( y < velicinaReda && x < Kolicina){
            var novaStvar = jednaStvar.cloneNode(true);

            console.log("Prije zvanja funkcije: " + novaStvar.src)
            funkcija(novaStvar,odakle,poRedu);
            console.log("Poslije zvanja funkcije " + novaStvar.src)

            novRed.appendChild(novaStvar);
            y = y + 1;
            poRedu = poRedu + 1;
            x = x + 1;
        }

        mjesto.appendChild(novRed);
        

    }

 }

 function updateSlike(object,fromWhere, poRedu ){
    
    imgStvar = object.querySelector('img');
    imgStvar.src = fromWhere[poRedu]
    
    console.log("OVO JE NAPRAVILA FUNKCIJA DA JE SRC OBJEKTA: " + object.src)
 }

 
 
 


  //Window.onload = simpleFunction();
  //console.log("JEBEEEEEEEEEEE" + VratiPrvi())
  VratiPrvi()

})