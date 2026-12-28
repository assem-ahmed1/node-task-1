const fs = require("fs");

const loadData = () => {
  try {
    const dataJson = fs.readFileSync("people.json").toString();
    return JSON.parse(dataJson);
  } catch {
    return [];
  }
};

const saveData = (allData) => {
  const allDataJson = JSON.stringify(allData, null, 2);
  fs.writeFileSync("people.json", allDataJson);
};

const addPerson = (id, fname, lname, age, city) => {
  const allData = loadData();

  const duplicated = allData.filter((obj) => obj.id === id);
  if (duplicated.length > 0) {
    console.log("Duplicated ID");
    return;
  }

  allData.push({ id, fname, lname, age, city });
  saveData(allData);
console.log("Added");
};

const viewAll = () => {
  const allData = loadData();
  if (allData.length === 0) {
    console.log("No data");
    return;
  }
  console.table(allData);
};


const viewPerson = (id) => {
  const allData = loadData();
  const person = allData.find((obj) => obj.id === id);

  if (person) {
    console.log(person);
  } else {
    console.log("Person not found!");
  }
};


const deleteAll = () => {
  saveData([]);
  console.log("All deleted");
};

const deletePerson = (id) => {
  const allData = loadData();
  const dataToKeep = allData.filter((obj) => obj.id !== id);

  if (dataToKeep.length === allData.length) {
    console.log("ID not found ");
    return;
  }

  saveData(dataToKeep);
  console.log("Deleted");
};

const listNamesAndCities = () => {
  const allData = loadData();
  if (allData.length === 0) {
    console.log("No DATA");
    return;
  }

  allData.forEach((obj) => {
console.log(obj.fname, obj.lname, obj.city);
  });
};

module.exports = {
  addPerson,
  viewAll,
  viewPerson,
  deleteAll,
  deletePerson,
  listNamesAndCities,
};