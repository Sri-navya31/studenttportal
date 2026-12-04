import React from "react";
import { useParams } from "react-router-dom";
function CourseDetails(){
    const {courseName}=useParams();
    const courseData = {

        "DBMS": {
            faculty: "Dr. Kumar",
            credits: 4,
            semester: 5
        },

        "Java Programming": {
            faculty: "Ramesh Sir",
            credits: 3,
            semester: 5
        },

        "Operating Systems": {
            faculty: "Suresh Sir",
            credits: 4,
            semester: 5
        },

        "Computer Networks": {
            faculty: "Priya Madam",
            credits: 3,
            semester: 5
        },

        "Web Development": {
            faculty: "Anil Sir",
            credits: 4,
            semester: 5
        }
    };
    const course=courseData[courseName]
    if (!course) {
        return <h1>Course Not Found</h1>;
    }
    return (
        <>
            <div className="container">
                <h1>Course Name: {courseName}</h1>

                <p>Faculty: {course.faculty}</p>
                <p>Credits: {course.credits}</p>
                <p>Semester: {course.semester}</p>

            </div>
            
        </>
    );
}
export default CourseDetails