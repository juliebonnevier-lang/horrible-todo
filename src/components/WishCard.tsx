import type { Wish } from "../types";

interface Props {
  wish: Wish;
  onDelete?: () => void;
}

export function WishCard({ wish, onDelete }: Props) {
  return (
    <li className="card">
      <a className="card__link" href={wish.url} target="_blank" rel="noopener noreferrer">
        <div className="card__image">
          {wish.image_url ? (
            <img src={wish.image_url} alt="" loading="lazy" referrerPolicy="no-referrer" />
          ) : (
            <span aria-hidden>🎁</span>
          )}
        </div>
        <div className="card__body">
          <h2 className="card__title">{wish.title}</h2>
          <p className="card__meta">
            {[wish.price, wish.store].filter(Boolean).join(" · ")}
          </p>
          {wish.note && <p className="card__note">{wish.note}</p>}
        </div>
      </a>
      {onDelete && (
        <button className="card__delete" onClick={onDelete} aria-label={`Fjern ${wish.title}`}>
          ✕
        </button>
      )}
    </li>
  );
}
