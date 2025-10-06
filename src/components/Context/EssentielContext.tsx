import type { Box, MachineDialyse, SeanceDialyse } from "@/types";
import type { ReactNode } from "react";
import { createContext, useContext, useState } from "react";

interface EssentielProps {
  Boxs: Box[];
  Seances: SeanceDialyse[];
  Machines: MachineDialyse[];
  handelAddBox: (newBox: Box) => void;
  handelAddMachine: (newMachine: MachineDialyse) => void;
  handelAddSeance: (newSeance: Omit<SeanceDialyse, "id">) => void;
  handleEditSeance: (updatedSession: SeanceDialyse) => void;
  handleDeleteSeance: (id: string) => void;
}

export const EssentielContext = createContext<EssentielProps | undefined>(undefined);

export const useEssentiel = (): EssentielProps => {
  const context = useContext(EssentielContext);
  if (!context) {
    throw new Error("useEssentiel must be used within an EssentielProvider");
  }
  return context;
};

interface EssentielProviderProps {
  children: ReactNode;
}

export const EssentielProvider: React.FC<EssentielProviderProps> = ({ children }) => {
  const [Boxs, setBoxs] = useState<Box[]>([
    {
      id: "box-1",
      numero: "Box 1",
      machineId: "machine-1",
      statut: "libre",
      prochainCreneauLibre: new Date("2025-01-15T08:00:00"),
    },
    {
      id: "box-2",
      numero: "Box 2",
      machineId: "machine-2",
      statut: "libre",
      patientActuel: "2",
      prochainCreneauLibre: new Date("2025-01-15T14:00:00"),
    },
    {
      id: "box-3",
      numero: "Box 3",
      machineId: "machine-3",
      statut: "libre",
      prochainCreneauLibre: new Date("2025-01-16T08:00:00"),
    },
  ]);

  const [Machines, setMachines] = useState<MachineDialyse[]>([
    {
      id: "machine-1",
      modele: "Fresenius 5008S",
      numeroserie: "FS5008S-001",
      dateDerniereMaintenance: new Date("2024-12-01"),
      prochaineMaintenance: new Date("2025-03-01"),
      heuresUtilisation: 2450,
      statut: "operationnelle",
      alertes: [],
    },
    {
      id: "machine-2",
      modele: "Baxter AK98",
      numeroserie: "BAX98-002",
      dateDerniereMaintenance: new Date("2024-11-15"),
      prochaineMaintenance: new Date("2025-02-15"),
      heuresUtilisation: 2890,
      statut: "operationnelle",
      alertes: ["Filtre à changer bientôt"],
    },
    {
      id: "machine-3",
      modele: "Nipro Surdial X",
      numeroserie: "NSX-003",
      dateDerniereMaintenance: new Date("2024-10-20"),
      prochaineMaintenance: new Date("2025-01-20"),
      heuresUtilisation: 3200,
      statut: "maintenance",
      alertes: ["Maintenance programmée", "Calibrage requis"],
    },
  ]);

  const [Seances, setSeances] = useState<SeanceDialyse[]>([]);

  // Ajouter une nouvelle box
  const handelAddBox = (newBox: Box) => {
    setBoxs(prev => [...prev, newBox]);
  };

  // Ajouter une nouvelle machine
  const handelAddMachine = (newMachine: MachineDialyse) => {
    setMachines(prev => [...prev, newMachine]);
  };

  // Ajouter une nouvelle séance
  const handelAddSeance = (newSeance: Omit<SeanceDialyse, "id">) => {
    setSeances(prev => [...prev, { ...newSeance, id: Date.now().toString() }]);
  };

  // Modifier une séance existante
  const handleEditSeance = (updatedSession: SeanceDialyse) => {
    setSeances(prev =>
      prev.map(s => (s.id === updatedSession.id ? updatedSession : s))
    );
  };

  // Supprimer une séance
  const handleDeleteSeance = (id: string) => {
    setSeances(prev => prev.filter(s => s.id !== id));
  };

  return (
    <EssentielContext.Provider
      value={{
        Boxs,
        Machines,
        Seances,
        handelAddBox,
        handelAddMachine,
        handelAddSeance,
        handleEditSeance,
        handleDeleteSeance,
      }}
    >
      {children}
    </EssentielContext.Provider>
  );
};
