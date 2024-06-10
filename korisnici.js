document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';

    var korisniciObjekti = [];
    var korisniciSifre = [];
    var korisnici;

    var KliknutKorisnikVrednost = 0;

    function inicjalizujKorisnike() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
    
                      korisnici = JSON.parse(request.responseText);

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

                     

                        
                     

                   
                        
                     inicijalizujDugmad();
                     dugmeConfirm();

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
     //inicijalizujDugmad();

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
        tds[9].innerText = korisnik["zanimanje"];

        var td_button_brisanje = tds[10];
        var button_brisanje = td_button_brisanje.querySelector("button");
        button_brisanje.setAttribute("value", korisniciSifre[poRedu]);
     }


     function inicijalizujDugmad(){
        var izmjeni = document.querySelectorAll(".k-zamjeni");
        console.log("SVI IZMJENI: " + izmjeni);
        console.log(izmjeni)
        izmjeni.forEach(function(button) {
            // Dodaj event listener za klik
            button.addEventListener("click", function() {
                // Ovde stavite kod koji želite da se izvrši prilikom klika
                var modal1 = document.getElementById("Modal1");
                console.log("DUGME KLIKNUTO");
                dugmeInput(button.value);
                KliknutKorisnikVrednost = button.value;
                console.log(KliknutKorisnikVrednost);
            });
        });


        var brisanje = document.querySelectorAll(".korisnici-brisanje-dugmeta");
        brisanje.forEach(function(button) {
            // Dodaj event listener za klik
            button.addEventListener("click", function() {
                // Ovde stavite kod koji želite da se izvrši prilikom klika
                console.log("DUGME BRISANJE KLIKNUTO");
                console.log(button.value);
                KliknutKorisnikVrednost = button.value;
                
            });
        });

        var dodavanjeDugme = document.querySelectorAll(".korisnik-dodaj-dugme")[0];
        dodavanjeDugme.addEventListener("click", function(){
            KliknutKorisnikVrednost = 0;
            resetFields();
            //nicely reset the popup fields and everything



        })

        

     }

     function resetFields(){
        var username = document.getElementById("recipient-username");
        var password = document.getElementById("recipient-password");
        var name = document.getElementById("recipient-name");
        var surname = document.getElementById("recipient-surname");
        var email = document.getElementById("recipient-email");
        var date = document.getElementById("recipient-date");
        var adress = document.getElementById("recipient-adress");
        var phone = document.getElementById("recipient-phone");
        var profession = document.getElementById("recipient-profession");

        username.value = "";
        name.value = "";
        surname.value = "";
        password.value = "";
        email.value = "";
        date.value = "";
        adress.value = "";
        phone.value = "";
        profession.value = "";

        var confirmer = document.getElementById("confirmer");
        confirmer.style.display = "none";




        username.classList.remove("invalid");
        password.classList.remove("invalid");
        name.classList.remove("invalid");
        surname.classList.remove("invalid");
        email.classList.remove("invalid");
        date.classList.remove("invalid");
        adress.classList.remove("invalid");
        phone.classList.remove("invalid");
        profession.classList.remove("invalid");
     }

     function dugmeInput(korisnik_id){
        var korisnik = korisnici[korisnik_id];
        var modal1 = document.getElementById("Modal1");
        console.log(modal1)

        var username = document.getElementById("recipient-username");
        var password = document.getElementById("recipient-password");
        var name = document.getElementById("recipient-name");
        var surname = document.getElementById("recipient-surname");
        var email = document.getElementById("recipient-email");
        var date = document.getElementById("recipient-date");
        var adress = document.getElementById("recipient-adress");
        var phone = document.getElementById("recipient-phone");
        var profession = document.getElementById("recipient-profession");

        username.value = korisnik["korisnickoIme"];
        name.value = korisnik["ime"];
        surname.value = korisnik["prezime"];
        password.value = korisnik["lozinka"];
        email.value = korisnik["email"];
        date.value = korisnik["datumRodjenja"];
        adress.value = korisnik["adresa"];
        phone.value = korisnik["telefon"];
        profession.value = korisnik["zanimanje"];

        var confirmer = document.getElementById("confirmer");
        confirmer.style.display = "none";




        username.classList.remove("invalid");
        password.classList.remove("invalid");
        name.classList.remove("invalid");
        surname.classList.remove("invalid");
        email.classList.remove("invalid");
        date.classList.remove("invalid");
        adress.classList.remove("invalid");
        phone.classList.remove("invalid");
        profession.classList.remove("invalid");

        

     }


     function dugmeConfirm(){
        var confirmer = document.getElementById("confirmer");
        var popup = document.getElementsByClassName("korisnici-popup")[0];
        var popup_confirm = document.getElementById("korisnici-popup-confirm");
        popup_confirm.addEventListener("click", function(){
        var username = document.getElementById("recipient-username");
        var password = document.getElementById("recipient-password");
        var name = document.getElementById("recipient-name");
        var surname = document.getElementById("recipient-surname");
        var email = document.getElementById("recipient-email");
        var date = document.getElementById("recipient-date");
        var adress = document.getElementById("recipient-adress");
        var phone = document.getElementById("recipient-phone");
        var profession = document.getElementById("recipient-profession");

        confirmer.style.display = "none";

        checkLetters(name); //OVDJE BI TREBAO I JEDINSTVENOST ZA SLEDECU KT
        checkLetters(surname);
        checkLetters(profession);
        checkEmail(email);
        checkNumbers(phone);
        checkDate(date);
        checkNotEmpty(username);
        checkNotEmpty(password);
        checkNotEmpty(adress);


            var display = true;
            display = fieldCheck(name);
            display = fieldCheck(surname);
            display = fieldCheck(profession);
            display = fieldCheck(email);
            display = fieldCheck(phone);
            display = fieldCheck(date);
            display = fieldCheck(username);
            display = fieldCheck(password);
            display = fieldCheck(adress);


        var invalids = document.querySelectorAll(".invalid");
        console.log(invalids);
        if (invalids.length == 0){
            confirmer.style.display = "inline";
            fetchNapraviKorisnika();
        }





        })
     }

     function fetchNapraviKorisnika(){
        var username = document.getElementById("recipient-username");
        var password = document.getElementById("recipient-password");
        var name = document.getElementById("recipient-name");
        var surname = document.getElementById("recipient-surname");
        var email = document.getElementById("recipient-email");
        var date = document.getElementById("recipient-date");
        var adress = document.getElementById("recipient-adress");
        var phone = document.getElementById("recipient-phone");
        var profession = document.getElementById("recipient-profession");

        var korisnik = {
            KliknutKorisnikVrednost,
            korisnickoIme: username.value,
            lozinka: password.value,
            ime: name.value,
            prezime: surname.value,
            email: email.value,
            datumRodjenja: date.value,
            adresa: adress.value,
            telefon: phone.value,
            zanimanje: profession.value
        }

        fetch("http://localhost:3000/updateDataKorisnik", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(korisnik)
        })
        .then(response => response.json())
        .then(data => {
            console.log('New user created:', data);
        })
        .catch(error => {
            console.error('Error creating new user:', error);
        });



        return korisnik;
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
        const regex = /^.+$/;
        return regex.test(input);
     }

     function isDate(field){
        input = field.value
        const regex = /^[0-9-]+$/;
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

     function fieldCheck(field){
        if (field.classList.contains("invalid")){
            var varDisplay = false
        }

        return varDisplay;

     }



})