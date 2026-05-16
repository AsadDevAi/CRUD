import { useEffect, useState } from 'react'
import BookForm from '../components/BookForm.jsx'
import BookCard from '../components/BookCard.jsx'
import UserForm from '../components/UserForm.jsx'
import UserCard from '../components/UserCard.jsx'
import { createBook, deleteBook, getBooks, updateBook } from '../services/bookService.js'
import { createUser, deleteUser, getUsers, updateUser } from '../services/userService.js'

const initialBook = { name: '', author: '', pages: '', genre: '' }
const initialUser = { name: '', email: '', role: '' }

function Home() {
  const [books, setBooks] = useState([])
  const [bookForm, setBookForm] = useState(initialBook)
  const [editingBookId, setEditingBookId] = useState(null)

  const [users, setUsers] = useState([])
  const [userForm, setUserForm] = useState(initialUser)
  const [editingUserId, setEditingUserId] = useState(null)

  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    fetchBooks()
    fetchUsers()
  }, [])

  async function fetchBooks() {
    try {
      const response = await getBooks()
      setBooks(response.data)
    } catch (error) {
      setStatusMessage('Kitoblar yuklanmadi. Iltimos backendni ishga tushiring.')
    }
  }

  async function fetchUsers() {
    try {
      const response = await getUsers()
      setUsers(response.data)
    } catch (error) {
      setStatusMessage('Foydalanuvchilar yuklanmadi. Iltimos backendni ishga tushiring.')
    }
  }

  async function handleBookSubmit(e) {
    e.preventDefault()

    if (editingBookId) {
      try {
        const response = await updateBook(editingBookId, bookForm)
        setBooks(books.map((item) => (item._id === editingBookId ? response.data : item)))
        resetBookForm()
        setStatusMessage('Kitob muvaffaqiyatli yangilandi.')
      } catch (error) {
        setStatusMessage('Kitobni yangilashda xatolik yuz berdi.')
      }
      return
    }

    try {
      const response = await createBook(bookForm)
      setBooks([...books, response.data])
      resetBookForm()
      setStatusMessage('Yangi kitob qo‘shildi.')
    } catch (error) {
      setStatusMessage('Kitob yaratishda xatolik yuz berdi.')
    }
  }

  async function handleUserSubmit(e) {
    e.preventDefault()

    if (editingUserId) {
      try {
        const response = await updateUser(editingUserId, userForm)
        setUsers(users.map((item) => (item._id === editingUserId ? response.data : item)))
        resetUserForm()
        setStatusMessage('Foydalanuvchi muvaffaqiyatli yangilandi.')
      } catch (error) {
        setStatusMessage('Foydalanuvchini yangilashda xatolik yuz berdi.')
      }
      return
    }

    try {
      const response = await createUser(userForm)
      setUsers([...users, response.data])
      resetUserForm()
      setStatusMessage('Yangi foydalanuvchi qo‘shildi.')
    } catch (error) {
      setStatusMessage('Foydalanuvchi yaratishda xatolik yuz berdi.')
    }
  }

  async function handleDeleteBook(id) {
    try {
      await deleteBook(id)
      setBooks(books.filter((item) => item._id !== id))
      setStatusMessage('Kitob o‘chirildi.')
    } catch (error) {
      setStatusMessage('Kitobni o‘chirishda xatolik yuz berdi.')
    }
  }

  async function handleDeleteUser(id) {
    try {
      await deleteUser(id)
      setUsers(users.filter((item) => item._id !== id))
      setStatusMessage('Foydalanuvchi o‘chirildi.')
    } catch (error) {
      setStatusMessage('Foydalanuvchini o‘chirishda xatolik yuz berdi.')
    }
  }

  function handleEditBook(book) {
    setEditingBookId(book._id)
    setBookForm({ name: book.name, author: book.author, pages: book.pages, genre: book.genre })
  }

  function handleEditUser(user) {
    setEditingUserId(user._id)
    setUserForm({ name: user.name, email: user.email, role: user.role })
  }

  function resetBookForm() {
    setBookForm(initialBook)
    setEditingBookId(null)
  }

  function resetUserForm() {
    setUserForm(initialUser)
    setEditingUserId(null)
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-12 text-slate-100 md:px-10">
      <div className="app-container mx-auto">
        <section className="grid grid-cols-1 gap-10 xl:grid-cols-2 items-start">
          <div className="flex flex-col gap-10">
            <div className="card w-full overflow-hidden">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-100">Kitoblar</h2>
                  <p className="mt-1 text-sm text-slate-400">Kitob qo‘shish, tahrirlash va o‘chirish bo‘limi.</p>
                </div>
                <button
                  type="button"
                  onClick={resetBookForm}
                  className="rounded-full border border-slate-700/70 bg-slate-950/80 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800/80"
                >
                  Formani tiklash
                </button>
              </div>
              <BookForm form={bookForm} setForm={setBookForm} handleSubmit={handleBookSubmit} editingId={editingBookId} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {books.map((book) => (
                <BookCard key={book._id} book={book} onEdit={handleEditBook} onDelete={handleDeleteBook} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-10">
            <div className="card w-full overflow-hidden">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-semibold text-slate-100">Foydalanuvchilar</h2>
                  <p className="mt-1 text-sm text-slate-400">Foydalanuvchi bazasini boshqarish uchun bo‘lim.</p>
                </div>
                <button
                  type="button"
                  onClick={resetUserForm}
                  className="rounded-full border border-slate-700/70 bg-slate-950/80 px-4 py-2 text-sm text-slate-200 transition hover:bg-slate-800/80"
                >
                  Formani tiklash
                </button>
              </div>
              <UserForm form={userForm} setForm={setUserForm} handleSubmit={handleUserSubmit} editingId={editingUserId} />
            </div>

            <div className="grid gap-6">
              {users.map((user) => (
                <UserCard key={user._id} user={user} onEdit={handleEditUser} onDelete={handleDeleteUser} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Home
