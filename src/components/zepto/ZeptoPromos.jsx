export default function ZeptoPromos() {
  return (
    <div className="z-promos">
      <div className="z-promo z-promo--red">
        <div className="z-promo__kicker">Limited time</div>
        <div className="z-promo__title">Zero convenience fee</div>
        <div className="z-promo__sub">On select categories • Fast delivery</div>
        <button className="z-promo__cta">Order now</button>
      </div>

      <div className="z-promo z-promo--lav">
        <div className="z-promo__kicker">All new experience</div>
        <div className="z-promo__suspense">Surprise!</div>
        <div className="z-promo__title">₹0 fees</div>
        <div className="z-promo__sub">Handling • Delivery • Surge</div>
        <div className="z-promo__chips">
          <span className="z-chip">₹0 Handling</span>
          <span className="z-chip">₹0 Delivery</span>
          <span className="z-chip">₹0 Surge</span>
        </div>
      </div>
    </div>
  )
}
