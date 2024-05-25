document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';

    var organizator_id = "-MNQftJa4rskH-dBqE9Z";  // ovo bi kupilo info iz onog

    var objektiOrganizatora = []
    var grupeFestivala = []
    var globalniFestivali;
    var detaljanOrganizator;
    var organizatoriSifre = [];
    var festivali;


    function InicijalizujOrganizatora() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
    
                    var SVE = JSON.parse(request.responseText);
                    var organizatori = SVE["organizatoriFestivala"];
                    festivali = SVE["festivali"];
                    globalniFestivali = festivali;
                    
    
                    // Izvajanje svakog pojedinacnog automobila iteriranjem kroz atribute objekta

                    // ovo mi ne treba mislim!!!!
                    for (var id in organizatori) {
                        organizatoriSifre.push(id);
                        var objekat_organizatora= organizatori[id];
                        objektiOrganizatora.push(objekat_organizatora);
                    }


                    organizator_id = SVE["otvorenOrganizator"];

                    organizator_glavni_objekat = organizatori[organizator_id];
                    mjesto = document.getElementsByClassName("o-j-kartica-mjesta")[0];
                    ucitajOrganizatora(mjesto,organizator_glavni_objekat);


                    





                } else {
                    alert('Error occurred. Cars could not be loaded.');
                }
            }
        }
    
        request.open('GET', firebaseUrl + '.json');
        request.send();
    };





















function ucitajOrganizatora(jednaStvar,objekat){
        var g_opis = jednaStvar.getElementsByClassName("g-opis");
        var g_opis = g_opis[0];
        var t_godinaOsnivanja = jednaStvar.getElementsByClassName("o-j-godina");
        var t_godinaOsnivanja = t_godinaOsnivanja[0];
        var t_naziv = jednaStvar.getElementsByClassName("o-j-naziv-manji");
        var t_naziv = t_naziv[0];
        var t_adresa = jednaStvar.getElementsByClassName("o-j-adresa");
        var t_adresa = t_adresa[0];
        var t_broj_telefona = jednaStvar.getElementsByClassName("o-j-telefon");
        var t_broj_telefona = t_broj_telefona[0];
        var t_email = jednaStvar.getElementsByClassName("o-j-email");
        var t_email = t_email[0];
        var o_j_naziv_najveci = document.getElementsByClassName("o-j-naziv-veci")[0];
        var o_j_h2 = document.getElementsByTagName("h2")[0];
        var o_j_logo = document.getElementsByClassName("o-j-logo")[0];

        o_j_naziv_najveci.innerText = objekat["naziv"];
        o_j_h2.innerText = objekat["naziv"];
        o_j_logo.src = objekat["logo"];
        

        
        g_opis.innerText = "";
        t_naziv.innerText = objekat["naziv"];
        t_adresa.innerText = objekat["adresa"];
        t_godinaOsnivanja.innerText = objekat["godinaOsnivanja"];
        t_broj_telefona.innerText = objekat["kontaktTelefon"];
        t_email.innerText = objekat["email"];
        
        
        var id_grupa_festivala = objekat["festivali"];
        console.log("ID GRUPE FESTIVALA");
        console.log(id_grupa_festivala);
        var skup_festivala = festivali[id_grupa_festivala];
        console.log("TA GRUPA:");
        console.log(skup_festivala);

        var skup_objekata_festivala = []

        for(var id in skup_festivala){

            skup_objekata_festivala.push(skup_festivala[id]);

        }

        console.log(skup_objekata_festivala);


        // sada trebam da ponovim proces za koji se koristi ova funkcija.... hmmmm
        o_k_mjesto = document.getElementsByClassName("o-j-kartica-mjesta")[0];
        o_k_stvar = document.getElementsByClassName("o-j-kartica-jedna")[0];
        o_k_red = document.getElementsByClassName("o-j-kartica-red")[0];

        console.log("mjesto, stvar , red: ")
        console.log(o_k_mjesto);
        console.log(o_k_stvar);
        console.log(o_k_red);
        dinamickoUcitavanje(skup_objekata_festivala.length,o_k_stvar,o_k_red,2,o_k_mjesto,updateKarticuMini1,skup_objekata_festivala,0);
        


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

     function updateKarticuMini1(jednaStvar,odakle,poRedu){
        var o_k_titl = jednaStvar.getElementsByClassName("o-j-kartica-titl")[0];
        var o_k_opis = jednaStvar.getElementsByClassName("o-j-kartica-opis")[0];
        var o_k_izmjena = jednaStvar.getElementsByClassName("o-j-kartica-vise-informacija")[0];  //>> fali slika
        var o_k_slika = jednaStvar.getElementsByClassName("o-j-kartica-slika")[0];

        o_k_titl.innerText = odakle[poRedu]["naziv"];  //?
        o_k_opis.innerText = odakle[poRedu]["opis"];
        o_k_slika.src = odakle[poRedu]["slike"][0];
        console.log("POZVANA MINI")
        var festival_id = festivalPoImenu(odakle[poRedu]["naziv"]);

        var dugme = jednaStvar.getElementsByClassName("o-j-kartica-vise-informacija")[0];
        dugme.value = festival_id;
        
     }

     InicijalizujOrganizatora();



     function festivalPoImenu(ime){
        
        for(var id in festivali){
            var grupa_festivala = festivali[id];

            for(var id_festivala in grupa_festivala){
                var festival = grupa_festivala[id_festivala];
                if(ime == festival["naziv"]){
                    var festivalTrazen = festival;
                    return id_festivala;
                }
            }

        }
     }

})