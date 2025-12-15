import { useState } from "react"




function ContactForm(props) {
 const [name, setName] = useState("")
 const [phone, setPhone] = useState("")
 const [email, setEmail] = useState("")

 const handleSubmit = (e) => {
   e.preventDefault()
   props.addContact({
     id: Date.now(), name, phone,email})
   setName("")
   setPhone("")
   setEmail("")}




 return (
   <form className="form" onSubmit={handleSubmit}>
     <input
       className="form__input"
       placeholder="Name"
       value={name}
       onChange={e => setName(e.target.value)}/>


     <input
       className="form__input"
       placeholder="Phone"
       value={phone}
       onChange={e => setPhone(e.target.value)}/>

       
     <input
       className="form__input"
       placeholder="Email"
       value={email}
       onChange={e => setEmail(e.target.value)}/>
     <button className="form__btn">Add contact</button>
   </form>)
}
export default ContactForm
