'use client';

function openForPointer(event) {
  if (event.pointerType !== 'touch') event.currentTarget.open = true;
}

function closeForPointer(event) {
  if (event.pointerType !== 'touch' && !event.currentTarget.contains(document.activeElement)) {
    event.currentTarget.open = false;
  }
}

export default function ProductMenu({ items }) {
  return <details className="product-menu" onPointerEnter={openForPointer} onPointerLeave={closeForPointer}>
    <summary>Our Tea <span className="chevron" aria-hidden="true" /></summary>
    <div className="product-dropdown">
      {items.map((item) => <a key={item.id} href={item.href}>{item.name}</a>)}
    </div>
  </details>;
}
