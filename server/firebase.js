var admin = require("firebase-admin");

var serviceAccount = require("./final-year-project-8dba4-firebase-adminsdk-o1cu3-e7952a8520.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://final-year-project-8dba4-default-rtdb.europe-west1.firebasedatabase.app"
});

const database = admin.database();

module.exports = database;