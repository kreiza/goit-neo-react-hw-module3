import css from './Contact.module.css';

export default function Contact({ contact, onDelete }) {
  return (
    <li className={css.item}>
      <div className={css.info}>
        <p className={css.name}>{contact.name}</p>
        <p className={css.number}>{contact.number}</p>
      </div>
      <button
        type="button"
        className={css.button}
        onClick={() => onDelete(contact.id)}
      >
        Delete
      </button>
    </li>
  );
}