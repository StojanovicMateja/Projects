import { useState, useEffect } from 'react';

function BookingForm() {
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const [appointments, setAppointments] = useState(() => {
    const savedAppointments = localStorage.getItem('appointments');
    return savedAppointments ? JSON.parse(savedAppointments) : [];
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  const serviceDuration = {
    Haircut: 30,
    'Hair Styling': 45,
    'Beard Trim': 20,
    'Facial Treatment': 60,
  };

  const selectedDuration = serviceDuration[service];

  function calculateEndTime(startTime, duration) {
    const [hours, minutes] = startTime.split(':').map(Number);
    const totalMinutes = hours * 60 + minutes + duration;

    const endHours = Math.floor(totalMinutes / 60);
    const endMinutes = totalMinutes % 60;

    return `${String(endHours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;
  }

  function convertTimeToMinutes(time) {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  }

  function isOverlapping(newStart, newEnd, existingStart, existingEnd) {
    return newStart < existingEnd && newEnd > existingStart;
  }

  function getAvailableTimes() {
    if (!date) {
      return [];
    }

    const day = new Date(`${date}T00:00:00`).getDay();

    if (day === 0) {
      return [];
    }

    if (day === 6) {
      return ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
    }

    return [
      '09:00',
      '10:00',
      '11:00',
      '12:00',
      '13:00',
      '14:00',
      '15:00',
      '16:00',
      '17:00',
    ];
  }

  function getFreeTimes() {
    if (!date || !service) {
      return [];
    }

    const times = getAvailableTimes();
    const day = new Date(`${date}T00:00:00`).getDay();

    const closingTime = day === 6 ? 14 * 60 : 17 * 60;

    return times.filter((availableTime) => {
      const newStart = convertTimeToMinutes(availableTime);
      const newEnd = newStart + selectedDuration;

      // Provera radnog vremena
      if (newEnd > closingTime) {
        return false;
      }

      // Provera zauzetih termina
      return !appointments.some((appointment) => {
        if (appointment.id === editingId || appointment.date !== date) {
          return false;
        }

        const existingDuration =
          appointment.duration ?? serviceDuration[appointment.service];

        const existingStart = convertTimeToMinutes(appointment.time);
        const existingEnd = existingStart + existingDuration;

        return isOverlapping(newStart, newEnd, existingStart, existingEnd);
      });
    });
  }

  function getFilteredAppointments() {
    if (!filterDate) {
      return appointments;
    }
    return appointments.filter((appointment) => {
      return appointment.date === filterDate;
    });
  }

  const availableTimes = getAvailableTimes();
  const freeTimes = getFreeTimes();

  function handleBooking(event) {
    event.preventDefault();

    if (!service || !date || !time || !name || !email) {
      alert('Please fill in all fields.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      alert('Please enter a valid email address.');
      return;
    }

    // Provera da li je termin i dalje slobodan
    const currentFreeTimes = getFreeTimes();

    if (!currentFreeTimes.includes(time)) {
      alert('This time is not available. Please choose another time.');
      setTime('');
      return;
    }

    if (editingId !== null) {
      const updatedAppointments = appointments.map((appointment) => {
        if (appointment.id === editingId) {
          return {
            ...appointment,
            name,
            email,
            service,
            duration: selectedDuration,
            date,
            time,
          };
        }

        return appointment;
      });

      setAppointments(updatedAppointments);
      setEditingId(null);

      alert('Appointment updated successfully!');
    } else {
      const newAppointment = {
        id: Date.now(),
        name,
        email,
        service,
        duration: selectedDuration,
        date,
        time,
      };

      setAppointments([...appointments, newAppointment]);

      alert(`Appointment booked for ${service} on ${date} at ${time}.`);
    }

    setService('');
    setDate('');
    setTime('');
    setName('');
    setEmail('');
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this appointment?',
    );

    if (confirmDelete) {
      setAppointments(
        appointments.filter((appointment) => appointment.id !== id),
      );
    }
  }

  function handleEdit(appointment) {
    setEditingId(appointment.id);
    setService(appointment.service);
    setDate(appointment.date);
    setTime(appointment.time);
    setName(appointment.name);
    setEmail(appointment.email);
  }

  function handleCancelEdit() {
    setEditingId(null);
    setService('');
    setDate('');
    setTime('');
    setName('');
    setEmail('');
  }

  return (
    <section className="booking" id="booking">
      <h2>Book an Appointment</h2>

      <form onSubmit={handleBooking}>
        <label htmlFor="service">Choose a service</label>

        <select
          id="service"
          value={service}
          onChange={(event) => {
            setService(event.target.value);
            setTime('');
          }}
        >
          <option value="">Select a service</option>
          <option value="Haircut">Haircut</option>
          <option value="Hair Styling">Hair Styling</option>
          <option value="Beard Trim">Beard Trim</option>
          <option value="Facial Treatment">Facial Treatment</option>
        </select>

        {service && <p>Duration: {selectedDuration} minutes</p>}

        <label htmlFor="date">Choose a date</label>

        <input
          type="date"
          id="date"
          min={new Date().toISOString().split('T')[0]}
          value={date}
          onChange={(event) => {
            setDate(event.target.value);
            setTime('');
          }}
        />

        <label htmlFor="time">Choose a time</label>

        <select
          id="time"
          value={time}
          onChange={(event) => setTime(event.target.value)}
        >
          <option value="">Select a time</option>

          {freeTimes.map((availableTime) => (
            <option key={availableTime} value={availableTime}>
              {availableTime}
            </option>
          ))}
        </select>

        {date && availableTimes.length === 0 && (
          <p>Sorry, the salon is closed on Sundays.</p>
        )}

        {date && service && freeTimes.length === 0 && (
          <p>No available appointments for this service on this date.</p>
        )}

        <label htmlFor="name">Full Name</label>

        <input
          type="text"
          id="name"
          placeholder="Enter your full name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <label htmlFor="email">Email Address</label>

        <input
          type="email"
          id="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <button type="submit">
          {editingId !== null ? 'Update Appointment' : 'Book Now'}
        </button>

        {editingId !== null && (
          <button type="button" onClick={handleCancelEdit}>
            Cancel Edit
          </button>
        )}
      </form>

      <div className="appointments-list">
        <h2>My Appointments</h2>

        <label htmlFor="filterDate">Filter appointments by date</label>
        <input
          type="date"
          id="filterDate"
          value={filterDate}
          onChange={(event) => setFilterDate(event.target.value)}
        />
        <button type="button" onClick={() => setFilterDate('')}>
          Show all appointments
        </button>

        {getFilteredAppointments().length === 0 ? (
          <p>No appointments yet.</p>
        ) : (
          getFilteredAppointments().map((appointment) => (
            <div className="appointment-card" key={appointment.id}>
              <h3>{appointment.service}</h3>

              <p>
                Duration:{' '}
                {appointment.duration ?? serviceDuration[appointment.service]}{' '}
                minutes
              </p>

              <p>Name: {appointment.name}</p>
              <p>Email: {appointment.email}</p>
              <p>Date: {appointment.date}</p>
              <p>Time: {appointment.time}</p>

              <p>
                Ends at:{' '}
                {calculateEndTime(
                  appointment.time,
                  appointment.duration ?? serviceDuration[appointment.service],
                )}
              </p>

              <div className="appointment-actions">
                <button type="button" onClick={() => handleEdit(appointment)}>
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(appointment.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default BookingForm;
