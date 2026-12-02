import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const assets = {
  paper: `${assetPathPrefix}/c5980.png`,
  vellum: `${assetPathPrefix}/6be6f.png`,
  clover: `${assetPathPrefix}/cbe08.svg`,
  whiteClover: `${assetPathPrefix}/533d2.svg`,
  frame: `${assetPathPrefix}/ad652.svg`,
  wordmark: `${assetPathPrefix}/4138d.svg`,
  rightFold: `${assetPathPrefix}/7f091.svg`,
  leftFold: `${assetPathPrefix}/4df08.svg`,
  front: `${assetPathPrefix}/c3d86.svg`,
  openBorder: `${assetPathPrefix}/b1ab7.svg`,
  buttonBorder: `${assetPathPrefix}/6d8c9.svg`,
  down: `${assetPathPrefix}/84ecc.svg`,
  triangle: `${assetPathPrefix}/38f28.svg`,
  confirmDecoration: `${assetPathPrefix}/a0a67.svg`,
  messageDecoration: `${assetPathPrefix}/dfdc5.svg`,
};

const EVENT_TIMESTAMP = new Date("2026-12-12T18:30:00+07:00").getTime();
const STICKY_CLOVER_TOP = 48; // jarak clover sticky dari tepi atas (px)

function getCountdown() {
  const diff = Math.max(0, EVENT_TIMESTAMP - Date.now());
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return [
    { label: "Hari", value: String(days).padStart(2, "0") },
    { label: "Jam", value: String(hours).padStart(2, "0") },
    { label: "Menit", value: String(minutes).padStart(2, "0") },
  ];
}

function PaperDecorations() {
  const cornersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const updateRotation = () => {
      rafId = 0;
      const container = cornersRef.current;
      if (!container) return;
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      const angle = scrollY * 0.25;
      const clovers =
        container.querySelectorAll<HTMLImageElement>(".corner-clover");
      clovers.forEach((el) => {
        el.style.transform = `rotate(${angle}deg)`;
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateRotation);
      }
    };

    updateRotation();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div className="paper-texture-layer" aria-hidden="true">
        <div
          className="paper-texture"
          style={{ backgroundImage: `url(${assets.paper})` }}
        />
      </div>
      <div
        className="paper-frame"
        aria-hidden="true"
        style={{ backgroundImage: `url(${assets.frame})` }}
      />
      <div className="paper-corners" ref={cornersRef} aria-hidden="true">
        <img className="corner-clover corner-tl" src={assets.clover} alt="" />
        <img className="corner-clover corner-tr" src={assets.clover} alt="" />
        <img className="corner-clover corner-bl" src={assets.clover} alt="" />
        <img className="corner-clover corner-br" src={assets.clover} alt="" />
      </div>
    </>
  );
}

function OrnateButton({
  children,
  href,
  onClick,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <img src={assets.buttonBorder} alt="" />
      <span>{children}</span>
    </>
  );
  return href ? (
    <a className="ornate-button" href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  ) : (
    <button className="ornate-button" type="button" onClick={onClick}>
      {content}
    </button>
  );
}

// The invitation is a frontend prototype: submissions live only in this tab.
export default function App() {
  const [opened, setOpened] = useState(false);
  const [coverHidden, setCoverHidden] = useState(false);
  const [countdown, setCountdown] = useState(getCountdown);
  const firstHeading = useRef<HTMLHeadingElement>(null);
  const coupleCloverRef = useRef<HTMLImageElement>(null);
  const stickyCloverRef = useRef<HTMLImageElement>(null);
  const [attendance, setAttendance] = useState("Hadir");
  const [guests, setGuests] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [name, setName] = useState("Name1 & Name2");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [messages, setMessages] = useState([
    {
      name: "Name21",
      text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec.",
    },
    {
      name: "Name58",
      text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec qu",
    },
    {
      name: "Name54 & Name91",
      text: "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis p",
    },
  ]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!opened) return;
    const timer = window.setTimeout(() => {
      setCoverHidden(true);
      firstHeading.current?.focus({ preventScroll: true });
    }, 950);
    return () => window.clearTimeout(timer);
  }, [opened]);

  useEffect(() => {
    let rafId = 0;
    const syncStickyClover = () => {
      rafId = 0;
      const inlineEl = coupleCloverRef.current;
      const stickyEl = stickyCloverRef.current;
      if (!inlineEl || !stickyEl) return;

      const isStuck = inlineEl.getBoundingClientRect().top <= STICKY_CLOVER_TOP;
      inlineEl.style.opacity = isStuck ? "0" : "1";
      stickyEl.style.opacity = isStuck ? "1" : "0";
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncStickyClover);
      }
    };

    syncStickyClover();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  function submitMessage(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setMessages((previous) => [
      { name: name.trim(), text: message.trim() },
      ...previous,
    ]);
    setMessage("");
    setSent(true);
  }

  function addCalendar() {
    const calendar = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//The Final Knot//Invitation//ID",
      "BEGIN:VEVENT",
      "UID:nabila-vilza-20261212@thefinalknot",
      "DTSTAMP:20260101T000000Z",
      "DTSTART:20261212T113000Z",
      "DTEND:20261212T143000Z",
      "SUMMARY:Pernikahan Nabila & Vilza",
      "LOCATION:The Ballroom\\, Hotel Aryaduta\\, Jalan Sumatera 51\\, Bandung",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const url = URL.createObjectURL(
      new Blob([calendar], { type: "text/calendar;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "Nabila-Vilza.ics";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <main
      className={`invitation ${opened ? "is-open" : ""} ${coverHidden ? "is-unlocked" : ""}`}
    >
      <div className="invitation-content" inert={!opened}>
        <section className="introduction" aria-label="Undangan pernikahan">
          <div className="couple">
            <p className="eyebrow">PUTRI DARI</p>
            <p className="parents">S. B. Utomo &amp; R. I. Pratiwi</p>
            <h1 ref={firstHeading} tabIndex={-1}>
              Nabila N.
            </h1>
            <img
              ref={coupleCloverRef}
              className="couple-clover"
              src={assets.clover}
              alt=""
            />
            <h2>Vilza R. Pratama</h2>
            <p className="eyebrow groom-label">PUTRA DARI</p>
            <p className="parents">E. Sobari &amp; Poppy P.</p>
          </div>
          <div className="welcome">
            <p>Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
            <p>
              Dengan senyum bahagia di hati, izinkan kami mengundang kerabat dan
              sahabat sekalian untuk berbagi kebahagiaan dalam pernikahan
              putra-putri kami.
            </p>
            <p>
              Kehadiran, tawa, serta doa restu dari Bapak/Ibu sekalian akan
              membuat hari bahagia ini terasa semakin lengkap dan bermakna bagi
              kami.
            </p>
          </div>
          <button
            className="scroll-button"
            aria-label="Lihat detail acara"
            onClick={() =>
              document
                .getElementById("acara")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <img src={assets.down} alt="" />
          </button>
        </section>

        <div className="below-fold">
          <section
            className="event-section"
            id="acara"
            aria-label="Detail acara"
          >
            <p className="eyebrow reception-label">RESEPSI</p>
            <div className="countdown" aria-label="Hitung mundur menuju acara">
              {countdown.map(({ label, value }) => (
                <div key={label}>
                  <p>{value}</p>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <h2>
              Sabtu, 12 Desember 2026
              <br />
              18.30 WIB
            </h2>
            <OrnateButton onClick={addCalendar}>
              TAMBAHKAN KE KALENDER
            </OrnateButton>
            <h2 className="venue-name">The Ballroom, Hotel Aryaduta</h2>
            <p className="address">Jalan Sumatera 51, Bandung</p>
            <OrnateButton href="https://www.google.com/maps/search/?api=1&query=Hotel+Aryaduta+Jalan+Sumatera+51+Bandung">
              BUKA DI GOOGLE MAPS
            </OrnateButton>
          </section>

          <div className="forms-grid">
            <form
              className="rsvp-form"
              onSubmit={(event) => {
                event.preventDefault();
                setConfirmed(true);
              }}
            >
              <label htmlFor="attendance">Konfirmasi Kehadiran</label>
              <div className="select-wrap">
                <select
                  id="attendance"
                  value={attendance}
                  onChange={(event) => {
                    setAttendance(event.target.value);
                    setConfirmed(false);
                  }}
                >
                  <option>Hadir</option>
                  <option>Tidak Hadir</option>
                </select>
                <img src={assets.triangle} alt="" />
              </div>
              <label htmlFor="guests">Jumlah Tamu Undangan</label>
              <div className="select-wrap">
                <select
                  id="guests"
                  value={guests}
                  required
                  onChange={(event) => {
                    setGuests(event.target.value);
                    setConfirmed(false);
                  }}
                >
                  <option value="" disabled>
                    # Orang Tamu
                  </option>
                  {[1, 2, 3, 4].map((count) => (
                    <option key={count} value={count}>
                      {count} Orang Tamu
                    </option>
                  ))}
                </select>
                <img src={assets.triangle} alt="" />
              </div>
              <div className="decorated-submit">
                <img src={assets.confirmDecoration} alt="" />
                <button type="submit">Kirim Konfirmasi</button>
              </div>
              <p className="form-status" role="status">
                {confirmed
                  ? "Terima kasih atas konfirmasi kehadiran Anda."
                  : ""}
              </p>
            </form>
            <p>
              Demi lingkungan, dengan berat hati kami tidak menerima karangan
              bunga.
            </p>
            <img src={assets.clover} alt="" width="12" height="12" />
            <form className="message-form" onSubmit={submitMessage}>
              <label htmlFor="guest-name">
                Kirim Pesan untuk Calon Mempelai
              </label>
              <input
                id="guest-name"
                aria-label="Nama"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
              <div className="message-field">
                <textarea
                  aria-label="Tulis Pesan"
                  placeholder="Tulis Pesan"
                  value={message}
                  maxLength={300}
                  required
                  onChange={(event) => {
                    setMessage(event.target.value);
                    setSent(false);
                  }}
                />
                <span>{message.length}/300</span>
              </div>
              <div className="decorated-submit">
                <img src={assets.messageDecoration} alt="" />
                <button type="submit">Kirim Pesan</button>
              </div>
              <p className="form-status" role="status">
                {sent ? "Terima kasih atas pesan Anda." : ""}
              </p>
            </form>
          </div>
          <section
            className="guest-messages"
            aria-label="Pesan untuk calon mempelai"
          >
            {messages.map((item, index) => (
              <article key={`${item.name}-${index}`}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </section>
          <footer>
            <p>
              Undangan ini dibuat dengan format digital untuk mengurangi sampah
              kertas dan jejak karbon.
            </p>
          </footer>
        </div>
      </div>

      <img
        ref={stickyCloverRef}
        className="couple-clover-sticky"
        src={assets.clover}
        alt=""
        aria-hidden="true"
        style={{ top: STICKY_CLOVER_TOP }}
      />

      <PaperDecorations />

      <div
        className={`cover ${opened ? "is-opening" : ""}`}
        aria-label="Sampul undangan"
        inert={opened}
        hidden={coverHidden}
      >
        <div className="cover-blur" />
        <div
          className="cover-fold cover-fold-right"
          style={{ backgroundImage: `url(${assets.rightFold})` }}
        />
        <div
          className="cover-fold cover-fold-left"
          style={{ backgroundImage: `url(${assets.leftFold})` }}
        />
        <div
          className="cover-front"
          style={{ backgroundImage: `url(${assets.front})` }}
        />
        <div className="cover-darken" />
        <img className="vellum" src={assets.vellum} alt="" />
        <div className="cover-ui">
          <img
            className="wordmark"
            src={assets.wordmark}
            alt="The Final Knot"
          />
          <img className="cover-clover" src={assets.whiteClover} alt="" />
          <div className="recipient">
            <p>Kepada</p>
            <h2>Name1 &amp; Name2</h2>
          </div>
          <button className="open-button" onClick={() => setOpened(true)}>
            <img src={assets.openBorder} alt="" />
            <span>BUKA UNDANGAN</span>
          </button>
          <div className="sender">
            <p>Dari</p>
            <h2>Nabila &amp; Vilza</h2>
          </div>
        </div>
      </div>
    </main>
  );
}
