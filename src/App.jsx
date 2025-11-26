import { useState, useEffect } from 'react'
import './styles/App.css'
import PersonList from './components/PersonList.jsx'
import PersonForm from './components/PersonForm.jsx'
import { fetchData } from './util/persistence.js'

const blankPerson = {
  id: "",
  age: "",
  name: "",
  email: "",
  gender: ""
}

function App() {
  const [persons, setPersons] = useState([]);
  const APIURL = "http://localhost:3000/api"
  const [personToEdit, setPersonToEdit] = useState(blankPerson);

  function editPerson(person) {
    setPersonToEdit(person);
  }

  function mutatePerson(person) {
    if(person.id != ""){
      updatePerson(person);
    }else{
      createPerson(person);
    }
  }

  function updatePerson(person) {
    console.log("update");
    fetchData(
      `${APIURL}/${person.id}`,
      (person) => {
        setPersons(
        persons.map((p) => (p.id === person.id ? {...person} : p))
        );
      },
      "PUT",
      person
    );
  }
  function createPerson(person) {
    console.log("create");
    fetchData(`${APIURL}`, (person) => setPersons([...persons, person]), "POST",person);
  }


  function getPersons(callback) {
    fetchData(APIURL, callback);
  }

  function deletePersonById(personId) {
    fetchData(`${APIURL}/${personId}`, () => {}, "DELETE");
    setPersons([...persons.filter((p => p.id != personId))]);
  
  }

  useEffect(() => {
    getPersons((data) => {
      setPersons(data);
    })
  },[]);

  return (
    <div>
      <h1>Person DB</h1>
      <PersonList persons={persons} deletePersonById={deletePersonById} editPerson={editPerson}></PersonList>
      <PersonForm blankPerson={blankPerson} personToEdit={personToEdit} mutatePerson={mutatePerson}></PersonForm>
    </div>
  )
}

export default App
