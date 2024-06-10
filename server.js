

const express = require('express');
const firebase = require('firebase');
const bodyParser = require('body-parser');
const cors = require('cors');
require('firebase/auth');
require('firebase/database');

const app = express();
const port = 3000;

app.use(cors());
// Initialize Firebase
const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "your-firebase-project.firebaseapp.com",
    databaseURL: "https://your-firebase-project-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "your-firebase-project",
    storageBucket: "your-firebase-project.appspot.com",
    messagingSenderId: "YOUR_FIREBASE_SENDER_ID",
    appId: "YOUR_FIREBASE_APP_ID"
  };

firebase.initializeApp(firebaseConfig);
const db = firebase.database();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

//make an app check for the fetch request
app.post('/updateDataOrganizator', (req, res) => {
    let data = req.body;
    let festivalPath = data.KliknutOrganizatorVrednost;
    console.log(data);
    console.log(festivalPath);
    data = fixDataOrganizator(data); //makni onaj kljuc koji je nepotreban
    console.log(data);

    // sada saljem dalje, firebaseu

    if(festivalPath == 0){

        console.log("OVO JE NOVI ORGANIZATOR");

        let newref = db.ref('organizatoriFestivala').push();

        newref.set(data, (error) => {
            if (error) {
              res.status(500).send('Error updating data: ' + error.message);
            } else {
              res.send('Data updated successfully');
              console.log('USPJEH TREBO BI DA JE EDITOVO');
            }
          });
        }else{

    db.ref('organizatoriFestivala/' + festivalPath).update(data, (error) => {
        if (error) {
          res.status(500).send('Error updating data: ' + error.message);
        } else {
          res.send('Data updated successfully');
          console.log('USPJEH TREBO BI DA JE EDITOVO');
        }
      });
    }

    
    
});

app.post('/updateDataFestival', (req, res) => {
    let data = req.body;
    let groupPath = data.KliknutFestivalRoditeljVrednost;
    let festivalPath = data.KliknutFestivalVrednost;
    data = fixFestivalData(data); //makni onaj kljuc koji je nepotreban
    console.log(data);

    if(festivalPath == 0){

        console.log("OVO JE NOVI FESTIVAL");

        let newref = db.ref('festivali/' + groupPath).push();

        newref.set(data, (error) => {
            if (error) {
              res.status(500).send('Error updating data: ' + error.message);
            } else {
              res.send('Data updated successfully');
              console.log('USPJEH TREBO BI DA JE EDITOVO');
            }
          });

    }else{
    
    db.ref('festivali/' + groupPath + "/" + festivalPath).update(data, (error) => {
        if (error) {
          res.status(500).send('Error updating data: ' + error.message);
        } else {
          res.send('Data updated successfully');
          console.log('USPJEH TREBO BI DA JE EDITOVO');
        }
      });
    }

});


app.post('/deleteDataOrganizator', (req, res) => {
    let data = req.body; //body je samo ono od organizatora, samo key organizatora
    let festivalPath = data.KliknutOrganizatorVrednost;
    console.log(data);

    //delete
    db.ref('organizatoriFestivala/' + festivalPath).remove((error) => {
        if (error) {
          res.status(500).send('Error updating data: ' + error.message);
        } else {
          res.send('Data updated successfully');
          console.log('USPJEH TREBO BI DA JE EDITOVO');
        }
      });
   

   
});




app.post('/deleteDataFestival', (req, res) => {
    let data = req.body; //body je samo ono od organizatora, samo key organizatora
    let festivalgroup = data.KliknutFestivalRoditeljVrednost;
    let festivalKey = data.KliknutFestivalVrednost;
    console.log('festivali/' + festivalgroup + "/" + festivalKey);
   

    db.ref('festivali/' + festivalgroup + "/" + festivalKey).remove((error) => {
        if (error) {
          res.status(500).send('Error updating data: ' + error.message);
        } else {
          res.send('Data updated successfully');
          console.log('USPJEH TREBO BI DA JE EDITOVO');
        }
      });
});

app.post('/deleteDataKorisnik', (req,res) =>{
    let data = req.body;
    let korisnikPath = data.KliknutKorisnikVrednost;
    console.log(data);

    db.ref('korisnici/' + korisnikPath).remove((error) => {
        if (error) {
          res.status(500).send('Error updating data: ' + error.message);
        } else {
          res.send('Korisnik uspjesno izbrisan');
          console.log('Izbrisan korisnik');
        }
      
    });

})


app.post("/updateDataKorisnik", async (req, res) => {
    let data = req.body;
    let korisnikPath = data.KliknutKorisnikVrednost;
    
    console.log("STIGO JE ZAHTJEV ZA KORISNIKA");
    data = fixKorisnikData(data); //makni onaj kljuc koji je nepotreban
    console.log(data);

    try {
        var isAllowed = await checkIfAllowed(data.korisnickoIme, korisnikPath);
        console.log("OVO JE ISALLOWED: " + isAllowed);
        isAllowed = isAllowedReal(data.korisnickoIme, korisnikPath, isAllowed);
        if(!isAllowed){
            res.status(500).send( {message: 'Error:Username is already taken!'});
        } else {
            if(korisnikPath == 0){
                console.log("OVO JE NOVI KORISNIK");
                let newref = db.ref('korisnici').push();
                newref.set(data, (error) => {
                    if (error) {
                      res.status(500).send('Error updating data: ' + error.message);
                    } else {
                      res.send({message: 'Data updated successfully'});
                      console.log('USPJEH TREBO BI DA JE STVORIO NOVO!!!!!!!');
                    }
                });
            } else {
                db.ref('korisnici/' + korisnikPath).update(data, (error) => {
                    if (error) {
                      res.status(500).send('Error updating data: ' + error.message);
                    } else {
                        res.send({message: 'Data updated successfully'});
                      console.log('USPJEH TREBO BI DA JE EDITOVO');
                    }
                });
            }
        }
    } catch (error) {
        res.status(500).send('Error updating data: ' + error.message);
    }
})


app.post('/login', (req, res) => {

    let data = req.body;
    let username = data.username;
    let password = data.password;

    db.ref('korisnici')
        .once('value')
        .then((snapshot) => {
            const korisniciData = snapshot.val();
            console.log(korisniciData);

            for (var key in korisniciData) {
                if (korisniciData[key].korisnickoIme == username && korisniciData[key].lozinka == password) {
                    res.send({ message: 'Success', korisnik: korisniciData[key] });
                    return;
                }
            }

            res.status(500).send({ message: 'Netacno korisnicko ime ili lozinka!' });
        })
        .catch((error) => {
            res.status(500).send({ message: 'Error: ' + error.message });
        });


});

// POMOCNE FUNKCIJE
function fixDataOrganizator(jsonString){
    console.log(jsonString);
    let data = jsonString;

// Key to remove
let keyToRemove = "KliknutOrganizatorVrednost";

// Remove the key-value pair from the object
delete data[keyToRemove];

// Convert the object back to a JSON string
let updatedJsonString = data;

return updatedJsonString;
}

function fixFestivalData(jsonString){
    let data = jsonString

// Key to remove
let keyToRemove = "KliknutFestivalRoditeljVrednost";
let keyToRemove2 = "KliknutFestivalVrednost";

// Remove the key-value pair from the object
delete data[keyToRemove];
delete data[keyToRemove2];


slike = data.slike;
data.slike = popraviSlike(slike);


// Convert the object back to a JSON string
let updatedJsonString = data;

return updatedJsonString;


}

function popraviSlike(slike){

    //split
    let slikeNiz = slike.split(",");
    //ocisti od razmaka
    slikeNiz = slikeNiz.map(slika => slika.trim());

    for(let i = 0; i < slikeNiz.length; i++){
        //remove last three characters
        slikeNiz[i] = slikeNiz[i];
    }


    praviNiz = [];
    for(let i = 0; i < slikeNiz.length - 1; i++){
        praviNiz[i] = slikeNiz[i];
    }

    //vrati nazad
    return praviNiz;

}

function fixKorisnikData(jsonString){
    let data = jsonString


    // Key to remove
    let keyToRemove = "KliknutKorisnikVrednost";
    // Remove the key-value pair from the object
    delete data[keyToRemove];
    return data;
}

function checkIfAllowed(username, key) {
    return new Promise((resolve, reject) => {
        db.ref('korisnici')
            .once('value')
            .then((snapshot) => {
                const korisniciData = snapshot.val();
                resolve(korisniciData);
            })
            .catch((error) => {
                reject(error);
            });
    });
}

function isAllowedReal(username,key,object){
    for (var keyCurrent in object){
        if(object[keyCurrent].korisnickoIme == username && keyCurrent != key){
            return false;
        }
    }

    return true;
}