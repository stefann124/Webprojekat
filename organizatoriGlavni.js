// Import the functions you need from the SDKs



document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';
    

    var objektiOrganizatora = []
    var grupeFestivala = []
    var globalniFestivali;
    var detaljanOrganizator;
    var organizatoriSifre = [];
    var festivali;
    var organizatori;


    var KliknutFestivalRoditeljVrednost = "";
    var KliknutFestivalVrednost = "";
    var KliknutOrganizatorVrednost = '';

    function InicijalizujOrganizatore() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
    
                    var SVE = JSON.parse(request.responseText);
                    organizatori = SVE["organizatoriFestivala"];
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

                    updateOdabrani();
                    inicijalizujDugmadOrganizatori();
                    inicijalizujDugmadFestivali();
                    initDodajOrganizatora();
                    dugmeConfirm();
                    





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
        var t_broj_telefona = jednaStvar.getElementsByClassName("t-broj-telefona");
        var t_broj_telefona = t_broj_telefona[0];
        var t_email = jednaStvar.getElementsByClassName("t-email");
        var t_email = t_email[0];
        var t_logo = jednaStvar.getElementsByClassName("t-logo");
        var t_logo = t_logo[0];
        var button = jednaStvar.getElementsByClassName("og-odabrani")[0];
        var buttonChange = jednaStvar.querySelectorAll(".izmjeni-organizatora")[0];
        var buttonIzbrisi = jednaStvar.querySelectorAll(".brisanje-dugme")[0];
        var buttonDodaj = jednaStvar.querySelectorAll(".og-odabrani-dodaj")[0];

        buttonChange.value = poRedu;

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

        //na osnovu objekta "jednastvar" nadji njegov key iz promjenjive "organizatori"
        var key;
        for(var id in organizatori){
            if (organizatori[id] == objekat){
                var key = id;
            }
        }

        //sada dugmetu dodaj custom-value koji je key
        buttonChange.dataset.key = key;
        buttonIzbrisi.dataset.key = key;
        buttonDodaj.dataset.key = key;
        //


        //ovo ispod je za ucitavanje festivala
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


     function festivalPoImenu(ime){
        
        for(var id in festivali){
            var grupa_festivala = festivali[id];

            for(var id_festivala in grupa_festivala){
                var festival = grupa_festivala[id_festivala];
                if(ime == festival["naziv"]){
                    var festivalTrazen = festival;
                    return festivalTrazen;
                }
            }

        }
     }

     function updateKarticuMini(jednaStvar,odakle,poRedu){
        var o_k_titl = jednaStvar.getElementsByClassName("o-k-titl")[0];
        var o_k_opis = jednaStvar.getElementsByClassName("o-k-opis")[0];
        var o_k_izmjena = jednaStvar.getElementsByClassName("o-k-kartica-informacije")[0];

        var naziv = odakle[poRedu]["naziv"]; //na osnovu ovoga cu bmk
        o_k_titl.innerText = odakle[poRedu]["naziv"];
        o_k_opis.innerText = odakle[poRedu]["opis"];
        console.log("POZVANA MINI")

        festival = festivalPoImenu(naziv);
        console.log(festival);

        var izmjeni_dugme = jednaStvar.getElementsByClassName("izmjeni-festival")[0];
        var izbrisi_dugme = jednaStvar.getElementsByClassName("brisanje-dugme")[0];
        izmjeni_dugme.value = naziv;

        var festivsalKey= "";
        var skupFestivalKey = "";

        for(var id in globalniFestivali){
            var grupa = globalniFestivali[id];
            for(var id_festivala in grupa){
                var festivalTrenutni = grupa[id_festivala];
                if (festival == festivalTrenutni){
                    festivsalKey = id_festivala;
                    skupFestivalKey = id;
                }
            }
        }

        izmjeni_dugme.dataset.festivalKey = festivsalKey;
        izmjeni_dugme.dataset.skupFestivalKey = skupFestivalKey;

        izbrisi_dugme.dataset.festivalKey = festivsalKey;
        izbrisi_dugme.dataset.skupFestivalKey = skupFestivalKey;
        
     }


     


     InicijalizujOrganizatore();



     function inicijalizujDugmadOrganizatori(){
        var izmjeni = document.querySelectorAll(".izmjeni-organizatora");
        console.log("SVI IZMJENI: " + izmjeni);
        console.log(izmjeni)
        izmjeni.forEach(function(button) {
            // Dodaj event listener za klik
            button.addEventListener("click", function() {
                // Ovde stavite kod koji želite da se izvrši prilikom klika
                var modal1 = document.getElementById("Organizator-1");
                console.log("DUGME KLIKNUTO");
                dugmeInput(button.value);
                KliknutOrganizatorVrednost = button.dataset.key;
                console.log(KliknutOrganizatorVrednost);
            });
        });

        var dodaj = document.querySelectorAll(".og-odabrani-dodaj");
        dodaj.forEach(function(button){
            button.addEventListener("click", function(){
                
                console.log("DUGME KLIKNUTO");
                
                KliknutOrganizatorVrednost = organizatori[button.dataset.key]["festivali"]; //namjesti u koju grupu ide
                console.log(KliknutOrganizatorVrednost);
                //posto se isti popup koristi za dvije raz stvari, stavicu da ovdje odredi otacfestival kao nula, a onda ce se u funkciji
                KliknutFestivalRoditeljVrednost = organizatori[button.dataset.key]["festivali"];
                KliknutFestivalVrednost = 0;
                //resetuj sva polja modala na nista
                resetFieldsFestival();

            })
        })

    }

     function dugmeInput(organizatorRed){
        //oR je broj ili key? mislim broj
        var organizatorObjekat = objektiOrganizatora[organizatorRed];

        var name = document.getElementById("recipient-name");
        var logo = document.getElementById("recipient-logo");
        var email = document.getElementById("recipient-email");
        var date = document.getElementById("recipient-date");
        var adress = document.getElementById("recipient-adress");
        var phone = document.getElementById("recipient-phone");
        

        name.value = organizatorObjekat["naziv"];
        email.value = organizatorObjekat["email"];
        date.value = organizatorObjekat["godinaOsnivanja"];
        adress.value = organizatorObjekat["adresa"];
        phone.value = organizatorObjekat["kontaktTelefon"];
        logo.value = organizatorObjekat["logo"];
        
        var confirmer = document.getElementById("confirmer");
        confirmer.style.display = "none";

        

        name.classList.remove("invalid");
        email.classList.remove("invalid");
        date.classList.remove("invalid");
        adress.classList.remove("invalid");
        phone.classList.remove("invalid");
        logo.classList.remove("invalid");

        



        
        




        dugmeConfirm();

        

     }



     function dugmeConfirm(){
        var confirmer = document.getElementById("confirmer");
        var popup_confirm = document.getElementById("organizatori-popup-confirm");
        popup_confirm.addEventListener("click", function(){
            var name = document.getElementById("recipient-name");
            var logo = document.getElementById("recipient-logo");
            var email = document.getElementById("recipient-email");
            var date = document.getElementById("recipient-date");
            var adress = document.getElementById("recipient-adress");
            var phone = document.getElementById("recipient-phone");

        confirmer.style.display = "none";

        checkLetters(name); //OVDJE BI TREBAO I JEDINSTVENOST ZA SLEDECU KT
        checkEmail(email);
        checkOrganizationPhone(phone);
        checkDate(date);
        checkNotEmpty(adress);
        checkNotEmpty(logo);



        var display = true;
            console.log(display);
        display = fieldCheck(name, display);
        console.log(display);
        display = fieldCheck(email, display);
        display = fieldCheck(date, display);
        display = fieldCheck(adress, display);
        display = fieldCheck(phone, display);
        display = fieldCheck(logo, display);
        console.log("VREDNOST DISPLAY:" + display)

        
        if (display){
            confirmer.style.display = "inline";
            //napravi fetch koji salje vrednosti polja name,logo...
            sendOrganizationChangeFetch();
            

            
        }





        })
     }

     function sendOrganizationChangeFetch(){

        var naziv = document.getElementById("recipient-name").value;
        var logo = document.getElementById("recipient-logo").value;
        var email = document.getElementById("recipient-email").value;
        var godinaOsnivanja = document.getElementById("recipient-date").value;
        var adresa = document.getElementById("recipient-adress").value;
        var kontaktTelefon = document.getElementById("recipient-phone").value;


        fetch('http://localhost:3000/updateDataOrganizator', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({
            KliknutOrganizatorVrednost,
            naziv,
            logo,
            email,
            godinaOsnivanja,
            adresa,
            kontaktTelefon
            })
        })
            .then(() => {
            console.log('Data updated successfully');
            })
            .catch(error => {
            console.error('Error updating data:', error);
            });
     }

     function isOnlyNumbers(field){
        input = field.value
        const regex = /^\d+$/;
        return regex.test(input);
     }


     function isOnlyLetters(field){
        input = field.value
        const regex = /^(?=.*[a-zA-ZčćžšđČĆŽŠĐ])[a-zA-ZčćžšđČĆŽŠĐ\s]+$/;
        return regex.test(input);
     }


     function isEmail(field){
        input = field.value
        const regex = /.+@.+\..+/;
        return regex.test(input);
     }

     function isNotEmpty(field){
        input = field.value
        //console.log(input);
        const regex = /^\s*[^ \t\r\n][\s\S]*$/;
        console.log(input);
        console.log(regex.test(input))
        return regex.test(input);
     }

     function isDate(field){
        input = field.value
        const regex = /^[0-9-]+$/;
        return regex.test(input);
     }


     function isOrganizationPhone(field){
        input = field.value
        const regex = /^\d+\/\d+-\d+$/;
        return regex.test(input);
     }


     function checkNumbers(field){
        if (isOnlyNumbers(field)){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "Ovdje mogu da budu samo brojevi!");
            field.value = "";
        }

     }

     function checkLetters(field){
        if (isOnlyLetters(field)){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "Ovdje moraju biti slova!");
            field.value = "";
        }
     }


     function checkEmail(field){
        if (isEmail(field)){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "mora sadrzati mail, tjst @ i .x (npr .com)");
            field.value = "";
        }
     }

     function checkNotEmpty(field){
        if (isNotEmpty(field)){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "polje ne smije biti prazno!");
            field.value = "";
        }
     }

     function picturesNotEmpty(field){
        value = field.value;
        if (value != ""){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "polje ne smije biti prazno!");
            field.value = "";
        }
        
     }


     function checkDate(field){
        if (isDate(field)){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "mora se sastojati samo od brojeva i '-'!");
            field.value = "";
        }
     }

     function checkOrganizationPhone(field){
        if (isOrganizationPhone(field)){
            field.classList.remove("invalid");
            field.setAttribute("placeholder", "");
        }
        else{
            field.classList.add("invalid");
            field.setAttribute("placeholder", "mora biti format: {broj}/{broj}-{broj}");
            field.value = "";
        }
     }











// OVO JE ZA FESTIVALI ZA PROMJENU **********************************************************************************

function inicijalizujDugmadFestivali(){
    var izmjeni = document.querySelectorAll(".izmjeni-festival");
    console.log("SVI IZMJENI: " + izmjeni);
    console.log(izmjeni)
    izmjeni.forEach(function(button) {
        // Dodaj event listener za klik
        button.addEventListener("click", function() {
            // Ovde stavite kod koji želite da se izvrši prilikom klika
            console.log("DUGME KLIKNUTO");
            dugmeInputFestival(button.value);

            KliknutFestivalVrednost = button.dataset.festivalKey;
            KliknutFestivalRoditeljVrednost = button.dataset.skupFestivalKey;

            console.log(KliknutFestivalRoditeljVrednost);
            console.log(KliknutFestivalVrednost);

        });
    });

    dugmeConfirmFestivals();

 }

 function dugmeInputFestival(festival_naziv){
    var festival = festivalPoImenu(festival_naziv);
    console.log(festival["naziv"]);

    
    
    var name = document.getElementById("recipient-name-card");
    
    var people = document.getElementById("recipient-people");
    var price = document.getElementById("recipient-price");
    var transfer = document.getElementById("recipient-transfer");
    var type = document.getElementById("recipient-type");
    var description = document.getElementById("recipient-description");
    var slike = document.getElementById("recipient-pictures");

    name.value = festival["naziv"];
    people.value = festival["maxOsoba"];
    price.value = festival["cena"];
    type.value = festival["tip"];
    description.value = festival["opis"];
    transfer.value = festival["prevoz"];
    slike.value = picturesText(festival["slike"]);

    name.classList.remove("invalid");
    people.classList.remove("invalid");
    price.classList.remove("invalid");
    type.classList.remove("invalid");
    description.classList.remove("invalid");
    transfer.classList.remove("invalid");
    slike.classList.remove("invalid");

    var confirmer = document.getElementById("confirmer-kartica");
    confirmer.style.display = "none";

    

    

    

 }

 function picturesText(pictures){
    var picturesTextForm = "";
    for(var slika in pictures){
        picturesTextForm = picturesTextForm + pictures[slika] + "," + "\n"
    }

    return picturesTextForm;

 }


 function dugmeConfirmFestivals(){
    
    var confirmer = document.getElementById("confirmer-kartica");
    var popup_confirm = document.getElementById("popup-confirm-festival");
    console.log("GOTOVO SRANJE EO GA" +  popup_confirm)
    popup_confirm.addEventListener("click", function(){
        console.log("uspjeh?")
        var name = document.getElementById("recipient-name-card");
        var people = document.getElementById("recipient-people");
        var price = document.getElementById("recipient-price");
        var transfer = document.getElementById("recipient-transfer");
        var type = document.getElementById("recipient-type");
        var description = document.getElementById("recipient-description");
        var slike = document.getElementById("recipient-pictures");
    

    confirmer.style.display = "none";

    checkLetters(name); //OVDJE BI TREBAO I JEDINSTVENOST ZA SLEDECU KT
    checkNumbers(people);
    checkLetters(type);
    checkNotEmpty(description);
    checkNumbers(price);
    checkLetters(transfer);
    console.log("prije provjere slike:")
    console.log(slike.value);
    picturesNotEmpty(slike);


    var display = true;

    display = fieldCheck(name,display);
    display = fieldCheck(people,display);
    display = fieldCheck(price,display);
    display = fieldCheck(transfer,display);
    display = fieldCheck(type,display);
    display = fieldCheck(description,display);
    display = fieldCheck(slike,display);





   
    if (display){
        confirmer.style.display = "inline";
        //mozes da imas globalnu koja cuva vrednost sa pritisnutog dugmeta

        changeFestivalFetch();


    }





    })
 }

function changeFestivalFetch()
{   var url = 'http://localhost:3000/updateDataFestival';

    var data = {
        KliknutFestivalVrednost,
        KliknutFestivalRoditeljVrednost,
        naziv: document.getElementById("recipient-name-card").value,
        maxOsoba: document.getElementById("recipient-people").value,
        cena: document.getElementById("recipient-price").value,
        prevoz: document.getElementById("recipient-transfer").value,
        tip: document.getElementById("recipient-type").value,
        opis: document.getElementById("recipient-description").value,
        slike: document.getElementById("recipient-pictures").value
    };

    console.log(data);
    console.log(JSON.stringify(data));
    
    fetch(url, {
        method: 'POST', 
        headers: {
            'Content-Type': 'application/json',
        },
        
        body: JSON.stringify(data), 
    })
    .then(response => response.json())
    .then(data => console.log('Success:', data))
    .catch((error) => console.error('Error:', error));

}

function fieldCheck(field, display){
        varDisplay = true;

        if (field.classList.contains("invalid") || display == false){
            var varDisplay = false;
        }

        return varDisplay;

     }

})

function resetFields(){

    var name = document.getElementById("recipient-name");
    var logo = document.getElementById("recipient-logo");
    var email = document.getElementById("recipient-email");
    var date = document.getElementById("recipient-date");
    var adress = document.getElementById("recipient-adress");
    var phone = document.getElementById("recipient-phone");

    name.value = "";
    email.value = "";
    date.value = "";
    adress.value = "";
    phone.value = "";
    logo.value = "";

    name.classList.remove("invalid");
    email.classList.remove("invalid");
    date.classList.remove("invalid");
    adress.classList.remove("invalid");
    phone.classList.remove("invalid");
    logo.classList.remove("invalid");

    var confirmer = document.getElementById("confirmer");
    confirmer.style.display = "none";
}

function resetFieldsFestival(){
    
        var name = document.getElementById("recipient-name-card");
        var people = document.getElementById("recipient-people");
        var price = document.getElementById("recipient-price");
        var transfer = document.getElementById("recipient-transfer");
        var type = document.getElementById("recipient-type");
        var description = document.getElementById("recipient-description");
        var slike = document.getElementById("recipient-pictures");
    
        name.value = "";
        people.value = "";
        price.value = "";
        transfer.value = "";
        type.value = "";
        description.value = "";
        slike.value = "";
    
        name.classList.remove("invalid");
        people.classList.remove("invalid");
        price.classList.remove("invalid");
        type.classList.remove("invalid");
        description.classList.remove("invalid");
        transfer.classList.remove("invalid");
        slike.classList.remove("invalid");
    
        var confirmer = document.getElementById("confirmer-kartica");
        confirmer.style.display = "none";
}

function initDodajOrganizatora(){
    var dodajOrganizatora = document.getElementsByClassName("dodaj-organizatora")[0];
    console.log(dodajOrganizatora);

    dodajOrganizatora.addEventListener("click", function(){
        resetFields();
        var confirmer = document.getElementById("confirmer");
        confirmer.style.display = "none";

        KliknutOrganizatorVrednost = 0;

    })
}