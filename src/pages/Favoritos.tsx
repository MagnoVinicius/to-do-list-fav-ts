import { useFavorites } from "../context/FavoritesContext";
import Card from "../components/Card";

export default function Favoritos() {
  const { tarefas, toggleFavorite, toggleDone } = useFavorites();
  const favoritos = tarefas.filter((t) => t.isFavorite);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
      {favoritos.length > 0 ? (
        favoritos.map((t) => (
          <Card key={t.id} item={t} onToggleFavorite={toggleFavorite} onToggleDone={toggleDone} />
        ))
      ) : (
        <p>Nenhum favorito ainda.</p>
      )}
    </div>
  );
}
