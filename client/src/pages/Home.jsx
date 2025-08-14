import { useState } from "react";
import StudentCard from "../components/StudentCard";

function Home() {
  const [students, setStudents] = useState([
    { name: "ROSE", roll: "787177787579", dept: "BE/CSE", email: "sdfvsefbs3252@sca" },
    { name: "LISA", roll: "787177787575", dept: "BE/CSE", email: "sdfvsefbs3252@gmail.com" }
  ]);

  const handleEdit = (student) => {
    alert(`Edit: ${student.name}`);
  };

  const handleDelete = (roll) => {
    setStudents(students.filter(s => s.roll !== roll));
  };

  return (
    <div className="card-container">
      {students.map((student, index) => (
        <StudentCard
          key={index}
          student={student}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

export default Home;
