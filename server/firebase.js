var admin = require("firebase-admin");

var serviceAccount = require("./studentsthoughtsfyp-firebase-adminsdk-iholh-12526172dc.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://studentsthoughtsfyp-default-rtdb.europe-west1.firebasedatabase.app"
});


const database = admin.database();

module.exports = database;