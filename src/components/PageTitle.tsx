export default function PageTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-semibold text-ink">{title}</h1>
      {sub && <p className="mt-1 text-slate">{sub}</p>}
    </div>
  )
}
