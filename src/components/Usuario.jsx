import { useState } from "react";
import "../App.css";

export default function Usuario ({name, age, city}) {

    const [person, setPerson] = useState({
        name: "Sergio",
        age: 20,
        city: "Vila-Real"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setPerson((prevPerson) => ({...prevPerson, [name]:value }));
    };

    return (
        <div>
            <h2>Tu perfil</h2>
            <p>Tu nombre: {person.name}</p>
            <p>Tu edad: {person.age}</p>
            <p>Tu ciudad: {person.city}</p>
            <br /><br />

            <p>Modifica tu nombre</p>
            <input type="text" value={person.name} name="name" onChange={handleChange}/>

            <p>Modifica tu edad</p>
            <input type="number" value={person.age} name="age" onChange={handleChange} />

            <p>Modifica tu ciudad</p>
            <input type="text" value={person.city} name="city" onChange={handleChange} />
        </div>
    );
}
