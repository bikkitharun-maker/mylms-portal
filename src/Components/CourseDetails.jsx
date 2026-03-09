import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCourse } from "../services/api";

function CourseDetails() {
    const { id } = useParams();
    const [course, setCourse] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        getCourse(id).then((res) => setCourse(res.data));
    }, [id]);

    const enroll = () => {

        // check user in localStorage
        const user = localStorage.getItem("user");

        if (user) {
            // user logged in
            const courses = JSON.parse(localStorage.getItem("myCourses")) || [];
            courses.push(course);
            localStorage.setItem("myCourses", JSON.stringify(courses));

            navigate("/startcourse");
        } else {
            // user not logged in
            navigate("/signup");
        }
    };

    return (
        <div className="container">

            <img src={course.image} width="200" alt={course.title} />

            <h2>{course.title}</h2>

            <p>{course.description}</p>

            <button onClick={enroll}>
                Enroll
            </button>

        </div>
    );
}

export default CourseDetails;