import {useState} from 'react';
function BookingForm() {
    const [service, setService] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [appointments, setAppointments] = useState([]);

    function handleBooking(event){
        event.preventDefault();
        if(!service || !date || !time || !name || !email){
            alert("Please fill in all fields.");
            return;
        }
        if(!email.includes("@") || !email.includes(".")){
            alert("Please enter a valid email address.");
            return;
        }

        const newAppointment = {
        id: Date.now(),
        name: name,
        email: email,
        service: service,
        date: date,
        time: time
    };
    setAppointments([...appointments, newAppointment]);

        alert(`Appointment booked for ${service} on ${date} at ${time}.`);
        setService("");
        setDate("");
        setTime("");
        setName("");
        setEmail("");
    }

    function handleDelete(id){
        const confirmDelete = window.confirm("Are you sure you want to delete this appointment?");
        if(confirmDelete){
        setAppointments(appointments.filter((appointment)=>appointment.id !== id));
    }}
    return(
        <section className = "booking" id = "booking">
            <h2>Book an Appointment</h2>

            <form onSubmit = {handleBooking}>
                <label htmlFor = "service">Choose a service</label>
                <select id = "service" value = {service} onChange = {(event) => setService(event.target.value)}>
                    <option value = "">Select a service</option>
                    <option value = "Haircut">Haircut</option>
                    <option value = "Hair Styling">Hair Styling</option>
                    <option value = "Beard Trim">Beard Trim</option>
                    <option value = "Facial Treatment">Facial Treatment</option>
                </select>

                <label htmlFor = "date">Choose a date</label>
                <input type = "date" id = "date" value = {date} onChange = {(event) => setDate(event.target.value)} />

                <label htmlFor = "time">Choose a time</label>
                <select id = "time" value = {time} onChange = {(event) => setTime(event.target.value)}>
                    <option value = "">Select a time</option>
                    <option value = "09:00">09:00</option>
                    <option value = "10:00">10:00</option>
                    <option value = "11:00">11:00</option>
                    <option value = "12:00">12:00</option>
                </select>

                <label htmlFor = "name">Full Name</label>
                <input type = "text" id = "name" placeholder = "Enter your full name" value = {name} onChange = {(event) => setName(event.target.value)} />
               <label htmlFor = "email">Email Address</label> 
               <input type = "email" id = "email" placeholder = "Enter your email address" value = {email} onChange = {(event) => setEmail(event.target.value)} />

                <button type = "submit">Book Now</button>
            </form>
            <div className = "appointments-list">
                <h2>My Appointments</h2>

                {appointments.length === 0? (
                    <p>No appointments yet.</p>
                ):(
                    appointments.map((appointment)=>(
                        <div className = "appointment-card" key={appointment.id}>
                            <h3>{appointment.service}</h3>
                            <p>Name: {appointment.name}</p>
                            <p>Email: {appointment.email}</p>
                            <p>Date: {appointment.date}</p>
                            <p>Time: {appointment.time}</p>
                            <button type = "button" onClick = {() => handleDelete(appointment.id)}>Delete</button>
                            </div>
                  ))
                )}
            </div>
            </section>

    )}

    export default BookingForm;