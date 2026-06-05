
## Fitur Utama

Aplikasi ini memiliki beberapa fitur utama yang dibuat untuk mendukung interaksi layaknya media sosial sederhana.

• Fetch API Pengguna
Mengambil data pengguna dari API publik untuk digunakan di dalam aplikasi.

• Beranda (Feed)
Menampilkan postingan dari berbagai pengguna secara dinamis.

• Interaksi Postingan
Fitur interaksi yang tersedia pada postingan meliputi:

• Like dan Unlike
Pengguna dapat memberikan atau menghapus like pada postingan. Status like dikelola menggunakan state sehingga mencegah klik ganda.

• Komentar
Pengguna dapat menambahkan komentar baru secara langsung tanpa perlu me-refresh halaman.

• Manajemen Pengguna
Fitur pengelolaan pengguna meliputi:

• Follow dan Unfollow
Pengguna dapat mengikuti atau berhenti mengikuti akun lain.

• Pencarian
Pengguna dapat mencari akun berdasarkan nama atau username.

• Profil Pengguna
Menampilkan informasi profil beserta postingan milik pengguna tertentu melalui modal.

• Pembuatan Postingan
Pengguna dapat membuat postingan baru dengan batasan jumlah karakter tertentu.

## Penggunaan React Hooks

Aplikasi ini menggunakan beberapa React Hooks utama, yaitu useState, useEffect, useContext, dan useRef. Masing-masing hook memiliki fungsi yang berbeda dalam mengatur data dan interaksi pada aplikasi.

### 1. useState

useState digunakan untuk mengelola state lokal pada komponen, seperti input teks, status dropdown, tab aktif, dan data lainnya yang dapat berubah selama aplikasi berjalan.

Contoh penggunaan pada CreatePost.jsx:

```jsx
import { useState } from "react";

export default function CreatePost({ currentUser, onPost }) {
  // Menyimpan isi teks postingan
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim()) return;
    onPost(content);
    setContent(""); // Reset input setelah posting berhasil
  }

  return (
    <textarea
      value={content}
      onChange={e => setContent(e.target.value)}
      placeholder="What's on your mind?"
    />
  );
}
```

Pada kode di atas, useState digunakan untuk menyimpan isi teks postingan yang ditulis pengguna. Ketika posting berhasil dikirim, isi input akan dikosongkan kembali.

### 2. useEffect

useEffect digunakan untuk menangani proses yang berjalan di luar render utama komponen, seperti mengambil data dari API, mendeteksi klik pengguna, atau menjalankan event tertentu.

Contoh penggunaan fetch API pada SocialContext.jsx:

```jsx
import { useState, useEffect } from "react";

// ... dalam komponen Provider
useEffect(() => {
  // Mengambil data pengguna dari API saat aplikasi pertama kali dijalankan
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => {
      if (!res.ok) throw new Error("Failed to fetch users");
      return res.json();
    })
    .then(data => {
      // Menyimpan data pengguna ke state
      setLoading(false);
    })
    .catch(err => {
      setError(err.message);
      setLoading(false);
    });
}, []);
```

Array dependency kosong [] menandakan bahwa useEffect hanya dijalankan satu kali saat komponen pertama kali dimuat.

Contoh lain pada SearchBar.jsx:

```jsx
import { useEffect, useRef, useState } from "react";

export default function SearchBar({ onSearch, onSelectUser }) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function handleClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);

    return () => document.removeEventListener("mousedown", handleClick);
  }, []);
}
```

Kode tersebut digunakan untuk mendeteksi klik di luar area pencarian sehingga dropdown dapat tertutup secara otomatis.

### 3. useContext

useContext digunakan untuk membagikan data global ke berbagai komponen tanpa harus mengirim props secara berulang.

Contoh penggunaan pada App.jsx:

```jsx
import { useContext } from "react";
import { SocialContext } from "./context/SocialContext";

function App() {
  const {
    posts,
    users,
    currentUser,
    loading,
    error,
    toggleLike,
    addComment,
    addPost,
  } = useContext(SocialContext);

  if (loading) return <div>Loading...</div>;

  return (
    <CreatePost currentUser={currentUser} onPost={addPost} />
  );
}
```

Dengan useContext, data seperti postingan, pengguna, dan fungsi interaksi dapat diakses langsung dari context tanpa perlu prop drilling.

### 4. useRef

useRef digunakan untuk mengakses elemen DOM secara langsung.

Contoh penggunaan pada CommentSection.jsx:

```jsx
import { useState, useRef } from "react";

export default function CommentSection({ comments, onAddComment, currentUser }) {
  const [text, setText] = useState("");
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    onAddComment(text);
    setText("");

    // Mengembalikan fokus ke input
    inputRef.current?.focus();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write a comment..."
      />

      <button type="submit">Send</button>
    </form>
  );
}
```

Pada contoh tersebut, useRef digunakan untuk memberikan fokus kembali ke kolom input setelah komentar berhasil dikirim.

## Cara Menjalankan Aplikasi

1. Pastikan Node.js sudah terinstal pada perangkat.

2. Install seluruh dependensi dengan menjalankan perintah berikut:

```bash
npm install
```

3. Jalankan development server menggunakan perintah:

```bash
npm run dev
```

4. Buka browser lalu akses alamat yang diberikan, biasanya:

```txt
http://localhost:5173/
```

atau

```txt
http://localhost:5174/
```
