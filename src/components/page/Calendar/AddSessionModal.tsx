"use client";

import React, { useState, useMemo } from "react";
import { X, Calendar, Clock, User, MapPin, FileText, Search } from "lucide-react";
import { useEssentiel } from "@/components/Context/EssentielContext";
import { usePateint } from "@/components/Context/PatientContext";
import type { SeanceDialyse } from "@/types";

type SeanceForm = {
  patientName: string;
  patientId: string;
  boxNumber: string;
  date: Date;
  startTime: string;
  endTime: string;
  sessionType: "HD" | "HDF" | "HF";
  status: "pending" | "confirmed" | "cancelled";
  notes: string;
};

interface AddSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddSessionModal: React.FC<AddSessionModalProps> = ({ isOpen, onClose }) => {
  const { Boxs, handelAddSeance } = useEssentiel();
  const { Patients } = usePateint();

  const [formData, setFormData] = useState<SeanceForm>({
    patientName: "",
    patientId: "",
    boxNumber: "",
    date: new Date(),
    startTime: "",
    endTime: "",
    sessionType: "HD",
    status: "pending",
    notes: ""
  });

  const [showPatientSuggestions, setShowPatientSuggestions] = useState(false);
  const [patientSearch, setPatientSearch] = useState("");
  const [boxFilter, setBoxFilter] = useState<'all' | 'libre' | 'occupe'>('all');

  const filteredPatients = useMemo(() => {
    if (!patientSearch) return Patients;
    return Patients.filter(patient => 
      `${patient.prenom} ${patient.nom}`.toLowerCase().includes(patientSearch.toLowerCase()) ||
      patient.id.toLowerCase().includes(patientSearch.toLowerCase())
    );
  }, [Patients, patientSearch]);

  const availableBoxes = useMemo(() => {
    let filtered = Boxs.filter(box => box.statut !== "maintenance");
    
    if (boxFilter === 'libre') {
      filtered = filtered.filter(box => box.statut === 'libre');
    } else if (boxFilter === 'occupe') {
      filtered = filtered.filter(box => box.statut === 'occupe');
    }
    
    return filtered;
  }, [Boxs, boxFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: Omit<SeanceDialyse, "id"> = {
      ...formData,
      boxId: formData.boxNumber,
      personnelIds: [],
      duree: calculateDuration(formData.startTime, formData.endTime)
    };
    handelAddSeance(newSession);
    setFormData({
      patientName: "",
      patientId: "",
      boxNumber: "",
      date: new Date(),
      startTime: "",
      endTime: "",
      sessionType: "HD",
      status: "pending",
      notes: ""
    });
    onClose();
  };

  const handlePatientSelect = (patient: any) => {
    setFormData(prev => ({
      ...prev,
      patientName: `${patient.prenom} ${patient.nom}`,
      patientId: patient.id
    }));
    setPatientSearch("");
    setShowPatientSuggestions(false);
  };

  const handleBoxSelect = (boxNumber: string) => {
    const selectedBox = Boxs.find(box => box.numero === boxNumber);
    if (selectedBox && selectedBox.statut !== 'occupe') {
      setFormData(prev => ({ ...prev, boxNumber }));
    }
  };

  const calculateDuration = (start: string, end: string) => {
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    return (eh * 60 + em) - (sh * 60 + sm);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">Nouvelle séance de dialyse</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Patient */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 flex items-center">
              <User className="h-4 w-4 mr-2" /> Informations patient
            </h4>
            
            <div className="relative">
              <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
                <Search className="h-4 w-4 text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Rechercher un patient..."
                  value={patientSearch}
                  onChange={(e) => {
                    setPatientSearch(e.target.value);
                    setShowPatientSuggestions(true);
                  }}
                  onFocus={() => setShowPatientSuggestions(true)}
                  className="w-full outline-none bg-transparent"
                />
              </div>
              
              {showPatientSuggestions && filteredPatients.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {filteredPatients.map(patient => (
                    <div
                      key={patient.id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
                      onClick={() => handlePatientSelect(patient)}
                    >
                      <div className="font-medium">{patient.prenom} {patient.nom}</div>
                      <div className="text-sm text-gray-600">ID: {patient.id}</div>
                      <div className="text-xs text-gray-500">{patient.telephone}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {formData.patientName && (
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-sm font-medium text-blue-800">
                  Patient sélectionné: {formData.patientName}
                </div>
                <div className="text-xs text-blue-600">ID: {formData.patientId}</div>
              </div>
            )}
          </div>

          {/* Planification */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 flex items-center">
              <Calendar className="h-4 w-4 mr-2" /> Planification
            </h4>
         
                <input
    type="date"
    required
    value={formData.date.toLocaleDateString('en-CA')} // Format YYYY-MM-DD
    onChange={(e) => {
      const dateValue = e.target.value;
      if (dateValue) {
        // Créer une date sans problèmes de fuseau horaire
        const [year, month, day] = dateValue.split('-').map(Number);
        const selectedDate = new Date(year, month - 1, day);
        setFormData(prev => ({ ...prev, date: selectedDate }));
      }
    }}
    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />


            <div className="grid grid-cols-2 gap-3">
              <input
                type="time"
                required
                value={formData.startTime}
                onChange={(e) => setFormData(prev => ({ ...prev, startTime: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="time"
                required
                value={formData.endTime}
                onChange={(e) => setFormData(prev => ({ ...prev, endTime: e.target.value }))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Box et type */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 flex items-center">
              <MapPin className="h-4 w-4 mr-2" /> Équipement
            </h4>
            
            <div className="flex space-x-2 mb-3">
              <button
                type="button"
                onClick={() => setBoxFilter('all')}
                className={`px-3 py-1 text-xs rounded-full ${
                  boxFilter === 'all' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Toutes
              </button>
              <button
                type="button"
                onClick={() => setBoxFilter('libre')}
                className={`px-3 py-1 text-xs rounded-full ${
                  boxFilter === 'libre' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Libres
              </button>
              <button
                type="button"
                onClick={() => setBoxFilter('occupe')}
                className={`px-3 py-1 text-xs rounded-full ${
                  boxFilter === 'occupe' 
                    ? 'bg-orange-600 text-white' 
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                Occupées
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {availableBoxes.map(box => (
                <button
                  key={box.id}
                  type="button"
                  onClick={() => handleBoxSelect(box.numero)}
                  className={`p-3 border rounded-lg text-center transition-colors ${
                    formData.boxNumber === box.numero
                      ? 'border-blue-500 bg-blue-50 text-blue-700 ring-2 ring-blue-200'
                      : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                  } ${
                    box.statut === 'occupe' ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                  disabled={box.statut === 'occupe'}
                >
                  <div className="font-medium text-sm">{box.numero}</div>
                  <div className={`text-xs capitalize ${
                    box.statut === 'libre' ? 'text-green-600' : 
                    box.statut === 'occupe' ? 'text-orange-600' : 
                    'text-red-600'
                  }`}>
                    {box.statut}
                  </div>
                  {box.patientActuel && (
                    <div className="text-xs text-orange-600 mt-1">Occupé</div>
                  )}
                  {box.statut === 'libre' && box.prochainCreneauLibre && (
                    <div className="text-xs text-gray-500 mt-1">
                      Libre à {box.prochainCreneauLibre.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  )}
                </button>
              ))}
            </div>

            <select
              required
              value={formData.sessionType}
              onChange={(e) => setFormData(prev => ({ ...prev, sessionType: e.target.value as any }))}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="HD">HD - Hémodialyse</option>
              <option value="HDF">HDF - Hémodiafiltration</option>
              <option value="HF">HF - Hémofiltration</option>
            </select>
          </div>

          {/* Notes */}
          <textarea
            value={formData.notes || ""}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Notes supplémentaires"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows={3}
          />

          {/* Boutons */}
          <div className="flex space-x-3 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2 border rounded-lg text-gray-700 hover:bg-gray-50">
              Annuler
            </button>
            <button 
              type="submit" 
              disabled={!formData.patientId || !formData.boxNumber}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Créer la séance
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};