import { useState } from 'react'

const MOCK_CALENDARS = [
  { id: 'cal-standard', name: 'Standard Business Hours', timezone: 'Asia/Ho_Chi_Minh', workDays: 'Mon-Fri', hours: '08:00-17:00' },
  { id: 'cal-24x7', name: '24x7 Support', timezone: 'UTC', workDays: 'All', hours: '00:00-24:00' },
  { id: 'cal-extended', name: 'Extended Hours', timezone: 'Asia/Ho_Chi_Minh', workDays: 'Mon-Sat', hours: '07:00-20:00' },
]

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 700, marginBottom: '0.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' },
  field: { },
  fieldLabel: { color: '#64748b', fontSize: '0.75rem' },
  fieldValue: { color: '#94a3b8', fontSize: '0.85rem', fontWeight: 500 },
}

export default function ServiceCalendarPage() {
  const [calendars] = useState(MOCK_CALENDARS)

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>📅 Service Calendars</h1>
        <button style={S.btn}>+ Tạo Calendar</button>
      </div>
      <div>
        {calendars.map((cal) => (
          <div key={cal.id} style={S.card}>
            <div style={S.name}>{cal.name}</div>
            <div style={S.grid}>
              {[['Timezone', cal.timezone], ['Ngày làm việc', cal.workDays], ['Giờ làm việc', cal.hours]].map(([k, v]) => (
                <div key={k} style={S.field}>
                  <div style={S.fieldLabel}>{k}</div>
                  <div style={S.fieldValue}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
