import { useState, useEffect } from "react";
import { Menu, X, Instagram, Mail, MessageCircle, Upload, Truck, Camera, Brush, Check, Star, ShieldCheck, Pencil, Palette, Clock, ArrowRight, Heart, Calendar, Ruler, Gift } from "lucide-react";

/* ============ EDIT THESE ============ */
const WHATSAPP = "91XXXXXXXXXX"; // country code + number, no + or spaces
const INSTAGRAM = "https://instagram.com/YOUR_HANDLE";
const EMAIL = "hello@example.com";
const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

// Six offerings. "from" prices are SAMPLE values in ₹ - change to Mercy's real rates.
const OFFERINGS = [
  { key: "canvas", pillar: "art", name: "Customized Canvas Paintings", desc: "People, sentimental things and memorable places, painted on canvas.", from: 2499, icon: Brush, tags: ["Anniversaries", "Weddings", "Housewarming"] },
  { key: "pencil", pillar: "art", name: "Pencil Sketching", desc: "Classic graphite portraits and detailed sketches.", from: 799, icon: Pencil, tags: ["Birthdays", "Anniversaries", "Festivals"] },
  { key: "color", pillar: "art", name: "Color Pencil Realistic Sketch", desc: "Lifelike, layered colour realism from your photo.", from: 1499, icon: Heart, tags: ["Birthdays", "Weddings", "Festivals"] },
  { key: "pastel", pillar: "art", name: "Oil Pastel Art", desc: "Vibrant, textured, hand-blended pieces.", from: 1199, icon: Palette, tags: ["Housewarming", "Festivals", "Desk Decor"] },
  { key: "polaroid", pillar: "gift", name: "Photo Polaroids", desc: "Personalised sets with custom captions and dates.", from: 349, icon: Camera, tags: ["Birthdays", "Anniversaries", "Desk Decor"] },
  { key: "calendar", pillar: "gift", name: "Monthly Calendar Polaroids with Wooden Stand", desc: "A 12-month photo desk calendar on a handcrafted wooden stand.", from: 999, icon: Calendar, tags: ["Festivals", "Housewarming", "Desk Decor"] },
];

// Sample artworks. Replace each `img` with a link to Mercy's own photo (GitHub / Cloudinary).
const ARTWORKS = [
  { id: 1, title: "Portrait on Canvas", offer: "canvas", medium: "Acrylic / oil on stretched canvas", sizes: "12x16, 18x24, Custom", time: "10-14 days", price: 2499, ratio: "4/5", img: U("photo-1578301978693-85fa9c0320b9") },
  { id: 2, title: "Realistic Pencil Portrait", offer: "pencil", medium: "Graphite on drawing paper", sizes: "A4, A3", time: "5-7 days", price: 799, ratio: "1/1", img: U("photo-1456086272160-b28b0645b729") },
  { id: 3, title: "Colour Pencil Realism", offer: "color", medium: "Colour pencil on paper", sizes: "A4, A3", time: "7-10 days", price: 1499, ratio: "3/4", img: U("photo-1580136579312-94651dfd596d") },
  { id: 4, title: "Oil Pastel Landscape", offer: "pastel", medium: "Oil pastel on heavy paper", sizes: "A4, A3", time: "5-8 days", price: 1199, ratio: "4/3", img: U("photo-1541961017774-22349e4a1262") },
  { id: 5, title: "Favourite Place on Canvas", offer: "canvas", medium: "Acrylic on canvas", sizes: "12x16, 18x24, Custom", time: "10-14 days", price: 2999, ratio: "1/1", img: U("photo-1579783902614-a3fb3927b6a5") },
  { id: 6, title: "Photo Polaroid Set", offer: "polaroid", medium: "Printed Polaroid-style photos", sizes: "Set of 12, 24", time: "2-4 days", price: 349, ratio: "4/5", img: U("photo-1452860606245-08befc0ff44b") },
  { id: 7, title: "Calendar with Wooden Stand", offer: "calendar", medium: "12 Polaroids + wooden stand", sizes: "Desk size", time: "4-6 days", price: 999, ratio: "4/3", img: U("photo-1516981879613-9f5da904015f") },
  { id: 8, title: "Graphite Sketch Study", offer: "pencil", medium: "Graphite on paper", sizes: "A4, A3", time: "4-6 days", price: 899, ratio: "4/5", img: U("photo-1513519245088-0e12902e5a38") },
  { id: 9, title: "Treasured Object on Canvas", offer: "canvas", medium: "Oil on canvas", sizes: "12x16, Custom", time: "10-14 days", price: 2499, ratio: "3/4", img: U("photo-1513364776144-60967b0f800f") },
];

// SAMPLE testimonials. Replace with real client reviews before publishing.
const TESTIMONIALS = [
  { name: "Ananya R.", city: "Bengaluru", text: "The pencil portrait looked so lifelike that my parents thought it was a photograph. The shading is beautiful.", tag: "Pencil Portrait" },
  { name: "Karthik S.", city: "Chennai", text: "I ordered a canvas painting for our anniversary. The colours were rich and it arrived perfectly packed.", tag: "Canvas Painting" },
  { name: "Priya M.", city: "Mumbai", text: "The wooden-stand calendar Polaroids made the best desk gift. Every month has a memory.", tag: "Calendar Polaroids" },
  { name: "Rohit V.", city: "Delhi NCR", text: "Work-in-progress photos kept me updated, and the colour pencil realism was spot on.", tag: "Colour Pencil" },
];

const FILTERS = [["all", "All"], ["canvas", "Canvas Paintings"], ["pencil", "Pencil Sketching"], ["color", "Color Pencil Realism"], ["pastel", "Oil Pastels"], ["polaroid", "Polaroid Gifts"]];
const catOf = (a) => (a.offer === "calendar" ? "polaroid" : a.offer);
/* ===================================== */

const C = { paper: "#FAF7F2", card: "#F2ECE1", ink: "#1E1C1A", accent: "#B85D3B", line: "#E2DACD", soft: "#6B645B" };
const serif = { fontFamily: "'Cormorant Garamond', Georgia, serif" };
const hand = { fontFamily: "'Caveat', cursive" };
const grain = { backgroundColor: C.paper, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E\")" };
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function Img({ src, alt, className = "", style }) {
  const [bad, setBad] = useState(false);
  if (bad || !src)
    return <div className={"flex items-center justify-center text-center p-4 " + className} style={{ ...style, background: `linear-gradient(135deg, ${C.card}, ${C.line})`, color: C.soft, ...hand, fontSize: 22 }}>{alt}</div>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={"object-cover " + className} style={style} />;
}

const Btn = ({ children, onClick, ghost, className = "" }) => (
  <button onClick={onClick} className={"inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5 " + className}
    style={ghost ? { border: `1.5px solid ${C.ink}`, color: C.ink } : { background: C.accent, color: "#fff" }}>{children}</button>
);

const Heading = ({ eyebrow, children }) => (
  <div className="mb-10">
    <div style={{ ...hand, color: C.accent, fontSize: 26 }}>{eyebrow}</div>
    <h2 style={{ ...serif, color: C.ink }} className="text-4xl md:text-5xl font-semibold leading-tight">{children}</h2>
  </div>
);

export default function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);
  const [sent, setSent] = useState(false);
  const [drag, setDrag] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [err, setErr] = useState("");
  const [f, setF] = useState({ name: "", phone: "", city: "", type: "", size: "", date: "", notes: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const shown = ARTWORKS.filter((a) => filter === "all" || catOf(a) === filter);
  const nav = [["work", "Gallery"], ["mediums", "Mediums"], ["gifts", "Polaroid Gifts"], ["order", "How to Order"], ["about", "About"]];
  const typeName = (k) => OFFERINGS.find((o) => o.key === k)?.name || "";

  const takeFile = (file) => { if (file && file.type.startsWith("image/")) setPhoto({ url: URL.createObjectURL(file), name: file.name }); };
  const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const waMsg = `Hi Mercy, I'd like to order custom art.${f.type ? " Interested in: " + typeName(f.type) + "." : ""}${f.size ? " Size: " + f.size + "." : ""}${f.name ? " - " + f.name : ""}`;

  const submit = () => {
    if (!f.name.trim() || !f.phone.trim() || !f.type) return setErr("Please add your name, WhatsApp number and what you'd like made.");
    setErr(""); setSent(true);
  };
  const request = (a) => { setF({ ...f, type: a.offer }); setOpen(null); setTimeout(() => go("inquiry"), 50); };

  const field = "w-full rounded-xl px-4 py-3 text-sm outline-none";
  const fs = { background: "#fff", border: `1px solid ${C.line}`, color: C.ink };

  return (
    <div style={{ ...grain, color: C.ink, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }} className="min-h-screen">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Caveat:wght@500;700&display=swap');html{scroll-behavior:smooth}`}</style>

      {/* Announcement + navbar */}
      <div className="text-center text-xs md:text-sm py-2 px-3" style={{ background: C.ink, color: "#F2ECE1" }}>
        100% Hand-Drawn Artwork • Safe Pan-India Delivery • Custom Slots Open
      </div>
      <header className="sticky top-0 z-40 backdrop-blur-md" style={{ background: "rgba(250,247,242,.82)", borderBottom: `1px solid ${C.line}` }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <button onClick={() => go("top")} style={{ ...serif, fontSize: 28 }} className="font-bold">Mercy's Artistry</button>
          <nav className="hidden lg:flex gap-7 text-sm font-medium">
            {nav.map(([id, l]) => <button key={id} onClick={() => go(id)} className="hover:opacity-60">{l}</button>)}
          </nav>
          <div className="flex items-center gap-3">
            <Btn onClick={() => go("inquiry")} className="hidden sm:inline-flex">Order Custom Art</Btn>
            <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setMenu(!menu)}>{menu ? <X size={24} /> : <Menu size={24} />}</button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden px-5 pb-5 flex flex-col gap-1" style={{ borderTop: `1px solid ${C.line}` }}>
            {nav.map(([id, l]) => <button key={id} onClick={() => { setMenu(false); go(id); }} className="text-left py-3 font-medium" style={{ borderBottom: `1px solid ${C.line}` }}>{l}</button>)}
            <Btn onClick={() => { setMenu(false); go("inquiry"); }} className="mt-3">Order Custom Art</Btn>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="max-w-6xl mx-auto px-5 pt-14 pb-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div style={{ ...hand, color: C.accent, fontSize: 28 }}>100% Hand-Drawn</div>
          <h1 style={serif} className="text-5xl md:text-7xl font-semibold leading-[1.02] mt-1">Hand-Drawn Stories, Crafted Stroke by Stroke</h1>
          <p className="mt-6 text-lg max-w-lg" style={{ color: C.soft }}>
            Customized canvas paintings, realistic pencil and colour pencil portraits, oil pastel art and personalised Polaroid keepsakes, delivered across India.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Btn onClick={() => go("inquiry")}>Commission a Drawing <ArrowRight size={16} /></Btn>
            <Btn ghost onClick={() => go("work")}>Explore Gallery</Btn>
          </div>
        </div>
        <div className="relative h-[420px] md:h-[500px]">
          <div className="absolute left-0 top-6 w-48 md:w-60 p-2 shadow-xl -rotate-6" style={{ background: "#fff" }}>
            <Img src={ARTWORKS[1].img} alt="Framed pencil portrait" className="w-full h-56 md:h-72" />
          </div>
          <div className="absolute right-0 top-0 w-44 md:w-56 p-2 shadow-xl rotate-3" style={{ background: "#fff" }}>
            <Img src={ARTWORKS[0].img} alt="Canvas painting" className="w-full h-44 md:h-60" />
          </div>
          <div className="absolute right-6 bottom-0 w-52 md:w-64 p-2 pb-8 shadow-xl rotate-2" style={{ background: "#fff" }}>
            <Img src={ARTWORKS[6].img} alt="Wooden-stand calendar" className="w-full h-36 md:h-44" />
          </div>
          <span className="absolute left-2 bottom-10 px-4 py-1 rounded-full -rotate-3 shadow" style={{ ...hand, fontSize: 24, background: C.accent, color: "#fff" }}>Handcrafted by Mercy</span>
          <span className="absolute right-2 top-[46%] px-4 py-1 rounded-full rotate-3 shadow" style={{ ...hand, fontSize: 22, background: C.card, border: `1px solid ${C.line}` }}>Ships Pan-India</span>
        </div>
      </section>

      {/* Gallery */}
      <section id="work" className="py-20" style={{ background: C.card }}>
        <div className="max-w-6xl mx-auto px-5">
          <Heading eyebrow="Portfolio">The Gallery</Heading>
          <div className="flex flex-wrap gap-2 mb-8">
            {FILTERS.map(([k, l]) => (
              <button key={k} onClick={() => setFilter(k)} className="px-4 py-2 rounded-full text-sm font-medium transition"
                style={filter === k ? { background: C.ink, color: "#fff" } : { border: `1px solid ${C.ink}` }}>{l}</button>
            ))}
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            {shown.map((a) => (
              <button key={a.id} onClick={() => setOpen(a)} className="group relative block w-full mb-5 overflow-hidden rounded-xl text-left break-inside-avoid" style={{ border: `1px solid ${C.line}`, background: "#fff" }}>
                <div className="overflow-hidden"><Img src={a.img} alt={a.title} className="w-full transition duration-500 group-hover:scale-105" style={{ aspectRatio: a.ratio }} /></div>
                <div className="p-4">
                  <div style={serif} className="text-xl font-semibold">{a.title}</div>
                  <div className="text-xs mt-1" style={{ color: C.soft }}>{typeName(a.offer)} • from {inr(a.price)}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bento */}
      <section id="mediums" className="max-w-6xl mx-auto px-5 py-20">
        <Heading eyebrow="What Mercy makes">Mediums &amp; Customized Gifts</Heading>
        <div className="grid lg:grid-cols-5 gap-5">
          {[["art", "Hand-Drawn & Painted Art", "lg:col-span-3"], ["gift", "Customized Polaroid Keepsakes", "lg:col-span-2"]].map(([p, title, span]) => (
            <div key={p} id={p === "gift" ? "gifts" : undefined} className={"rounded-3xl p-6 " + span} style={{ background: p === "gift" ? C.ink : C.card, color: p === "gift" ? "#F2ECE1" : C.ink, border: `1px solid ${C.line}` }}>
              <div style={{ ...serif, fontSize: 26 }} className="font-semibold mb-5">{title}</div>
              <div className={p === "art" ? "grid sm:grid-cols-2 gap-4" : "grid gap-4"}>
                {OFFERINGS.filter((o) => o.pillar === p).map((o) => { const I = o.icon; return (
                  <div key={o.key} className="rounded-2xl p-5 flex flex-col" style={{ background: p === "gift" ? "rgba(255,255,255,.08)" : "#fff", border: p === "gift" ? "1px solid rgba(255,255,255,.15)" : `1px solid ${C.line}` }}>
                    <I size={22} style={{ color: p === "gift" ? "#E7A98F" : C.accent }} />
                    <div className="font-semibold mt-3">{o.name}</div>
                    <p className="text-sm mt-1 flex-1" style={{ opacity: .75 }}>{o.desc}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">{o.tags.map((t) => <span key={t} className="text-[11px] px-2 py-0.5 rounded-full" style={{ border: "1px solid currentColor", opacity: .7 }}>{t}</span>)}</div>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-sm font-semibold">From {inr(o.from)}</span>
                      <button onClick={() => { setF({ ...f, type: o.key }); go("inquiry"); }} className="text-sm font-semibold flex items-center gap-1" style={{ color: p === "gift" ? "#E7A98F" : C.accent }}>Order <ArrowRight size={14} /></button>
                    </div>
                  </div>); })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="order" className="py-20" style={{ background: C.card }}>
        <div className="max-w-6xl mx-auto px-5">
          <Heading eyebrow="Order from anywhere in India">From Photo to Hand-Drawn Art</Heading>
          <div className="grid md:grid-cols-4 gap-6">
            {[[Upload, "Share Your Photo", "Upload via the form or WhatsApp and pick your drawing medium."], [Ruler, "Size & INR Quote", "Choose A4, A3 or custom canvas sizes with clear pricing."], [Camera, "Sketch Progress Updates", "Review work-in-progress photos before the final sealing."], [Truck, "Safe Pan-India Delivery", "Damage-proof packaging with tracking to any Indian pincode."]].map(([I, t, d], i) => (
              <div key={t} className="relative rounded-2xl p-6" style={{ background: C.paper, border: `1px solid ${C.line}` }}>
                <div className="flex items-center justify-between"><I size={26} style={{ color: C.accent }} /><span style={{ ...hand, fontSize: 34, color: C.line }}>0{i + 1}</span></div>
                <div style={serif} className="text-xl font-semibold mt-4">{t}</div>
                <p className="text-sm mt-2" style={{ color: C.soft }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <Img src={ARTWORKS[2].img} alt="Mercy at work (add her photo)" className="w-full h-[420px] rounded-3xl" />
          <span className="absolute -bottom-4 right-4 px-4 py-1 rounded-full rotate-2 shadow" style={{ ...hand, fontSize: 24, background: C.accent, color: "#fff" }}>Every line by hand</span>
        </div>
        <div>
          <Heading eyebrow="Meet the artist">Hi, I'm Mercy</Heading>
          <p style={{ color: C.soft }} className="text-lg">I draw because a good portrait can hold a feeling. My work is about realistic faces and expressions, patient pencil shading, and the texture of real paper and canvas.</p>
          <p style={{ color: C.soft }} className="text-lg mt-4">Each commission and each gift is made by hand, with care, so it feels personal when it reaches you.</p>
          <div className="grid grid-cols-2 gap-3 mt-6 text-sm font-medium">
            {["Realistic expressions", "Fine pencil shading", "Traditional paper and canvas", "Thoughtful handmade gifts"].map((t) => <div key={t} className="flex items-center gap-2"><Check size={16} style={{ color: C.accent }} />{t}</div>)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" style={{ background: C.card }}>
        <div className="max-w-6xl mx-auto px-5">
          <Heading eyebrow="Kind words">Client Love Across India</Heading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="rounded-2xl p-6" style={{ background: C.paper, border: `1px solid ${C.line}` }}>
                <div className="flex gap-0.5 mb-3">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={15} fill={C.accent} style={{ color: C.accent }} />)}</div>
                <p className="text-sm">{t.text}</p>
                <div className="mt-4 text-sm font-semibold">{t.name}</div>
                <div className="text-xs" style={{ color: C.soft }}>{t.city} • {t.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry */}
      <section id="inquiry" className="max-w-3xl mx-auto px-5 py-20">
        <Heading eyebrow="Start here">Commission &amp; Gift Inquiry</Heading>
        {sent ? (
          <div className="rounded-3xl p-10 text-center" style={{ background: C.card, border: `1px solid ${C.line}` }}>
            <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center" style={{ background: C.accent, color: "#fff" }}><Check size={28} /></div>
            <div style={serif} className="text-3xl font-semibold mt-5">Thank you, {f.name.split(" ")[0]}!</div>
            <p className="mt-2" style={{ color: C.soft }}>Mercy has your details and will reply on WhatsApp within 24 hours with a quote.</p>
            <div className="flex flex-wrap gap-3 justify-center mt-6">
              <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer"><Btn><MessageCircle size={16} /> Continue on WhatsApp</Btn></a>
              <Btn ghost onClick={() => { setSent(false); setPhoto(null); setF({ name: "", phone: "", city: "", type: "", size: "", date: "", notes: "" }); }}>Send another</Btn>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl p-6 md:p-8 grid gap-4" style={{ background: C.card, border: `1px solid ${C.line}` }}>
            <div className="grid sm:grid-cols-2 gap-4">
              <input className={field} style={fs} placeholder="Full name *" value={f.name} onChange={set("name")} />
              <input className={field} style={fs} placeholder="WhatsApp / phone *" value={f.phone} onChange={set("phone")} />
            </div>
            <input className={field} style={fs} placeholder="City & pincode" value={f.city} onChange={set("city")} />
            <select className={field} style={fs} value={f.type} onChange={set("type")}>
              <option value="">Medium / gift type *</option>
              {OFFERINGS.map((o) => <option key={o.key} value={o.key}>{o.name}</option>)}
            </select>
            <div className="grid sm:grid-cols-2 gap-4">
              <input className={field} style={fs} placeholder="Size / quantity (A4, A3, 12x16, set of 12)" value={f.size} onChange={set("size")} />
              <input className={field} style={fs} placeholder="Occasion / needed-by date (optional)" value={f.date} onChange={set("date")} />
            </div>
            <label onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); takeFile(e.dataTransfer.files[0]); }}
              className="rounded-2xl p-6 text-center cursor-pointer block" style={{ border: `2px dashed ${drag ? C.accent : C.line}`, background: drag ? "#fff" : C.paper }}>
              <input type="file" accept="image/*" className="hidden" onChange={(e) => takeFile(e.target.files[0])} />
              {photo ? (
                <div className="flex items-center gap-4 justify-center"><img src={photo.url} alt="Reference" className="w-20 h-20 rounded-lg object-cover" /><span className="text-sm">{photo.name}<br /><span style={{ color: C.accent }}>Click to change</span></span></div>
              ) : (
                <div><Upload className="mx-auto" style={{ color: C.accent }} /><div className="text-sm font-medium mt-2">Drag and drop a reference photo, or click to upload</div></div>
              )}
            </label>
            <textarea rows={3} className={field} style={fs} placeholder="Custom notes / framing preferences" value={f.notes} onChange={set("notes")} />
            {err && <div className="text-sm" style={{ color: C.accent }}>{err}</div>}
            <div className="flex flex-wrap gap-3">
              <Btn onClick={submit}>Send Inquiry</Btn>
              <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer"><Btn ghost><MessageCircle size={16} /> Or Chat Directly on WhatsApp</Btn></a>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer style={{ background: C.ink, color: "#D8D0C2" }}>
        <div className="max-w-6xl mx-auto px-5 py-14 grid md:grid-cols-3 gap-10">
          <div>
            <div style={{ ...serif, fontSize: 28, color: "#fff" }} className="font-bold">Mercy's Artistry</div>
            <p className="text-sm mt-3 max-w-xs">Hand-drawn portraits, canvas paintings and Polaroid keepsakes, made with care and delivered across India.</p>
          </div>
          <div className="text-sm grid gap-2 content-start">
            {nav.map(([id, l]) => <button key={id} onClick={() => go(id)} className="text-left hover:text-white">{l}</button>)}
          </div>
          <div>
            <div className="flex gap-3">
              <a aria-label="Instagram" href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full" style={{ border: "1px solid #555" }}><Instagram size={18} /></a>
              <a aria-label="WhatsApp" href={waLink("Hi Mercy!")} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full" style={{ border: "1px solid #555" }}><MessageCircle size={18} /></a>
              <a aria-label="Email" href={`mailto:${EMAIL}`} className="p-2.5 rounded-full" style={{ border: "1px solid #555" }}><Mail size={18} /></a>
            </div>
            <div className="inline-flex items-center gap-2 text-xs mt-5 px-3 py-1.5 rounded-full" style={{ border: "1px solid #555" }}><ShieldCheck size={14} /> Pan-India Insured Shipping</div>
          </div>
        </div>
        <div className="text-center text-xs py-5" style={{ borderTop: "1px solid #3a3733" }}>© 2026 Mercy's Artistry. All artwork is hand-drawn by Mercy.</div>
      </footer>

      {/* Lightbox */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(30,28,26,.85)" }} onClick={() => setOpen(null)}>
          <div className="relative w-full max-w-4xl max-h-[92vh] overflow-auto rounded-3xl grid md:grid-cols-2" style={{ background: C.paper }} onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close" onClick={() => setOpen(null)} className="absolute top-3 right-3 z-10 p-2 rounded-full" style={{ background: "#fff" }}><X size={18} /></button>
            <Img src={open.img} alt={open.title} className="w-full h-72 md:h-full min-h-[320px]" />
            <div className="p-7 flex flex-col">
              <div style={{ ...hand, color: C.accent, fontSize: 24 }}>{typeName(open.offer)}</div>
              <h3 style={serif} className="text-3xl font-semibold">{open.title}</h3>
              <dl className="mt-5 grid gap-3 text-sm">
                <div><dt style={{ color: C.soft }}>Medium</dt><dd className="font-medium">{open.medium}</dd></div>
                <div><dt style={{ color: C.soft }}>Available sizes</dt><dd className="font-medium">{open.sizes}</dd></div>
                <div className="flex items-center gap-2"><Clock size={15} style={{ color: C.accent }} /><span className="font-medium">Ready in about {open.time}</span></div>
              </dl>
              <div style={serif} className="text-3xl font-semibold mt-5">From {inr(open.price)}</div>
              <Btn onClick={() => request(open)} className="mt-6"><Gift size={16} /> Request Similar Artwork</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
