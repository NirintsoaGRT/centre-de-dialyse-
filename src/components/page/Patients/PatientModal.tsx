
import React, { useState, useEffect } from 'react';
import { Heart, Phone, User, X } from 'lucide-react';
import type { Patient } from '@/types';
import { usePateint } from '@/components/Context/PatientContext';
import { useEssentiel } from '@/components/Context/EssentielContext';
// <-- ton hook

interface PatientModalProps {
  patient: Patient | null;
  mode: 'view' | 'edit' | 'create';
  isOpen: boolean;
  onClose: () => void;
}
// methode 


export const PatientModal: React.FC<PatientModalProps> = ({ 
  patient, 
  mode, 
  isOpen, 
  onClose, 
}) => {
  const { handelAddPatien, handleUpdatePatient, handleDeletePatient } = usePateint();
const [allergie, setAllergie] = useState('');
const [medicament, setMedicament] = useState('');
const {Boxs} = useEssentiel();


  const [formData, setFormData] = useState<Partial<Patient>>({
    nom: '',
    prenom: '',
    dateNaissance: new Date(),
    telephone: '',
    email: '',
    adresse: '',
    numeroSecu: '',
    groupeSanguin: '',
    allergies: [],
    medicamentsCourants: [],
    etatActuel: 'stable'
  });
const addAllergie = () => {
    if (allergie.trim() && !formData.allergies?.includes(allergie.trim())) {
      setFormData({
        ...formData,
        allergies: [...(formData.allergies || []), allergie.trim()]
      });
      setAllergie('');
    }
  };

  const removeAllergie = (index: number) => {
    setFormData({
      ...formData,
      allergies: formData.allergies?.filter((_, i) => i !== index) || []
    });
  };

  const addMedicament = () => {
    if (medicament.trim() && !formData.medicamentsCourants?.includes(medicament.trim())) {
      setFormData({
        ...formData,
        medicamentsCourants: [...(formData.medicamentsCourants || []), medicament.trim()]
      });
      setMedicament('');
    }
  };

  const removeMedicament = (index: number) => {
    setFormData({
      ...formData,
      medicamentsCourants: formData.medicamentsCourants?.filter((_, i) => i !== index) || []
    });
  };
  useEffect(() => {
    if (patient) {
      setFormData(patient);
    } else {
      setFormData({
        nom: '',
        prenom: '',
        dateNaissance: new Date(),
        telephone: '',
        email: '',
        adresse: '',
        numeroSecu: '',
        groupeSanguin: '',
        allergies: [],
        medicamentsCourants: [],
        etatActuel: 'stable'
      });
    }
  }, [patient]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'create') {
      // ⚡ Ajouter un nouveau patient
      handelAddPatien({
        ...formData,
        id: Date.now().toString(), // un id unique
        historiqueSeances: [],
        prochainRendezVous: new Date(),
        boxAssignee: formData.boxAssignee ,
    
      } as Patient);
      setFormData({
      nom: '',
      prenom: '',
      dateNaissance: new Date(),
      telephone: '',
      email: '',
      adresse: '',
      numeroSecu: '',
      groupeSanguin: '',
      allergies: [],
      medicamentsCourants: [],
      etatActuel: 'stable',
      boxAssignee: ''
    });
    setAllergie('');
    setMedicament('');
    } else if (mode === 'edit' && patient) {
      // ⚡ Modifier le patient
        handleUpdatePatient(patient.id, formData);


    }

    onClose();
  };

  const handleDelete = () => {
    if (patient) {
      handleDeletePatient(patient.id);
      onClose();
    }
  };

  const isReadonly = mode === 'view';
  const title = mode === 'create' ? 'Nouveau Patient' : mode === 'edit' ? 'Modifier Patient' : 'Détails Patient';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <button onClick={onClose} className="p-2 text-gray-500 rounded-lg hover:text-gray-700 hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
       <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Informations personnelles */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4 text-lg font-semibold text-gray-900">
                <User className="w-5 h-5" />
                Informations personnelles
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Nom</label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => setFormData({...formData, nom: e.target.value})}
                    disabled={isReadonly}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Prénom</label>
                  <input
                    type="text"
                    value={formData.prenom}
                    onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                    disabled={isReadonly}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Date de naissance</label>
             <input
  type="date"
  required
  value={formData.dateNaissance ? formData.dateNaissance.toLocaleDateString('fr-CA') : ''}
  onChange={(e) => {
    if (e.target.value) {
      const selectedDate = new Date(e.target.value);
      if (!isNaN(selectedDate.getTime())) {
        setFormData(prev => ({ 
          ...prev, 
          dateNaissance: selectedDate 
        }));
      }
    } else {
      setFormData(prev => ({ 
        ...prev, 
        dateNaissance: undefined 
      }));
    }
  }}
  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
/>

              </div>

              <div className="flex items-center gap-2 mb-4 text-lg font-semibold text-gray-900">
                <Phone className="w-5 h-5" />
                Contact
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Téléphone</label>
                <input
                  type="tel"
                  value={formData.telephone}
                  onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                  disabled={isReadonly}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  disabled={isReadonly}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Adresse</label>
                <textarea
                  value={formData.adresse}
                  onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                  disabled={isReadonly}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                />
              </div>
            </div>

            {/* Informations médicales */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-4 text-lg font-semibold text-gray-900">
                <Heart className="w-5 h-5" />
                Informations médicales
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">N° Sécurité Sociale</label>
                  <input
                    type="text"
                    value={formData.numeroSecu}
                    onChange={(e) => setFormData({...formData, numeroSecu: e.target.value})}
                    disabled={isReadonly}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  />
                </div>
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">Groupe sanguin</label>
                  <select
                    value={formData.groupeSanguin}
                    onChange={(e) => setFormData({...formData, groupeSanguin: e.target.value})}
                    disabled={isReadonly}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                  >
                    <option value="">Sélectionner</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">État actuel</label>
                <select
                  value={formData.etatActuel}
                  onChange={(e) => setFormData({...formData, etatActuel: e.target.value as any})}
                  disabled={isReadonly}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                >
                  <option value="stable">Stable</option>
                  <option value="surveillance">Surveillance</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <div>
                    <label className="block mb-2 text-sm font-medium text-gray-700">Box assignée</label>
                    <select
                        value={formData.boxAssignee || ''}
                        onChange={(e) => setFormData({ ...formData, boxAssignee: e.target.value })}
                        disabled={isReadonly}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50"
                    >
                        <option value="">Sélectionner une box</option>
                        {Boxs.map((box) => (
                        <option key={box.id} value={box.id}>
                            {box.id}
                        </option>
                        ))}
                    </select>
</div>


              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Allergies</label>
                {!isReadonly && (
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={allergie}
                      onChange={(e) => setAllergie(e.target.value)}
                      placeholder="Ajouter une allergie"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={addAllergie}
                      className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                    >
                      Ajouter
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {formData.allergies?.map((allergie, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 text-sm text-red-800 bg-red-100 rounded-full"
                    >
                      {allergie}
                      {!isReadonly && (
                        <button
                          type="button"
                          onClick={() => removeAllergie(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">Médicaments courants</label>
                {!isReadonly && (
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={medicament}
                      onChange={(e) => setMedicament(e.target.value)}
                      placeholder="Ajouter un médicament"
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      type="button"
                      onClick={addMedicament}
                      className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                    >
                      Ajouter
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {formData.medicamentsCourants?.map((medicament, index) => (
                    <span
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 text-sm text-blue-800 bg-blue-100 rounded-full"
                    >
                      {medicament}
                      {!isReadonly && (
                        <button
                          type="button"
                          onClick={() => removeMedicament(index)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {!isReadonly && (
            <div className="flex justify-end gap-4 pt-6 mt-8 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                {mode === 'create' ? 'Créer' : 'Enregistrer'}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
