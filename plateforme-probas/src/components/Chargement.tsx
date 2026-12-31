export default function Chargement({ texte = 'Chargement…' }: { texte?: string }) {
  return (
    <div className="py-16 text-center font-bold text-indigo-700" role="status">
      {texte}
    </div>
  );
}
