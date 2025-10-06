
import { CardList } from '@/components/compt/CardList';
import { Shema } from '@/components/compt/Shema';
import { Stat } from '@/components/compt/Stat';
import { Users, Calendar, Activity} from 'lucide-react';

export default function Dashboard (){
    return(
        <>
        <div className="flex p-6 flex-col gap-y-3">
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    <Stat 
                        title ="Patien actif"
                        value="45"
                        icon ={Users}
                        color="bg-blue-500"
                        trend="ces 3 dernier moi"
                    />
                    <Stat 
                        title ="Séances aujourd'hui"
                        value="18"
                        icon ={Calendar}
                        color="bg-orange-500"
                        trend="85% seance completer"
                    />
                    <Stat 
                        title ="Machines actif"
                        value="7/8"
                        icon ={Activity}
                        color="bg-purple-500"
                        trend=""
                    />

            </div>
            <div className='flex justify-between'>
                <CardList/>
                <div className='pl-10'>
                    <Shema/>
                </div>
                
            </div>
        </div>
        </>
    )
}