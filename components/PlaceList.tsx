import { kindLabel, type Place, type PlaceKind } from "@/lib/data";

// 장소가 있는 종류만 보여 줍니다. 하나도 없으면 한 줄만.
export default function PlaceList({ items, kinds }: { items: Place[]; kinds: PlaceKind[] }) {
  const groups = kinds.map(kind => [kind, items.filter(p => p.kind === kind)] as const).filter(([, list]) => list.length > 0);
  if (groups.length === 0) return <p className="empty">아직 올라온 곳이 없습니다.</p>;
  return (
    <>
      {groups.map(([kind, list]) => (
        <section key={kind} className="block">
          <h2>{kindLabel[kind]}</h2>
          <ul className="place-list">
            {list.map(p => (
              <li key={p.slug}><a href={`/places/${p.slug}`}><strong>{p.name}</strong>{p.intro && <span>{p.intro}</span>}</a></li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
