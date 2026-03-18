import TodoItem from './TodoItem.jsx';

function TodoList({ taches, changerEtat, supprimerTache, modifierTache }) {
  if (taches.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-400 italic">Aucune tâche pour le moment.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {taches.map((tache) => (
        <TodoItem
          key={tache.id}
          tache={tache}
          changerEtat={changerEtat}
          supprimerTache={supprimerTache}
          modifierTache={modifierTache}
        />
      ))}
    </ul>
  );
}

export default TodoList;
