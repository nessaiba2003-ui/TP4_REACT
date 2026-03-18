import { useState } from 'react';

function TodoForm({ ajouterTache }) {
  const [texte, setTexte] = useState('');
  const [erreur, setErreur] = useState('');

  const soumettreFormulaire = (e) => {
    e.preventDefault();
    if (texte.trim() === '') {
      setErreur('Le champ ne peut pas être vide');
      return;
    }
    ajouterTache(texte);
    setTexte('');
    setErreur('');
  };

  return (
    <form onSubmit={soumettreFormulaire} className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={texte}
          onChange={(e) => {
            setTexte(e.target.value);
            if (erreur) setErreur('');
          }}
          placeholder="Ajouter une tâche..."
          className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
            erreur ? 'border-red-500 bg-red-50' : 'border-gray-300'
          }`}
        />
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 shadow-md"
        >
          Ajouter
        </button>
      </div>
      {erreur && (
        <p className="text-red-500 text-sm font-medium animate-pulse ml-1">
          {erreur}
        </p>
      )}
    </form>
  );
}

export default TodoForm;
