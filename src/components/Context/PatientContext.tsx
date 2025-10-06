import type { Patient } from "@/types";
import React, { createContext, useContext, useState, type ReactNode } from "react";

interface PatientProps {
    Patients :Patient[],
    handelAddPatien : (NewPatient :Patient) => void,
    handleDeletePatient :(id: string) => void
    handleUpdatePatient : (id :string ,updatedData: Partial<Patient>) =>void
}

export const PatContext = createContext<PatientProps | undefined>(undefined);

export const usePateint = () : PatientProps =>{
      const context = useContext(PatContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
interface PatientPropsProvidedr{
      children: ReactNode;
}
export const PatientProvider  : React.FC<PatientPropsProvidedr> = ({children}) =>{
  const [Patients, setPatients] = useState<Patient[]>([
 {
    id: '1',
    nom: 'Dupont',
    prenom: 'Jean',
    dateNaissance: new Date('1975-03-15'),
    telephone: '01 23 45 67 89',
    email: 'jean.dupont@email.com',
    adresse: '123 Rue de la Santé, 75000 Paris',
    numeroSecu: '1750315123456',
    groupeSanguin: 'A+',
    allergies: ['Pénicilline'],
    medicamentsCourants: ['Lisinopril', 'Furosémide'],
    historiqueSeances: [],
    prochainRendezVous: new Date('2025-01-15T08:00:00'),
    boxAssignee: 'box-1',
    etatActuel: 'stable'
  },
  {
    id: '2',
    nom: 'Martin',
    prenom: 'Marie',
    dateNaissance: new Date('1968-08-22'),
    telephone: '01 34 56 78 90',
    email: 'marie.martin@email.com',
    adresse: '456 Avenue des Fleurs, 75001 Paris',
    numeroSecu: '2680822234567',
    groupeSanguin: 'O-',
    allergies: [],
    medicamentsCourants: ['Enalapril', 'Calcium'],
    historiqueSeances: [],
    prochainRendezVous: new Date('2025-01-15T10:00:00'),
    boxAssignee: 'box-2',
    etatActuel: 'surveillance'
  }
    ]);

    const handelAddPatien = (NewPatient: Patient) => {
        const copyPatient = [...Patients];
        copyPatient.push(NewPatient);
        setPatients(copyPatient);
    };
    const handleDeletePatient = (id:string)=>{
        setPatients((prev) => prev.filter((patient) => patient.id !== id));

    }
const handleUpdatePatient = (id: string, updatedData: Partial<Patient>) => {
        setPatients((prev) =>
        prev.map((patient) =>
        patient.id === id ? { ...patient, ...updatedData } : patient
    )
  );
};



    return(
        <PatContext.Provider
        value={{
            Patients ,
            handelAddPatien,
            handleDeletePatient,
            handleUpdatePatient
        }}
        >
            {children}
        </PatContext.Provider>
    )
}
