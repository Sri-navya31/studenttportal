import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function CoursePage() {

    const [courseName, setCourseName] = useState("");
    const [courses, setCourses] = useState([]);

    useEffect(() => {

        fetch("http://localhost:3000/courses")
            .then(response => response.json())
            .then(data => {
                console.log(data);
                setCourses(data);
            });

    }, []);

    const addCourse = () => {

        fetch("http://localhost:3000/courses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                courseName: courseName
            })
        })
            .then(response => response.text())
            .then(data => {
                console.log(data);

                return fetch("http://localhost:3000/courses");
            })
            .then(response => response.json())
            .then(data => {
                setCourses(data);
                setCourseName("");
            });

    };

    const deleteCourse = (id) => {

        fetch(`http://localhost:3000/courses/${id}`, {
            method: "DELETE"
        })
            .then(response => response.text())
            .then(data => {

                console.log(data);

                setCourses(
                    courses.filter(course => course.id !== id)
                );

            });

    };

    return (
        <>
            <div className="container">

                <input
                    type="text"
                    value={courseName}
                    onChange={(e) => setCourseName(e.target.value)}
                    placeholder="Enter course name"
                />

                <button onClick={addCourse}>
                    Add Course
                </button>

                <h1>My Courses</h1>

                {courses.map((course) => (

                    <div key={course.id}>

                        <Link
                            to={`/courses/${course.courseName}`}
                            className="course-link"
                        >
                            <p>{course.courseName}</p>
                        </Link>

                        <button
                            onClick={() => deleteCourse(course.id)}
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>
        </>
    );
}

export default CoursePage;