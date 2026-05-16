function BookForm({ form, setForm, handleSubmit, editingId }) {
  return (
    <form onSubmit={handleSubmit} className="card space-y-5 max-w-2xl">
      <h2 className="text-xl font-semibold text-slate-100">{editingId ? 'Kitobni yangilash' : 'Kitob qo‘shish'}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Kitob nomi</span>
          <input
            type="text"
            placeholder="Kitob nomi"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Muallif</span>
          <input
            type="text"
            placeholder="Muallif"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            required
          />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Sahifa soni</span>
          <input
            type="number"
            placeholder="Sahifa soni"
            value={form.pages}
            onChange={(e) => setForm({ ...form, pages: e.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            min="1"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Janr</span>
          <input
            type="text"
            placeholder="Janr"
            value={form.genre}
            onChange={(e) => setForm({ ...form, genre: e.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            required
          />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary w-full">
          {editingId ? 'Yangilash' : 'Kitob qo‘shish'}
        </button>
      </div>
    </form>
  )
}

export default BookForm
