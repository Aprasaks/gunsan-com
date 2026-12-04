import { kindLabel, type Place, type PlaceKind } from "@/lib/data";

export default function PlaceList({ items, kinds, empty }: { items: Place[]; kinds: PlaceKind[]; empty: string }) {
  return (
    <>
      {kinds.map(kind => {
        const list = items.filter(p => p.kind === kind);
        return (
          <section key={kind} className="block">
            <h2>{kindLabel[kind]}</h2>
            {list.length === 0 ? <p className="empty">{empty}</p> : (
              <ul className="place-list">
                {list.map(p => (
                  <li key={p.slug}><a href={`/places/${p.slug}`}><strong>{p.name}</strong>{p.intro && <span>{p.intro}</span>}</a></li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </>
  );
}
