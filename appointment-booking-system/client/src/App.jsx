import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import BookingForm from './components/BookingForm';

function App() {
  return(
    <div className = "app">
      <Navbar />
      <main>
        <Hero />

        <section className = "services" id = "services">
          <h2>Our Services</h2>

          <div className = "service-list">
           <ServiceCard
           name = "Haircut"
            description = "Professional haircut tailored to your style."
            price = {1000}
            duration = {30}
            />

            <ServiceCard
           name = "Hair Styling"
            description = "Get the perfect hairstyle you've always wanted."
            price = {1500}
            duration = {45}
            />

            <ServiceCard
           name = "Beard Trim"
            description = "Professional beard grooming."
            price = {700}
            duration = {20}
            />

            <ServiceCard
           name = "Facial Treatment"
            description = "Professional facial treatment for healthy skin."
            price = {2000}
            duration = {60}
            />
          </div>
        </section>
        <BookingForm />
      </main>
    </div>
  )}

  export default App;