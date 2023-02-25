var admin = require("firebase-admin");

var serviceAccount = require("./studentsthoughtsfyp-firebase-adminsdk-iholh-12526172dc.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://studentsthoughtsfyp-default-rtdb.europe-west1.firebasedatabase.app",
  storageBucket: "studentsthoughtsfyp.appspot.com"
});


const database = admin.database();
var bucket = admin.storage().bucket('studentsthoughtsfyp.appspot.com');

module.exports = { database, bucket, admin };