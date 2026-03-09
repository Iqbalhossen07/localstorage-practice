const addToLocalStorage = () => {
    const person = {
        name: "Iqbal Hossen",
        age: 22
    }
    const convertToString = JSON.stringify(person)
    localStorage.setItem("name", convertToString);
    console.log(localStorage.getItem("name"));
    
}
const removeToLocalStorage = () => {

  localStorage.removeItem("name");
  console.log(localStorage.getItem("name"));
};


const data = localStorage.getItem('name');
const convertData = JSON.parse(data)
console.log(convertData.name);
// addToLocalStorage();
