import { useEffect, useState } from "react";

function PersonForm({ blankPerson, personToEdit, updatePerson, mutatePerson }) {
    const [person, setPerson] = useState({ ...personToEdit });

    useEffect(() => {
        setPerson(personToEdit);
    },[personToEdit]);

    function handlechange(event) {
        const value = event.target.value;
        const name = event.target.id;
        setPerson({...person, [name]: value});
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log("submit",person);
        mutatePerson(person);
    }

    return (
        <div>
            <h1>Add/Edit Person</h1>
            {JSON.stringify(person)}

            <form onSubmit={handleSubmit}>
    <label htmlFor="id">Id</label>
    <input name="id" id="id" type="text" readOnly placeholder="id" value={person.id} onChange={handlechange}/>
    <label htmlFor="name">Name</label>
    <input name="name" id="name" type="text" placeholder="name" value={person.name} onChange={handlechange}/>
    <label htmlFor="age">Age</label>
    <input name="age" id="age" type="number" min="1" max="120" placeholder="age" value={person.age} onChange={handlechange}/>
    <label htmlFor="email">Email</label>
    <input name="email" id="email" type="email" placeholder="email" value={person.email} onChange={handlechange}/>
    <label htmlFor="gender">Gender</label>
    <select name="gender" id="gender" value={person.gender} onChange={handlechange}>
        <option defaultChecked>Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
    </select>
    <button>Update</button>
    <button onClick={() => setPerson(blankPerson)}>Reset</button>
</form>
        </div>
    )
}

export default PersonForm;
