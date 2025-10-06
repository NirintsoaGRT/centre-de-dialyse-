import { Clock, MapPin, User } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../ui/card"

const todaySchedule = [
  {
    id: '1',
    time: '08:00',
    patient: 'Jean Dupont',
    box: 'Box 1',
    status: 'en_cours',
    duration: '4h'
  },
  {
    id: '2',
    time: '10:00',
    patient: 'Marie Martin',
    box: 'Box 2',
    status: 'programmee',
    duration: '4h'
  },
  {
    id: '3',
    time: '14:00',
    patient: 'Pierre Durand',
    box: 'Box 1',
    status: 'terminee',
    duration: '4h'
  }
];


export const CardList = () =>{
const getStatusColor = (status: string) => {
    switch (status) {
      case 'en_cours': return 'bg-green-100 text-green-800 border-green-200';
      case 'programmee': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'terminee': return 'bg-rose-100 text-rose-800 border-rose-600';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'en_cours': return 'En cours';
      case 'programmee': return 'Programmée';
      case 'terminee': return 'Terminée';
      default: return 'Inconnue';
    }
  };


    return(
        <Card className="w-3xl ">
            <CardHeader className="flex items-center gap-2">
                 <Clock className="h-5 w-5" />
                <CardTitle>Planning d'aujourd'hui</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
        {todaySchedule.map((session) => (
          <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">{session.time}</div>
                <div className="text-sm text-gray-500">{session.duration}</div>
              </div>
              
              <div className="flex items-center gap-2 text-gray-700">
                <User className="h-4 w-4" />
                <span className="font-medium">{session.patient}</span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-4 w-4" />
                <span>{session.box}</span>
              </div>
            </div>
            
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(session.status)}`}>
              {getStatusText(session.status)}
            </span>
          </div>
        ))}
      </div>
            </CardContent>
            <CardFooter>
           
                    <button className="mt-4 w-full py-2 text-blue-600 hover:text-blue-700 font-medium text-sm">
                       
                        Voir tout le planning
                    </button>
             
            </CardFooter>
        </Card>
    )
}