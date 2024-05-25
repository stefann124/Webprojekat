document.addEventListener('DOMContentLoaded', (event) => {
    var firebaseUrl = 'https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app/';
    var loginModul
    var registerModul
    var deleteModul


    function inicjalizujLogin() {
        var request = new XMLHttpRequest();
    
        request.onreadystatechange = function () {
            if (this.readyState == 4) {
                if (this.status == 200) {
                    
                    
                        var SVE  = JSON.parse(request.responseText);
                        loginModul = SVE['loginModul'];
                      //loginModul = JSON.parse(request.responseText);
                      console.log(loginModul);
                        registerModul = SVE['registerModul'];
                        deleteModul = SVE["deleteModul"];

                    var login_div = document.getElementById("login-modul-mjesto");
                    login_div.innerHTML = loginModul;
                    var register_div = document.getElementById("register-modul-mjesto");
                    register_div.innerHTML = registerModul;
                    var delete_div = document.getElementById("delete-modul-mjesto");
                    delete_div.innerHTML = deleteModul;

                    inicijalizujDugmeLogin();
                    inicijalizujDugmeRegister();
                    inicijalizujDugmadBrisanje();


                     

                } else {
                    alert('Error occurred. Cars could not be loaded.')
                }
            }
        }
    
        request.open('GET', firebaseUrl +'.json');
        request.send();
        
        


    };

    inicjalizujLogin();


    function inicijalizujDugmeLogin(){
        var izmjeni2 = document.querySelectorAll(".login-dugme")[0];
        console.log("EVO GA IZMJENI 2");
        console.log(izmjeni2);
        izmjeni2.addEventListener("click", function(){
            var confirmer = document.getElementById("confirmer-login-modul");
            confirmer.style.display = "none";

            var emailLogin = document.getElementById("login-email");
                var passwordLogin = document.getElementById("login-password");

                emailLogin.value = "";
                passwordLogin.value = "";

                emailLogin.classList.remove("invalid");
                passwordLogin.classList.remove("invalid");

                emailLogin.placeholder = "Ukucajte email";
                passwordLogin.placeholder = "ukucajte sifru";
        })





        var izmjeni = document.querySelector("#login-confirmer");
        console.log("EVO GA SPECIJALNO DUGME IZMJENI:");
        console.log(izmjeni);
            // Dodaj event listener za klik
            izmjeni.addEventListener("click", function() {
                console.log("RADI JOOOO");
                // Ovde stavite kod koji želite da se izvrši prilikom klika
                var emailLogin = document.getElementById("login-email");
                var passwordLogin = document.getElementById("login-password");
                var confirmer = document.getElementById("confirmer-login-modul");

                confirmer.style.display = "none";

                checkEmail(emailLogin);
                checkNotEmpty(passwordLogin);

                varDisplay = true;

                if (emailLogin.classList.contains("invalid")){
                    varDisplay = false
                }


                if (emailLogin.classList.contains("invalid")){
                    varDisplay = false
                }


                if (varDisplay){
                    confirmer.style.display = "inline";
                }


            });
        
     }



// REGISTER **********************************************************************************

function inicijalizujDugmeRegister(){
    var izmjeni2 = document.querySelectorAll(".register-dugme")[0];
    console.log("EVO GA IZMJENI 2");
    console.log(izmjeni2);
    izmjeni2.addEventListener("click", function(){
        var confirmer = document.getElementById("confirmer-register-modul");
        confirmer.style.display = "none";

        var username = document.getElementById("register-username");
        var password = document.getElementById("register-password");
        var name = document.getElementById("register-name");
        var surname = document.getElementById("register-surname");
        var email = document.getElementById("register-email");
        var date = document.getElementById("register-date");
        var adress = document.getElementById("register-adress");
        var phone = document.getElementById("register-phone");
        var profession = document.getElementById("register-profession");

        username.value = "";
        name.value = "";
        surname.value = "";
        password.value = "";
        email.value = "";
        date.value = "";
        adress.value = "";
        phone.value = "";
        profession.value = "";

        username.classList.remove("invalid");
        password.classList.remove("invalid");
        name.classList.remove("invalid");
        surname.classList.remove("invalid");
        email.classList.remove("invalid");
        date.classList.remove("invalid");
        adress.classList.remove("invalid");
        phone.classList.remove("invalid");
        profession.classList.remove("invalid");

        username.placeholder = "Ukucajte korisnicko ime";
        password.placeholder = "Ukucajte sifru";
        name.placeholder = "Ukucajte ime";
        surname.placeholder = "Ukucajte prezime";
        email.placeholder = "Ukucajte email";
        date.placeholder = "Ukucajte datum rodjenja";
        adress.placeholder = "Ukucajte adresu";
        phone.placeholder = "Ukucajte broj";
        profession.placeholder = "Ukucajte zanimanje";



        







        var izmjeni = document.querySelector("#register-confirmer");
        console.log("EVO GA SPECIJALNO DUGME IZMJENI:");
        console.log(izmjeni);
            // Dodaj event listener za klik
            izmjeni.addEventListener("click", function() {
                console.log("RADI JOOOO");
                // Ovde stavite kod koji želite da se izvrši prilikom klika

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

                varDisplay = true;

                if (name.classList.contains("invalid")){
                    varDisplay = false
                }


                if (surname.classList.contains("invalid")){
                    varDisplay = false
                }

                if (profession.classList.contains("invalid")){
                    varDisplay = false
                }

                if (email.classList.contains("invalid")){
                    varDisplay = false
                }

                if (phone.classList.contains("invalid")){
                    varDisplay = false
                }

                if (date.classList.contains("invalid")){
                    varDisplay = false
                }

                if (username.classList.contains("invalid")){
                    varDisplay = false
                }

                if (password.classList.contains("invalid")){
                    varDisplay = false
                }


                if (adress.classList.contains("invalid")){
                    varDisplay = false
                }


                if (varDisplay){
                    confirmer.style.display = "inline";
                }


            });

           
    })

}












// POMOCNE *******************************************************************************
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





// ZA DELETE *********************************************************************************************



function inicijalizujDugmadBrisanje(){
    var confirmer = document.getElementById("confirmer-delete-modul");
    var izmjeni = document.querySelectorAll(".brisanje-dugme");
    console.log("SVI IZMJENI: " + izmjeni);
    console.log(izmjeni)
    izmjeni.forEach(function(button) {
        // Dodaj event listener za klik
        button.addEventListener("click", function() {
            // Ovde stavite kod koji želite da se izvrši prilikom klika
            
            confirmer.style.display = "none";
        });
    });

    var confirmButton = document.getElementById("delete-confirmer");
    confirmButton.addEventListener("click", function(){
        console.log("radi");
        confirmer.style.display = "inline";
    })

 }


}

)

