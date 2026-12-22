'use client';

import { useEffect, useState } from 'react';
import { LEAD_STATUSES } from '@/lib/skin-intelligence';

const GOLD = '#C6A769';
const TAUPE = '#4A403A';
const m = { fontFamily: 'var(--font-montserrat)' };
const PAGE_URL = 'https://www.roxanaicaaesthetic.com/chestionar';

type Raspuns = { nr: number; intrebare: string; raspunsuri: string[] };

type Lead = {
  id: string;
  created_at: string;
  nume: string;
  telefon: string;
  email: string | null;
  sursa: string | null;
  gdpr_consent_at: string | null;
  completed_at: string | null;
  raspunsuri: Raspuns[] | null;
  profil_principal: string | null;
  profil_secundar: string | null;
  profil_tertiar: string | null;
  whatsapp_click_at: string | null;
  status: string;
  notite: string | null;
};

const STATUS_COLORS: Record<string, string> = {
  'Nouă': '#C6A769',
  'Contactată': '#6B8CAE',
  'Programată': '#8E7CC3',
  'Finalizată': '#4E8C5A',
};

const SOURCE_LABELS: Record<string, string> = {
  instagram: 'Instagram',
  facebook: 'Facebook',
  tiktok: 'TikTok',
  website: 'Website',
};

function fmt(dt: string | null | undefined, withTime = false) {
  if (!dt) return '—';
  return new Date(dt).toLocaleString('ro-RO', {
    day: '2-digit', month: 'short', year: 'numeric',
    ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
  });
}

function Stat({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-white border border-[#E8E1D8] p-4 flex flex-col gap-1">
      <p className="text-[10px] uppercase tracking-widest" style={{ ...m, color: GOLD, fontWeight: 500 }}>{label}</p>
      <p className="text-3xl font-light" style={{ fontFamily: 'var(--font-cormorant)', color: TAUPE }}>{value}</p>
      {sub && <p className="text-[11px]" style={{ ...m, color: '#9CA3AF' }}>{sub}</p>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const color = STATUS_COLORS[status] || GOLD;
  return (
    <span className="inline-block text-[10px] uppercase tracking-wide px-2 py-1 whitespace-nowrap" style={{ ...m, color, border: `1px solid ${color}`, fontWeight: 600 }}>
      {status}
    </span>
  );
}

function Fisa({ lead, password, onBack, onSaved }: { lead: Lead; password: string; onBack: () => void; onSaved: (l: Lead) => void }) {
  const [status, setStatus] = useState(lead.status);
  const [notite, setNotite] = useState(lead.notite || '');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const save = async () => {
    setSaving(true);
    setMsg('');
    const res = await fetch('/api/skin-intelligence/admin', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ id: lead.id, status, notite }),
    });
    setSaving(false);
    if (res.ok) {
      setMsg('✓ Salvat');
      onSaved({ ...lead, status, notite });
      setTimeout(() => setMsg(''), 2000);
    } else {
      setMsg('Eroare la salvare');
    }
  };

  const phoneDigits = lead.telefon.replace(/[^\d]/g, '').replace(/^0/, '40');

  const row = (label: string, value: React.ReactNode) => (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 border-b border-[#F1F5F9]">
      <span className="text-[11px] uppercase tracking-wide sm:w-48 shrink-0" style={{ ...m, color: '#9CA3AF' }}>{label}</span>
      <span className="text-sm" style={{ ...m, color: TAUPE }}>{value}</span>
    </div>
  );

  return (
    <div>
      <button onClick={onBack} className="text-xs mb-6" style={{ ...m, color: GOLD, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        ← Înapoi la listă
      </button>

      <div className="bg-white border border-[#E8E1D8] p-6 mb-5">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-xs uppercase tracking-widest mb-1" style={{ ...m, color: GOLD, fontWeight: 500 }}>Skin Intelligence</p>
            <h2 className="text-3xl" style={{ fontFamily: 'var(--font-cormorant)', color: TAUPE, fontWeight: 300 }}>{lead.nume}</h2>
          </div>
          <StatusBadge status={lead.status} />
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          <a href={`tel:${lead.telefon}`} className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>📞 Sună</a>
          <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noopener noreferrer" className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>WhatsApp</a>
          {lead.email && (
            <a href={`mailto:${lead.email}`} className="text-xs px-3 py-2 border border-[#E8E1D8] hover:border-[#C6A769]" style={{ ...m, color: TAUPE }}>✉ E-mail</a>
          )}
        </div>
        {row('Telefon', lead.telefon)}
        {row('E-mail', lead.email || '—')}
        {row('Început chestionar', fmt(lead.created_at, true))}
        {row('Terminat chestionar', lead.completed_at ? fmt(lead.completed_at, true) : <span style={{ color: '#B8952A' }}>Nu a terminat</span>)}
        {row('Profil principal', lead.profil_principal || '—')}
        {row('Profil secundar', lead.profil_secundar || '—')}
        {row('A treia direcție', lead.profil_tertiar || '—')}
        {row('A apăsat WhatsApp', lead.whatsapp_click_at ? fmt(lead.whatsapp_click_at, true) : 'Nu')}
        {row('Sursa', SOURCE_LABELS[lead.sursa || ''] || lead.sursa || '—')}
        {row('Acord GDPR', lead.gdpr_consent_at ? `Da · ${fmt(lead.gdpr_consent_at, true)}` : '—')}
      </div>

      <div className="bg-white border border-[#E8E1D8] p-6 mb-5">
        <p className="text-xs uppercase tracking-widest mb-4" style={{ ...m, color: GOLD, fontWeight: 500 }}>Răspunsuri</p>
        {!lead.raspunsuri?.length && <p className="text-sm" style={{ ...m, color: '#9CA3AF' }}>Chestionarul nu a fost terminat.</p>}
        {lead.raspunsuri?.map(r => (
          <div key={r.nr} className="py-3 border-b border-[#F1F5F9]">
            <p className="text-sm mb-1.5" style={{ fontFamily: 'var(--font-cormorant)', color: TAUPE, fontSize: '1.05rem' }}>
              <span style={{ ...m, color: GOLD, fontSize: '0.7rem', fontWeight: 600, marginRight: 8 }}>{r.nr}.</span>
              {r.intrebare}
            </p>
            <ul className="pl-6 list-disc">
              {r.raspunsuri.map(a => <li key={a} className="text-sm" style={{ ...m, color: '#7A6F66' }}>{a}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-white border border-[#E8E1D8] p-6 mb-8 flex flex-col gap-4">
        <p className="text-xs uppercase tracking-widest" style={{ ...m, color: GOLD, fontWeight: 500 }}>Urmărire</p>
        <div>
          <label htmlFor="si-status" className="block text-[11px] uppercase tracking-wide mb-1" style={{ ...m, color: '#9CA3AF' }}>Status</label>
          <select id="si-status" value={status} onChange={e => setStatus(e.target.value)} className="w-full sm:w-72 px-3 py-2 border border-[#E8E1D8] text-sm bg-white" style={{ ...m, color: TAUPE }}>
            {LEAD_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="si-notite" className="block text-[11px] uppercase tracking-wide mb-1" style={{ ...m, color: '#9CA3AF' }}>Notițe personale</label>
          <textarea id="si-notite" value={notite} onChange={e => setNotite(e.target.value)} rows={5} className="w-full px-3 py-2 border border-[#E8E1D8] text-sm bg-white resize-y" style={{ ...m, color: TAUPE }} />
        </div>
        <div className="flex items-center gap-4">
          <button onClick={save} disabled={saving} className="btn-gold" style={m}>{saving ? 'Se salvează…' : 'Salvează'}</button>
          {msg && <span className="text-xs" style={{ ...m, color: msg.startsWith('✓') ? '#4E8C5A' : '#B91C1C' }}>{msg}</span>}
        </div>
      </div>
    </div>
  );
}

export default function SkinIntelligenceLeadsAdmin({ password }: { password: string }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filter, setFilter] = useState('Toate');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    fetch('/api/skin-intelligence/admin', { headers: { 'x-admin-password': password } })
      .then(async res => {
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (!alive) return;
        setLeads(json.leads || []);
        setError('');
      })
      .catch(() => {
        if (alive) setError('Nu s-au putut încărca datele. Verifică dacă tabelul Skin Intelligence a fost creat în Supabase.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => { alive = false; };
  }, [password, reloadKey]);

  if (selected) {
    return (
      <Fisa
        lead={selected}
        password={password}
        onBack={() => setSelected(null)}
        onSaved={l => { setLeads(prev => prev.map(x => (x.id === l.id ? l : x))); setSelected(l); setReloadKey(k => k + 1); }}
      />
    );
  }

  const s = search.trim().toLowerCase();
  const visible = leads.filter(l =>
    (filter === 'Toate' || l.status === filter) &&
    (!s || l.nume.toLowerCase().includes(s) || l.telefon.includes(s) || (l.email || '').toLowerCase().includes(s))
  );

  const completed = leads.filter(l => l.completed_at);
  const profileCount = completed.reduce<Record<string, number>>((acc, l) => {
    if (l.profil_principal) acc[l.profil_principal] = (acc[l.profil_principal] || 0) + 1;
    return acc;
  }, {});
  const topProfile = Object.entries(profileCount).sort((a, b) => b[1] - a[1])[0];
  const sourceCount = leads.reduce<Record<string, number>>((acc, l) => {
    const k = SOURCE_LABELS[l.sursa || ''] || 'Website';
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});

  return (
    <div style={m}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-xs uppercase tracking-widest" style={{ color: GOLD, fontWeight: 500 }}>Skin Intelligence – Solicitări</p>
        <a href={PAGE_URL} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 text-xs border border-[#E8E1D8] bg-white" style={{ color: TAUPE }}>Vezi chestionarul ↗</a>
      </div>

      {error && <div className="bg-white border border-[#F5C2C2] p-4 mb-6 text-sm" style={{ color: '#B91C1C' }}>{error}</div>}

      {!error && !loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          <Stat label="Solicitări" value={leads.length} sub={`${completed.length} au terminat chestionarul`} />
          <Stat label="Au apăsat WhatsApp" value={leads.filter(l => l.whatsapp_click_at).length} />
          <Stat label="Programate" value={leads.filter(l => l.status === 'Programată' || l.status === 'Finalizată').length} />
          <Stat label="Profil cel mai des" value={topProfile ? topProfile[1] : '—'} sub={topProfile ? topProfile[0] : undefined} />
        </div>
      )}
      {!error && !loading && leads.length > 0 && (
        <p className="text-[11px] mb-8" style={{ color: '#9CA3AF' }}>
          Surse: {Object.entries(sourceCount).map(([k, v]) => `${k} ${v}`).join(' · ')}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-2 mb-4 mt-6">
        <input type="text" placeholder="Caută după nume, telefon, e-mail…" value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 px-4 py-2 border text-xs outline-none bg-white" style={{ borderColor: '#E8E1D8', color: TAUPE }} />
        <select value={filter} onChange={e => setFilter(e.target.value)} className="px-3 py-2 border text-xs bg-white" style={{ borderColor: '#E8E1D8', color: TAUPE }}>
          {['Toate', ...LEAD_STATUSES].map(st => (
            <option key={st} value={st}>{st}{st !== 'Toate' ? ` (${leads.filter(l => l.status === st).length})` : ` (${leads.length})`}</option>
          ))}
        </select>
      </div>

      {loading && <p className="text-center py-10 text-sm" style={{ color: '#9CA3AF' }}>Se încarcă…</p>}
      {!loading && !error && visible.length === 0 && (
        <div className="bg-white border border-[#E8E1D8] p-10 text-center">
          <p className="text-sm" style={{ color: '#9CA3AF' }}>{leads.length === 0 ? 'Nicio solicitare încă.' : 'Nicio solicitare pentru filtrul ales.'}</p>
        </div>
      )}
      {!loading && visible.length > 0 && (
        <div className="bg-white border border-[#E8E1D8] overflow-x-auto">
          <table className="w-full min-w-[680px]">
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #F1F5F9' }}>
                {['Nume', 'Profil principal', 'Sursa', 'Status', 'Data', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs uppercase tracking-wide" style={{ color: '#94A3B8', fontWeight: 400 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((l, i) => (
                <tr key={l.id} style={{ borderBottom: '1px solid #F1F5F9', background: i % 2 === 0 ? 'white' : '#FAFAFA' }}>
                  <td className="px-4 py-3">
                    <p className="text-sm font-medium" style={{ color: TAUPE }}>{l.nume}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{l.telefon}</p>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: TAUPE }}>
                    {l.profil_principal || <span style={{ color: '#B8952A' }}>Nu a terminat</span>}
                    {l.whatsapp_click_at && <span className="ml-2 text-[10px]" style={{ color: '#4E8C5A' }}>· WhatsApp</span>}
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: TAUPE }}>{SOURCE_LABELS[l.sursa || ''] || '—'}</td>
                  <td className="px-4 py-3"><StatusBadge status={l.status} /></td>
                  <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: '#9CA3AF' }}>{fmt(l.created_at, true)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setSelected(l)} className="text-xs px-3 py-1 border" style={{ borderColor: GOLD, color: GOLD, background: 'none', cursor: 'pointer' }}>
                      Vezi →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
