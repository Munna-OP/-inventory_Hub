export default function EmptyState({ title, subtitle, action }) {
  return (
    <div className="card pad" style={{ textAlign: 'center', padding: 26 }}>
      <div className="h2">{title}</div>
      <div style={{ height: 8 }} />
      <div className="p">{subtitle}</div>
      {action ? (
        <>
          <div style={{ height: 14 }} />
          {action}
        </>
      ) : null}
    </div>
  )
}
