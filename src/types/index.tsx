export interface Patient {
  id: string;
  nom: string;
  prenom: string;
  dateNaissance: Date;
  telephone: string;
  email: string;
  adresse: string;
  numeroSecu: string;
  groupeSanguin: string;
  allergies: string[];
  medicamentsCourants: string[];
  historiqueSeances: SeanceDialyse[];
  prochainRendezVous?: Date;
  boxAssignee?: string;
  etatActuel: 'stable' | 'surveillance' | 'urgent';
}

export interface PersonnelMedical {
  id: string;
  nom: string;
  prenom: string;
  poste: string;
  telephone: string;
  email: string;
  specialite?: string;
  boxAssignees: string[];
  disponibilite: Record<string, { debut: string; fin: string }>;
}

export interface SeanceDialyse {
  dynamicStatus: string;
  notes: string;
  sessionType: string | number | readonly string[] | undefined;
  boxNumber: string;
  endTime: string;
  startTime: string;
  patientName: string;
  personnelIds: any;
  id: string;
  patientId: string;
  boxId: string;
  date: Date;
  duree: number; // en heures
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface Box {
  id: string;
  numero: string;
  machineId: string;
  statut: 'libre' | 'occupe' | 'maintenance';
  patientActuel?: string;
  prochainCreneauLibre?: Date;
}

export interface MachineDialyse {
  id: string;
  modele: string;
  numeroserie: string;
  dateDerniereMaintenance: Date;
  prochaineMaintenance: Date;
  heuresUtilisation: number;
  statut: 'operationnelle' | 'maintenance' | 'panne';
  alertes: string[];
}

export interface Medicament {
  id: string;
  nom: string;
  dosage: string;
  quantiteStock: number;
  seuilAlerte: number;
  dateExpiration: Date;
  fournisseur: string;
  prix: number;
  localisation: string;
}

export interface Donation {
  id: string;
  donateur: string;
  type: 'monetaire' | 'materiel';
  description: string;
  valeur: number;
  date: Date;
  statut: 'recu' | 'utilise';
}
