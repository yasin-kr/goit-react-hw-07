import { useDispatch } from 'react-redux';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoMdPerson } from 'react-icons/io';
import { MdClose } from 'react-icons/md';
import toast from 'react-hot-toast';
import { deleteContact } from '../../redux/contactsOps.js';
import css from './Contact.module.css';

const Contact = ({ contact }) => {
  const dispatch = useDispatch();

  const handleDelete = async () => {
    try {
      await dispatch(deleteContact(contact.id)).unwrap();
      toast.success('Contact deleted');
    } catch {
      toast.error('Failed to delete contact');
    }
  };

  return (
    <div className={css.card}>
      <div className={css.info}>
        <div className={css.row}>
          <IoMdPerson className={css.icon} />
          <p className={css.name}>{contact.name}</p>
        </div>
        <div className={css.row}>
          <FaPhoneAlt className={css.icon} />
          <p className={css.number}>{contact.number}</p>
        </div>
      </div>
      <button
        className={css.deleteButton}
        type="button"
        onClick={handleDelete}
        aria-label={`${contact.name} delete`}
      >
        <MdClose size={24} />
      </button>
    </div>
  );
};

export default Contact;
