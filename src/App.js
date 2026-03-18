import { useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';

function App() {
  const [taches, setTaches] = useState([]);

  const ajouterTache = (texte) => {
    const nouvelleTache = {
      id: Date.now(),
      texte,
      terminee: false
    };
    setTaches([...taches, nouvelleTache]);
  };

  const changerEtat = (id) => {
    setTaches(
      taches.map((t) =>
        t.id === id ? { ...t, terminee: !t.terminee } : t
      )
    );
  };

  const supprimerTache = (id) => {
    setTaches(taches.filter((t) => t.id !== id));
  };

  const modifierTache = (id, nouveauTexte) => {
    setTaches(
      taches.map((t) =>
        t.id === id ? { ...t, texte: nouveauTexte } : t
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-8">Ma To-Do List</h1>
        <TodoForm ajouterTache={ajouterTache} />
        <div className="my-6 border-b border-gray-200"></div>
        <TodoList
          taches={taches}
          changerEtat={changerEtat}
          supprimerTache={supprimerTache}
          modifierTache={modifierTache}
        />
      </div>
    </div>
  );
}

export default App;
