import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaAddressBook, FaUsers } from 'react-icons/fa';
import { Toaster } from 'react-hot-toast';
import ContactForm from '../ContactForm/ContactForm.jsx';
import SearchBox from '../SearchBox/SearchBox.jsx';
import ContactList from '../ContactList/ContactList.jsx';
import { fetchContacts } from '../../redux/contactsOps.js';
import { selectError, selectLoading } from '../../redux/contactsSlice.js';
import css from './App.module.css';

const App = () => {
  const dispatch = useDispatch();
  const loading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={css.page}>
      <main className={css.container}>
        <header className={css.header}>
          <span className={css.iconBox}>
            <FaAddressBook />
          </span>
          <div>
            <h1 className={css.title}>Phonebook</h1>
            <p className={css.text}>
              <FaUsers className={css.textIcon} />
              Save and search your contacts
            </p>
          </div>
        </header>
        <ContactForm />
        <SearchBox />
        {loading && <p className={css.status}>Loading contacts...</p>}
        {error && <p className={css.error}>Something went wrong: {error}</p>}
        <ContactList />
      </main>
      <Toaster position="top-right" />
    </div>
  );
};

export default App;
