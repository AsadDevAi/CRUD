function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="card w-full min-w-0 card-min">
      <div className="mb-5 flex items-center justify-between gap-3">
        <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-200">Kitob</span>
        <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs text-slate-400">{book.genre || 'Nomaʼlum'}</span>
      </div>
      <h3 className="text-2xl font-semibold text-slate-100">{book.name}</h3>
      <p className="mt-3 text-sm text-slate-400">
        <span className="font-semibold text-slate-200">Muallif:</span> {book.author}
      </p>
      <p className="mt-2 text-sm text-slate-400">
        <span className="font-semibold text-slate-200">Sahifa:</span> {book.pages}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => onEdit(book)} className="btn-ghost">Tahrirlash</button>
        <button type="button" onClick={() => onDelete(book._id)} className="btn-danger">O'chirish</button>
      </div>
    </div>
  )
}

export default BookCard
