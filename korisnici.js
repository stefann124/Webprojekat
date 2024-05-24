document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';

    var korisniciObjekti = [];
    var korisniciSifre = [];
    var korisnici;

    function inicjalizujKorisnike() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
    
                     var korisnici = JSON.parse(request.responseText);

                     console.log(korisnici);

                     for(var id_korisnika in korisnici){
                        console.log(id_korisnika)
                        var jedan_korisnik = korisnici[id_korisnika];
                        console.log(jedan_korisnik);

                        korisniciObjekti.push(jedan_korisnik);
                        korisniciSifre.push(id_korisnika);

                     }

                     var korisnici_mjesto = document.getElementsByClassName("tabla-mjesto")[0];
                     var korisnici_glava = document.getElementsByClassName("korisnici-glava")[0];
                     var korisnici_tijelo = document.getElementsByClassName("korisnici-tijelo")[0];
                     
                     

                     console.log("POZVAO DINAMIKU")
                     console.log(korisniciObjekti);

                     dinamickoUcitavanje(korisniciObjekti.length,korisnici_tijelo,korisnici_glava,korisnici_mjesto,napraviTabelu,korisniciObjekti,0);
                     korisnici_glava.setAttribute("class", "Hidden");
                     korisnici_tijelo.setAttribute("class", "Hidden");

                     

                        
                     

                   
                        
                    

                } else {
                    alert('Error occurred. Cars could not be loaded.')
                }
            }
        }
    
        request.open('GET', firebaseUrl + '/korisnici.json');
        request.send();
        


    };









    function dinamickoUcitavanje(Kolicina,jednaStvar,jednaStvar2,mjesto,funkcija,odakle,poRedu){
        var x = 0;
        while(x < Kolicina){
            console.log(jednaStvar2);
            var novaStvar2 = jednaStvar2.cloneNode(true);
            
            
                var novaStvar = jednaStvar.cloneNode(true);
    
                console.log("Prije zvanja funkcije: " + novaStvar.src)
                funkcija(novaStvar,odakle,poRedu);
                console.log("Poslije zvanja funkcije " + novaStvar.src)
    
                
                
                poRedu = poRedu + 1;
                x = x + 1;
            
            
            mjesto.appendChild(novaStvar2);
            mjesto.appendChild(novaStvar);
            
    
        }
    
     }

     inicjalizujKorisnike();

     function napraviTabelu(novaStvar,odakle,poRedu){
        var tds = novaStvar.getElementsByTagName("td");
        var korisnik = odakle[poRedu];
        tds[0].innerText = korisnik["korisnickoIme"];
        tds[1].innerText = korisnik["lozinka"];
        tds[2].innerText = korisnik["ime"];
        tds[3].innerText = korisnik["prezime"];
        tds[4].innerText = korisnik["email"];
        var td_button = tds[5];
        button = td_button.querySelector("button");
        console.log(button);
        button.setAttribute("value", korisniciSifre[poRedu]);
        tds[6].innerText = korisnik["datumRodjenja"];
        tds[7].innerText = korisnik["adresa"];
        tds[8].innerText = korisnik["telefon"];
        tds[8].innerText = korisnik["zanimanje"];
     }

})