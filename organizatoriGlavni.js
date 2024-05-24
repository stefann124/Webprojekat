document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';

    var objektiOrganizatora = []
    var grupeFestivala = []
    var globalniFestivali;
    var detaljanOrganizator;
    var organizatoriSifre = [];
    var festivali;

    function InicijalizujOrganizatore() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
    
                    var SVE = JSON.parse(request.responseText);
                    var organizatori = SVE["organizatoriFestivala"];
                    festivali = SVE["festivali"];
                    globalniFestivali = festivali;
                    
    
                    // Izvajanje svakog pojedinacnog automobila iteriranjem kroz atribute objekta
                    for (var id in organizatori) {
                        organizatoriSifre.push(id);
                        var objekat_organizatora= organizatori[id];
                        objektiOrganizatora.push(objekat_organizatora);
                    }


                    // NAKON SVIH DOBIJENIH INFORMACIJA:
                    var red = document.getElementsByClassName("Ored")[0];
                    console.log(red);
                    var jednaStvar = document.getElementsByClassName("col-xl-12 Ostvar")[0];
                    var mjesto = document.getElementsByClassName("Organizatori-mjesto")[0];
                    dinamickoUcitavanje(objektiOrganizatora.length,jednaStvar,red,1,mjesto,ucitajOrganizatora,objektiOrganizatora,0);


                    // KRAJ





                } else {
                    alert('Error occurred. Cars could not be loaded.');
                }
            }
        }
    
        request.open('GET', firebaseUrl + '.json');
        request.send();
    };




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


     function ucitajOrganizatora(jednaStvar,odakle,poRedu){
        var g_opis = jednaStvar.getElementsByClassName("g-opis");
        var g_opis = g_opis[0];
        var t_godinaOsnivanja = jednaStvar.getElementsByClassName("t-godina-osnivanja");
        var t_godinaOsnivanja = t_godinaOsnivanja[0];
        var t_naziv = jednaStvar.getElementsByClassName("t-naziv");
        var t_naziv = t_naziv[0];
        var t_adresa = jednaStvar.getElementsByClassName("t-adresa");
        var t_adresa = t_adresa[0];
        var t_broj_telefona = jednaStvar.getElementsByClassName("t-adresa");
        var t_broj_telefona = t_broj_telefona[0];
        var t_email = jednaStvar.getElementsByClassName("t-email");
        var t_email = t_email[0];
        var t_logo = jednaStvar.getElementsByClassName("t-logo");
        var t_logo = t_logo[0];
        var button = jednaStvar.getElementsByClassName("og-odabrani")[0];

        objekat = odakle[poRedu];
        g_opis.innerText = "";
        t_naziv.innerText = objekat["naziv"];
        t_adresa.innerText = objekat["adresa"];
        t_godinaOsnivanja.innerText = objekat["godinaOsnivanja"];
        t_broj_telefona.innerText = objekat["kontaktTelefon"];
        t_email.innerText = objekat["email"];
        t_logo.src = objekat["logo"];
        button.value = organizatoriSifre[poRedu];
        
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
        o_k_mjesto = jednaStvar.getElementsByClassName("o-k-mjesto")[0];
        o_k_stvar = document.getElementsByClassName("o-k-kartica")[0];
        o_k_red = document.getElementsByClassName("Ored")[0];

        console.log("mjesto, stvar , red: ")
        console.log(o_k_mjesto);
        console.log(o_k_stvar);
        console.log(o_k_red);
        dinamickoUcitavanje(skup_objekata_festivala.length,o_k_stvar,o_k_red,3,o_k_mjesto,updateKarticuMini,skup_objekata_festivala,0);
        


     }


     function updateOdabrani(){
        
        var buttons = document.querySelectorAll(".og-odabrani");
        buttons.forEach(function(button){
            button.addEventListener("click", function(){
                detaljanOrganizator = button.getAttribute("value");
                
            })
        })
     }

     function updateKarticuMini(jednaStvar,odakle,poRedu){
        var o_k_titl = jednaStvar.getElementsByClassName("o-k-titl")[0];
        var o_k_opis = jednaStvar.getElementsByClassName("o-k-opis")[0];
        var o_k_izmjena = jednaStvar.getElementsByClassName("o-k-kartica-informacije")[0];

        o_k_titl.innerText = odakle[poRedu]["naziv"];
        o_k_opis.innerText = odakle[poRedu]["opis"];
        console.log("POZVANA MINI")
        
     }


     InicijalizujOrganizatore();





})