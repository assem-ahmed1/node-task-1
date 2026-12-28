const yargs = require("yargs");
const data = require("./data");

    
yargs.command({
  command: "add",
  describe: "Add a new person",
  builder: {
    id: { describe: "Person ID", demandOption: true, type: "number" },
    fname: { describe: "First Name", demandOption: true, type: "string" },
    lname: { describe: "Last Name", demandOption: true, type: "string" },
    age: { describe: "Age", demandOption: true, type: "number" },
    city: { describe: "City", demandOption: true, type: "string" },
  },
  handler: (x) => {
    data.addPerson(x.id, x.fname, x.lname, x.age, x.city);
  },
});

 
yargs.command({
  command: "viewAll",
  describe: "View all people",
  handler: () => {
    data.viewAll();
  },
});
 
yargs.command({
  command: "view",
  describe: "View a specific person by ID",
  builder: {
    id: { describe: "Person ID", demandOption: true, type: "number" },
  },
  handler: (x) => {
    data.viewPerson(x.id);
  },
});

 
yargs.command({
  command: "deleteAll",
  describe: "Delete all people",
  handler: () => {
    data.deleteAll();
  },
});

 
yargs.command({
  command: "delete",
  describe: "Delete a specific person by ID",
  builder: {
    id: { describe: "Person ID", demandOption: true, type: "number" },
  },
  handler: (x) => {
    data.deletePerson(x.id);
  },
});

 
yargs.command({
  command: "list",
  describe: "View full name and city of each person",
  handler: () => {
    data.listNamesAndCities();
  },
});

yargs.parse();