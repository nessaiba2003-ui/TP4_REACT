import { useState } from 'react';

function TodoItem({ tache, changerEtat, supprimerTache, modifierTache }) {
  const [estEnEdition, setEstEnEdition] = useState(false);
  const [texteEdite, setTexteEdite] = useState(tache.texte);

  const handleSauvegarder = () => {
    if (texteEdite.trim() !== '') {
      modifierTache(tache.id, texteEdite);
      setEstEnEdition(false);
    }
  };

  const handleAnnuler = () => {
    setTexteEdite(tache.texte);
    setEstEnEdition(false);
  };

  return (
    <li className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 group">
      <input
        type="checkbox"
        checked={tache.terminee}
        onChange={() => changerEtat(tache.id)}
        className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 cursor-pointer"
      />

      {estEnEdition ? (
        <div className="flex-1 flex gap-2">
          <input
            type="text"
            value={texteEdite}
            onChange={(e) => setTexteEdite(e.target.value)}
            className="flex-1 px-2 py-1 border border-indigo-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
            autoFocus
          />
          <button
            onClick={handleSauvegarder}
            className="text-green-600 hover:text-green-700 font-medium text-sm px-2"
          >
            Sauver
          </button>
          <button
            onClick={handleAnnuler}
            className="text-gray-400 hover:text-gray-600 font-medium text-sm px-2"
          >
            Annuler
          </button>
        </div>
      ) : (
        <>
          <span
            className={`flex-1 text-gray-700 transition-all duration-300 ${
              tache.terminee ? 'line-through text-gray-400 italic' : ''
            }`}
          >
            {tache.texte}
          </span>
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={() => setEstEnEdition(true)}
              className="p-1 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
              title="Modifier"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
              </svg>
            </button>
            <button
              onClick={() => supprimerTache(tache.id)}
              className="p-1 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Supprimer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;
