# Phonebook

React, Vite, Redux Toolkit ve MockAPI ile geliştirilmiş bir telefon rehberi uygulaması. Uygulama backend üzerinden kişileri getirir, yeni kişi ekler, ada göre filtreleme yapar ve kayıtlı kişileri siler.

## Özellikler

- MockAPI backend üzerinden kişileri getirme
- İsim ve telefon numarası ile kişi ekleme
- Kişileri backend üzerinden silme
- Ada göre kişi arama
- Filtrelenen kişi listesini memoized selector ile hesaplama
- Redux içinde loading ve error durumlarını yönetme
- Formik ve Yup ile form doğrulama
- Kişi ekleme ve silme işlemleri için bildirim gösterme
- CSS Modules ile bileşen bazlı stil kullanımı

## Kullanılan Teknolojiler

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

## Kurulum

Bağımlılıkları yükleyin:

```bash
npm install
```

Proje ana dizininde `.env` dosyası oluşturun:

```env
VITE_CONTACTS_API_URL=https://6a077fa8fa9b27c848fa2106.mockapi.io/contacts
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Projeyi build edin:

```bash
npm run build
```

Lint kontrolünü çalıştırın:

```bash
npm run lint
```

## Proje Yapısı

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

Her bileşen kendi klasöründe yer alır. JSX dosyası ve CSS module dosyası aynı klasör içinde tutulur.

## Durum Yönetimi

Uygulama durumu Redux Toolkit ile yönetilir.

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

Asenkron kişi işlemleri `src/redux/contactsOps.js` dosyasında `createAsyncThunk` ile tanımlanır:

- `fetchContacts`
- `addContact`
- `deleteContact`

Contacts slice içinde pending, fulfilled ve rejected durumları `extraReducers` ile işlenir.

Filters slice içinde:

- `changeFilter`
- `selectNameFilter`

bulunur.

Filtrelenmiş kişi listesi, memoized `selectFilteredContacts` selector fonksiyonu ile döndürülür.

## Backend

Kişiler MockAPI üzerinde saklanır ve `/contacts` endpoint'i üzerinden yönetilir. Endpoint adresi `VITE_CONTACTS_API_URL` ortam değişkeninden okunur.

## Not

Bu sürümde Redux Persist kullanılmaz. Kişiler uygulama açıldığında backend üzerinden yüklenir.
