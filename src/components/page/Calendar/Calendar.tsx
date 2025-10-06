import { Calendar1, List } from "lucide-react";
import { useState } from "react";
import { DialysisCalendar } from "./DialysisCalendar";


export default function Calendar(){
 
  
    
         const [view, setView] = useState<'calendar' | 'list'>('calendar');

  return (
    <div className="space-y-6">
      {/* En-tête avec toggle de vue */}
      <div className="flex items-center justify-between p-6">
        <h1 className="text-xl font-bold">Gestion des Séances</h1>
        
        <div className="flex space-x-5">
          <button
            onClick={() => setView('calendar')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              view === 'calendar' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            <Calendar1 className="h-4 w-4"/>
            <span>Calendrier</span>
          </button>
          
          <button
            onClick={() => setView('list')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
              view === 'list' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            <List className="h-4 w-4" />
            <span>Liste</span>
          </button>
        </div>
      </div>

      {/* Contenu selon la vue */}
      {view === 'calendar' ? (
        <DialysisCalendar />
      ) : (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Vue Liste (à implémenter)</h2>
          <p>Ici vous pourriez afficher une liste des séances.</p>
        </div>
      )}
    </div>
  );

    
}