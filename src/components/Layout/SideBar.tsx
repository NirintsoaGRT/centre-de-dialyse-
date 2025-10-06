import { Calendar, FileText, Heart, Home, Monitor, Pill, Settings, UserCheck, Users } from "lucide-react";
import type React from "react"

interface SideProps {
    currentSection : string,
    onSectionChange : (section :string)=>void
}
export const SideBar : React.FC<SideProps> =({currentSection,onSectionChange}) => {
    const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'calendar', label: 'Calendrier', icon: Calendar },
  { id: 'donations', label: 'Donations', icon: Heart },
  { id: 'medicaments', label: 'Médicaments', icon: Pill },
  { id: 'materiel', label: 'Matériel', icon: Monitor },
  { id: 'personnel', label: 'Personnel', icon: UserCheck },
  { id: 'rapports', label: 'Rapports', icon: FileText },
  { id: 'settings', label: 'Paramètres', icon: Settings },
];
    return(
 <div className="w-60 bg-white shadow-sm pt-2">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-lg font-bold text-green-500 flex items-center gap-2">
          <Heart className="h-6 w-6" />
          Dialyse-Center 
        </h1>
      </div>
      
      <nav className="p-2 pt-6">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
                    isActive 
                      ? 'bg-blue-100 text-green-400 border border-green-200' 
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
    )
}