import Contact from "../Contact/Contact";

export default function ContactList({ contacts, onDelete }) {
  return (
    <ul>
      {contacts.map((c) => (
        <Contact key={c.id} contact={c} onDelete={onDelete} />
      ))}
    </ul>
  );
}