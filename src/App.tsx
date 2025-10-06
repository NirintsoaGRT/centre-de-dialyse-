import { useState } from 'react';
import Parametre from './components/page/Parametre/Parametre';
import Dashboard from './components/page/Dashboard/Dashboard';

import Patients from './components/page/Patients/Patients';
import Donations from './components/page/Donations/Donations';
import Materiels from './components/page/Materiels/Materiels';
import Personnel from './components/page/Personnel/Personnel';
import Rapports from './components/page/Rapports/Rapports';
import Medicaments from './components/page/Medicaments/Medicaments';
import { SideBar } from './components/Layout/SideBar';
import { Headers } from './components/Layout/Heards';
import Calendar from './components/page/Calendar/Calendar';
import { PatientProvider } from './components/Context/PatientContext';
import { EssentielProvider } from './components/Context/EssentielContext';

function App() {
const [currentSection, setCurrentSection] = useState('dashboard');
const getSectionTitle = (section:string) => {
  switch(section) {
     case 'dashboard': return 'Vue d\'ensemble';
      case 'patients': return 'Gestion des Patients';
      case 'calendar': return 'Planning des Séances';
      case 'donations': return 'Donations et Dons';
      case 'medicaments': return 'Stock Médicaments';
      case 'materiel': return 'Matériel Médical';
      case 'personnel': return 'Personnel Médical';
      case 'rapports': return 'Rapports et Exports';
      case 'settings': return 'Paramètres';
      default: return 'Centre de Dialyse';
  }
}
const renderContents = () => {
    switch (currentSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <Patients />;
      case 'calendar':
        return <Calendar />;
      case 'donations':
        return <Donations />;
      case 'medicaments':
        return <Medicaments />;
      case 'materiel':
        return <Materiels />;
      case 'personnel':
        return <Personnel />;
      case 'rapports':
        return <Rapports />;
      case 'settings':
        return<Parametre/>
      default:
        return <Dashboard />;
    }
  }

  



  return (
    <EssentielProvider>
    <PatientProvider>
    <div className='flex bg-gray-50 min-h-screen '>
      <SideBar
       currentSection={currentSection}
       onSectionChange={setCurrentSection}
      />
      <div className='flex flex-col flex-1'>
         <Headers title={getSectionTitle(currentSection)} />
         <main className="flex-1 overflow-y-auto">
          {renderContents()}
        </main>

      </div>
    </div>
    </PatientProvider>
    </EssentielProvider>
  )

}

export default App
