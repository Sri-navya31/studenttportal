import React ,{useEffect,useState} from "react";
import { data } from "react-router-dom";

function ProfilePage() {
    const [student,setStudent] = useState(null);
    useEffect(()=>{
        fetch("http://localhost:3000/profile")
        .then(response=>response.json())
        .then(data=>{
            console.log("fetched data: ",data);
            setStudent(data[0]);
        })
    },[]);

    if(!student){
        return <h2>loading</h2>
    }

    const updateProfile = ()=>{
        fetch("http://localhost:3000/profile",{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                id:student.id,
                CGPA:student.CGPA
            })
        })
        .then(response=>response.text())
        .then(data=>{
            console.log(data);
        })
    }
    return (
        <div className="container">
            <div className="profile-card">

                <h2>Student Profile</h2>

                <p><strong>Name:</strong> {student.Name}</p>
                <p><strong>Roll Number:</strong> {student.Rollnumber}</p>
                <p><strong>Branch:</strong> {student.Branch}</p>
                <p><strong>Year:</strong> {student.Year}</p>
                <div>
                    <strong>CGPA:</strong>

                    <input
                        type="text"
                        value={student.CGPA}
                        onChange={(e)=>
                            setStudent({
                                ...student,CGPA:e.target.value
                            })
                        }
                    />
                </div>                
                <button onClick={updateProfile}>
                    Save
                </button>
                <p>
                    <strong>Skills:</strong> Java, Python, React
                </p>

                <p>
                    <strong>Courses Enrolled:</strong> DBMS, Java Programming, Operating Systems, Computer Networks, Web Development
                </p>

            </div>
        </div>
    );
}

export default ProfilePage;