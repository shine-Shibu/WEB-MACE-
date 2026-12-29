
import { useState } from "react";
import "./App.css";

function Program() {
    const [name, setName] = useState("");
    const [age, setAge] = useState("");

    return (
        <div>
            <h2>User Details</h2>

            <input
                type="text"
                placeholder="Enter your name"
                onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
                type="number"
                placeholder="Enter your age"
                onChange={(e) => setAge(e.target.value)}
            />

            <div>
                <h3>Entered Details</h3>
                <p>Name: {name}</p>
                <p>Age: {age}</p>
            </div>
        </div>
    );
}

export default Program;
