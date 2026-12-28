"use client";

export default function ScrollTop() {
  return (
    <a
      href="#inicio"
      className="brand"
      aria-label="Francisco Ramos"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        history.replaceState(null, "", location.pathname);
      }}
    >
      <span className="badge" aria-hidden="true" />
      <span className="bn">Francisco Ramos</span>
    </a>
  );
}
