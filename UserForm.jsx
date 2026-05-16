function UserForm({ form, setForm, handleSubmit, editingId }) {
  return (
    <form onSubmit={handleSubmit} className="card space-y-5 max-w-2xl">
      <h2 className="text-xl font-semibold text-slate-100">{editingId ? 'Foydalanuvchini yangilash' : 'Foydalanuvchi qo‘shish'}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-300">
          <span>Foydalanuvchi ismi</span>
          <input
            type="text"
            placeholder="Foydalanuvchi ismi"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            required
          />
        </label>
        <label className="space-y-2 text-sm text-slate-300">
          <span>Email</span>
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            required
          />
        </label>
      </div>
      <label className="space-y-2 text-sm text-slate-300">
        <span>Kasbi</span>
        <input
          type="text"
          placeholder="Lavozim"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          className="w-full rounded-2xl border border-slate-700/60 bg-slate-950/90 px-4 py-3 text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          required
        />
      </label>
      <div className="form-actions">
        <button type="submit" className="btn-primary w-full">{editingId ? 'Yangilash' : 'Foydalanuvchi qo‘shish'}</button>
      </div>
    </form>
  )
}

export default UserForm
