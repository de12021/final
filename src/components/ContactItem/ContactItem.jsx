import ContactList from "../ContactList/ContactList"

function ContactItem(props) {
    return (
      <div className="item">
        <div className="item__info">
          <p className="item__name">{props.contact.name}</p>
          <p className="item__text">{props.contact.phone}</p>
          <p className="item__text">{props.contact.email}</p>
        </div>
        <button
          className="item__delete"
          onClick={() => props.deleteContact(props.contact.id)}>X</button>
      </div>
    )
   }
   export default ContactItem
   