import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Plus, ShoppingBasket, Trash2, Check, Circle, LoaderCircle } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const loadItems = useCallback(async () => {
    try {
      setError("");
      const { data } = await axios.get(`${API}/items`);
      setItems(data);
    } catch {
      setError("Could not load your list. Check that the API and MongoDB are running.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { loadItems(); }, [loadItems]);

  async function addItem(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName || busy) return;
    setBusy(true); setError("");
    try {
      const { data } = await axios.post(`${API}/items`, { name: cleanName });
      setItems((current) => [data, ...current]);
      setName("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add this item.");
    } finally { setBusy(false); }
  }

  async function toggleItem(id) {
    try {
      const { data } = await axios.patch(`${API}/items/${id}`);
      setItems((current) => current.map((item) => item._id === id ? data : item));
    } catch { setError("Unable to update this item."); }
  }

  async function deleteItem(id) {
    try {
      await axios.delete(`${API}/items/${id}`);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch { setError("Unable to delete this item."); }
  }

  const completed = items.filter((item) => item.purchased).length;
  const visibleItems = useMemo(() => items.filter((item) => {
    if (filter === "active") return !item.purchased;
    if (filter === "completed") return item.purchased;
    return true;
  }), [items, filter]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Basket home">
          <span className="brand-icon"><ShoppingBasket size={21} /></span>
          <span>basket<span className="brand-dot">.</span></span>
        </a>
        <span className="top-note">YOUR EVERYDAY LIST, SIMPLIFIED</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-line" /> SMARTER SHOPPING STARTS HERE</div>
        <h1>Make room for<br /><em>what matters.</em></h1>
        <p className="hero-copy">Keep your essentials in one place. Add it, tick it off, and enjoy a little more headspace.</p>
      </section>

      <section className="list-card" aria-label="Shopping list">
        <div className="list-heading">
          <div>
            <p className="section-kicker">YOUR CHECKLIST</p>
            <h2>Shopping list</h2>
          </div>
          <div className="progress-bubble"><strong>{completed}/{items.length}</strong><span>DONE</span></div>
        </div>

        <div className="progress-track"><span style={{ width: `${items.length ? completed / items.length * 100 : 0}%` }} /></div>

        <form className="add-form" onSubmit={addItem}>
          <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100}
            placeholder="What do you need today?" aria-label="New shopping item" />
          <button type="submit" disabled={!name.trim() || busy} aria-label="Add item">
            {busy ? <LoaderCircle className="spin" size={19} /> : <Plus size={20} />}
            <span>Add item</span>
          </button>
        </form>

        {error && <div className="error-message" role="alert">{error}</div>}

        <div className="filter-row">
          <span className="items-count">{items.length} {items.length === 1 ? "ITEM" : "ITEMS"}</span>
          <div className="filters" role="group" aria-label="Filter items">
            {["all", "active", "completed"].map((value) => (
              <button key={value} className={filter === value ? "filter active-filter" : "filter"}
                onClick={() => setFilter(value)} type="button">
                {value[0].toUpperCase() + value.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="empty-state"><LoaderCircle className="spin" size={25} /><p>Loading your list…</p></div>
        ) : visibleItems.length ? (
          <ul className="item-list">
            {visibleItems.map((item) => (
              <li className={`item-row ${item.purchased ? "is-done" : ""}`} key={item._id}>
                <button className="check-button" onClick={() => toggleItem(item._id)}
                  aria-label={item.purchased ? `Mark ${item.name} as not purchased` : `Mark ${item.name} as purchased`}>
                  {item.purchased ? <span className="checked-icon"><Check size={14} /></span> : <Circle size={21} />}
                </button>
                <span className="item-name">{item.name}</span>
                <button className="delete-button" onClick={() => deleteItem(item._id)}
                  aria-label={`Delete ${item.name}`}><Trash2 size={17} /></button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <span className="empty-icon"><ShoppingBasket size={25} /></span>
            <h3>{items.length ? "Nothing in this view" : "Your list is a blank canvas"}</h3>
            <p>{items.length ? "Try another filter to see your items." : "Add your first item above and make today count."}</p>
          </div>
        )}

        <footer className="list-footer">
          <span><span className="status-dot" /> SAVED TO YOUR DATABASE</span>
          <span>{items.length - completed} LEFT TO GET</span>
        </footer>
      </section>
      <footer className="page-footer">LESS FORGETTING. MORE LIVING. <span>✳</span></footer>
    </main>
  );
}