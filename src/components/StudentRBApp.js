import React from 'react';
import './StudentRB.css';

class StudentRBApp extends React.Component {
    render() {
        return (
            <React.Fragment>
                <h1 className="form-title">Student Registration Form</h1>
                <form className="student-form">
                    <label>Student ID:</label>
                    <input type="text" name="studid" placeholder='ECE2022' />

                    <label>Full Name:</label>
                    <input type="text" name="name" placeholder='Name as per Govt. ID' />

                    <label>Branch:</label>
                    <select name="branch">
                        <option>----Select----</option>
                        <option value="Electronics">Electronics Engineering</option>
                        <option value="CS">Computer Science</option>
                        <option value="IT">Information Technology</option>
                        <option value="Mechanical">Mechanical Engineering</option>
                        <option value="Electrical">Electrical Engineering</option>
                        <option value="Civil">Civil Engineering</option>
                    </select>

                    <label>Email:</label>
                    <input type="email" name="email" placeholder='example@gmail.com' />

                    <label>Phone Number:</label>
                    <input type="tel" name="phone" placeholder='10-digit number' />

                    <label>Gender:</label>
                    <input type="radio" name="gender" value="Male" /> Male
                    <input type="radio" name="gender" value="Female" /> Female

                    <br /><br />
                    <input type="submit" value="Submit" />
                </form>
            </React.Fragment>
        );
    }
}
export default StudentRBApp