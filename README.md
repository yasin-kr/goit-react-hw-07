# Phonebook

A phonebook application built with React, Vite, Redux Toolkit, and MockAPI. The app lets users fetch contacts from a backend, add new contacts, filter the list by name, and delete saved contacts.

## Features

- Fetch contacts from a MockAPI backend
- Add contacts with name and phone number
- Delete contacts from the backend
- Filter contacts by name with a memoized selector
- Handle loading and error states in Redux
- Form validation with Formik and Yup
- Toast notifications for add and delete actions
- Component-level styling with CSS Modules

## Tech Stack

- React
- Vite
- Redux Toolkit
- React Redux
- Axios
- Formik
- Yup
- React Hot Toast
- React Icons
- CSS Modules

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_CONTACTS_API_URL=https://6a077fa8fa9b27c848fa2106.mockapi.io/contacts
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Run lint checks:

```bash
npm run lint
```

## Project Structure

```txt
src/
  components/
    App/
      App.jsx
      App.module.css
    Contact/
      Contact.jsx
      Contact.module.css
    ContactForm/
      ContactForm.jsx
      ContactForm.module.css
    ContactList/
      ContactList.jsx
      ContactList.module.css
    SearchBox/
      SearchBox.jsx
      SearchBox.module.css
  redux/
    contactsOps.js
    contactsSlice.js
    filtersSlice.js
    store.js
  index.css
  main.jsx
```

Each component has its own folder with a JSX file and a CSS module file.

## State Management

The application state is managed with Redux Toolkit.

```js
{
  contacts: {
    items: [],
    loading: false,
    error: null
  },
  filters: {
    name: ''
  }
}
```

The contacts async operations are declared in `src/redux/contactsOps.js` with `createAsyncThunk`:

- `fetchContacts`
- `addContact`
- `deleteContact`

The contacts slice handles pending, fulfilled, and rejected states in `extraReducers`.

The filters slice provides:

- `changeFilter`
- `selectNameFilter`

The filtered contacts list is returned by the memoized `selectFilteredContacts` selector.

## Backend

Contacts are stored in MockAPI and accessed through the `/contacts` endpoint. The base endpoint is read from the `VITE_CONTACTS_API_URL` environment variable.

## Notes

Redux Persist is not used in this version. Contacts are loaded from the backend when the app starts.
