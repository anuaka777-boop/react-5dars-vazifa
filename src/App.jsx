import React, { useState } from 'react'

function App() {

  let [students, setStudents] = useState([

  ])

  let [newStudent, setNewStudent] = useState("")

function addstudent() {
  setStudents([...students , {id: Date.now(), name: newStudent}])
}

  function delet(id) {
setStudents(students.filter((item) => {
  if (item.id !== id) {
    return item
  }
}))
  }
  return (
 
<div className="box">
  <input className='inputName'  type="text"value={newStudent}onChange={(e) => setNewStudent(e.target.value)}
 placeholder="Student qo'shish"/>
  <button className="add-btn" onClick={addstudent}>qo'shish</button>

  {students.map((student) => (
    <div>
    <div className="row" key={student.id}>
      <h3>{student.name}</h3>
      <button className="del-btn" onClick={() => delet(student.id)}>delet</button>
    </div>
    <hr />
    </div>
  ))}
</div>
  )
}

export default App