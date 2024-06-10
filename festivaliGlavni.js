document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';
    
    var titls = document.getElementsByTagName("title");
    var titl = titls[0];
    console.log(titl);
    if(titl.innerHTML == "Početna"){
        PokreniPoso();
        updateOdabrani();
    }


    

    var festivali;
    var festivaliSvi = [];
    var festivaliOznake = [];
    var odabraniFestivalId = "-MNQftJa4rskH-dBqF9Z0"; // ovo je prvi

    function PokreniPoso() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
    
                     festivali = JSON.parse(request.responseText);

                        var pgKarticas = document.getElementsByClassName("pgKartica");
                        var pgKartica = pgKarticas[0];
                        var pgRows = document.getElementsByClassName("row pgRedKartica");
                        var pgRow = pgRows[0];
                        var pgMjestos = document.getElementsByClassName("pgMjesto");
                        var pgMjesto = pgMjestos[0];
                     
                    
    
                    
                    for (var id in festivali) {
                        
                        var jednaGrupa = id;
                        var objekat_grupe = festivali[id];
    
                        for(var id_festivala in objekat_grupe){
                            console.log("dodat festival");
                            festivaliOznake.push(id_festivala);
                            festivaliSvi.push(objekat_grupe[id_festivala])
                            // inicijalizuje, spremno za dodavanje
                            
    
                        }
                            
                    }


                   
                        dinamickoUcitavanje(festivaliSvi.length,pgKartica,pgRow,3,pgMjesto,inicijalizujKarticu,festivaliSvi,0);
                    

                } else {
                    alert('Error occurred. Cars could not be loaded.')
                }
            }
        }
    
        request.open('GET', firebaseUrl + '/festivali.json');
        request.send();
        


    };


// hmm sta proslijedjujem? mogu prvo da napravim nesto sto ima iskljucivo festivale, pa proslijedim to?(po redu onda funkcionise ok)
// a dugme? trebam ID nekako da mapiram na dugme??? i onda globana var, kad je dugme kliknuto dobija tu vrednost. al odakle je citati?
// pa po redu mogu Id-jeve festivala da citam u odvojenu promjenjivu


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

     function inicijalizujKarticu(kartica,odakle,poRedu){
        var trenutniFestival = odakle[poRedu];

        var cardTitl = kartica.querySelector(".card-title");
        var cardOpis = kartica.querySelector(".pgOpis");
        var cardimg = kartica.querySelector("img");
        var cardbtn = kartica.querySelector(".btn");
        var cardquiet = kartica.querySelector(".tip-natpis-mali");

        cardTitl.innerText = trenutniFestival["naziv"];
        cardOpis.innerText = trenutniFestival["opis"];
        cardimg.src = trenutniFestival["slike"][0];
        cardquiet.innerText = trenutniFestival["tip"];
        cardbtn.setAttribute("data-value", festivaliOznake[poRedu]);
        console.log("OVO JE FESTIVAL OZNAKA:" + festivaliOznake[poRedu]);
        
        console.log(cardbtn);



     }

     //console.log("evo nesto")
     //PokreniPoso();
    //console.log("evo nesto")



     function updateOdabrani(){
        
        var buttons = document.querySelectorAll(".pgOdrediOdabrani");
        buttons.forEach(function(button){
            button.addEventListener("click", function(){
                odabraniFestivalId = button.getAttribute("data-value");
                
            })
        })
     }


})