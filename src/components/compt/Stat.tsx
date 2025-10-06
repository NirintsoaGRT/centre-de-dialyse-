

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";


interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  color: string;
  trend?: string;
}

export const Stat  : React.FC<StatsCardProps> = ({title,value ,icon:Icon ,color ,trend}) => {


  return (
    <Card className="w-[350px] h-40">
      <div className="flex flex-col gap-y-2">
      <CardHeader className="flex flex-row items-center justify-between  ">
        <CardTitle className="text-xl   text-gray-600 font-medium text-wrap">{title}</CardTitle>
        <div className={`p-2 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </CardHeader>
      <div className="pl-6">
            <Label className=" font-bold text-3xl ">{value}</Label>
      </div>
       

      </div>
      <CardContent className="">
        
        
            <Label className="text-xs ">{trend}</Label>
        
        
      </CardContent>
    </Card>
  );
}
