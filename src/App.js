import logo from './logo.svg';
import './App.css';
import ContactForm from './components/ContactForm/ContactForm';
import ContactList from './components/ContactList/ContactList';
import { useState, useEffect } from 'react';
import './styles/style.css'

function App() {

  const [contacts, SetContacts] = useState([])
  useEffect(() => {
    console.log("появились контакты", contacts)

  }, [contacts])

  const addContact = (contact) => {
    SetContacts(prev => [...prev, contact])
  }

  const deleteContact = (id) => {
    SetContacts(prev=> prev.filter(con => con.id !== id))
  }


  return (
    <div className="App">
        <div className="app">
            <h1 className="app__title">Contact Manager</h1>
            <ContactForm addContact={addContact} />
            {contacts.length === 0 ? (
                <p className="app__empty">контактов нет</p>
            ) : (
            <ContactList contacts={contacts} deleteContact={deleteContact} />
            )}
        </div>
    </div>
    );}
 export default App;
 