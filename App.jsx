import { useState, useEffect } from "react"
import "./App.css"
function App() {
  const [event, setEvent] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [registeredEvents, setRegisteredEvents] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(reponse => reponse.json())
      .then(data => {

        const cities = ["Mumbai", "Bengaluru", "Chennai", "Delhi", "Kolkata"];

        const mappedData = data.map((data) => ({
          id: data.id,
          title: data.title,
          location: cities[data.id % cities.length],
          date: "15-" + ((data.id % 12) + 1) + "-2026"
        }))
        setEvent(mappedData);
      })
  }, [])


  const filteredData = event.filter(
    e => e.title.toLowerCase().includes(searchText.toLowerCase())
  )






  function handleRegister(id) {
    if(registeredEvents.includes(id)==false)
    setRegisteredEvents([...registeredEvents, id]);
  }



 return (
  <div>
    <div className="header">
      <h1>NGO Explorer 🤝</h1>
      <p>Discover and register for social impact events</p>
    </div>

    <div className="container">
      <input className="search-bar" 
      type="text"
    placeholder="Search for events"
    value={searchText}
    onChange={((e)=> setSearchText(e.target.value))} />
      <p className="stats">Total Registered: {registeredEvents.length}</p>

      <div className="cards-grid">
        {filteredData.map(event => (
          <div className="card" key={event.id}>
            <h3>{event.title}</h3>
            <p>📍 <span>{event.location}</span></p>
            <p>📅 <span>{event.date}</span></p>
            <button
              className={registeredEvents.includes(event.id) ? "btn-register registered" : "btn-register"}
              onClick={() => handleRegister(event.id)}
            >
              {registeredEvents.includes(event.id) ? "Registered ✅" : "Register"}
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
)

}

export default App