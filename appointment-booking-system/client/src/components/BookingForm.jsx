import {useState, useEffect} from 'react';
function BookingForm() {
    const [service, setService] = useState("");
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [appointments, setAppointments] = useState(()=>{
        const savedAppoinments = localStorage.getItem("appointments");
        return savedAppoinments ? JSON.parse(savedAppoinments): [];
    });
    const [editingId, setEditingId] = useState(null);
    useEffect(()=>{localStorage.setItem("appointments", JSON.stringify(appointments));},[appointments]);

    function getAvailableTimes(){
        if(!date){
            return[];
        }
        const day = new Date(`${date}T00:00:00`).getDay();

        if (day === 0){
            return [];
        }

        if (day === 6){
            return [
            "09:00",
            "10:00",
            "11:00",
            "12:00",
            "13:00",
            "14:00"];
        }

         return [
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00"
    ];
    }
const availableTimes = getAvailableTimes();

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

        const availableTimes = getAvailableTimes();

if (!availableTimes.includes(time)) {
    alert("The selected time is not available on this day.");
    return;
}

        if (time < "09:00" || time > "17:00") {
    alert("Appointments are available only between 09:00 and 17:00.");
    return;
        }
        const isTimeTaken = appointments.some((appointment)=>{
            return(
            appointment.date === date &&
            appointment.time === time &&
            appointment.id !== editingId
         );});

         if(isTimeTaken){
            alert("This time slot is already booked. Please choose another time.");
            return;
         }
        if(editingId !== null){
            const updatedAppointments = appointments.map((appointment)=>{
                if(appointment.id === editingId){
                    return{
                        ...appointment,
                        name,
                        email,
                        service,
                        date,
                        time
                    };
                }
                return appointment;
            });

            setAppointments(updatedAppointments);
        setEditingId(null);

        alert("Appointment updated successfully!");
        }
      else {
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
}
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

    function handleEdit(appointment){
        setEditingId(appointment.id);
        setService(appointment.service);
        setDate(appointment.date);
        setTime(appointment.time);
        setName(appointment.name);
        setEmail(appointment.email);
    }

    function handleCancelEdit(){
        setEditingId(null);
        setService("");
        setDate("");
        setTime("");
        setName("");
        setEmail("");

    }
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
                <input type = "date" id = "date" min={new Date().toISOString().split("T")[0]} value = {date} onChange = {(event) => {setDate(event.target.value); setTime("");}} />

                
                <select id = "time" value = {time} onChange = {(event) => setTime(event.target.value)}>
                    <option value = "">Select a time</option>
                    {availableTimes.map((availableTime)=>(
                        <option key={availableTime} value={availableTime}>{availableTime}</option>
                    ))}
                </select>
                {date && availableTimes.length === 0 && (<p>Sorry, the salon is closed on Sundays</p>)}

                <label htmlFor = "name">Full Name</label>
                <input type = "text" id = "name" placeholder = "Enter your full name" value = {name} onChange = {(event) => setName(event.target.value)} />
               <label htmlFor = "email">Email Address</label> 
               <input type = "email" id = "email" placeholder = "Enter your email address" value = {email} onChange = {(event) => setEmail(event.target.value)} />

                <button type = "submit">{editingId !== null ? "Update Appointment" : "Book Now"}</button>
                {editingId !== null && (
                 <button type="button" onClick={handleCancelEdit}>Cancel Edit</button>
                )}                                                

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
                            <div className="appointment-actions">

                            <button type = "button" onClick={()=> handleEdit(appointment)}>Edit</button>

                            <button type = "button" onClick = {() => handleDelete(appointment.id)}>Delete</button>
                            </div>

                            </div>
                  ))
                )}
            </div>
            </section>

    )}

    export default BookingForm;