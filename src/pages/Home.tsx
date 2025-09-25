import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Tarefas() {
  const { tarefas, toggleFavorite, toggleDone } = useFavorites();

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {tarefas.map((t) => (
        <Card key={t.id} item={t} onToggleFavorite={toggleFavorite} onToggleDone={toggleDone} />
      ))}
    </div>
    
  );
}
