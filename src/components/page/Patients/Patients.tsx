import { usePateint } from "@/components/Context/PatientContext";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Calendar, Edit, Eye, Plus, Search, Trash2 } from "lucide-react";
import { useState } from "react";
; // ⚡ importe ton modal
import type { Patient } from "@/types";
import { PatientModal } from "./PatientModal";


const getStatusColor = (status: string) => {
  switch (status) {
    case "stable": return "bg-green-100 text-green-800 border-green-200";
    case "surveillance": return "bg-orange-100 text-orange-800 border-orange-200";
    case "urgent": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "stable": return "Stable";
    case "surveillance": return "Surveillance";
    case "urgent": return "Urgent";
    default: return "Inconnu";
  }
};

export default function Patients() {
  const [searchTerm, setSearchTerm] = useState("");
  const { Patients, handleDeletePatient } = usePateint();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">("view");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = Patients.filter(
    (patient) =>
      patient.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.telephone.includes(searchTerm)
  );

  // ⚡ handlers pour ouvrir le modal
  const handleCreatePatient = () => {
    setModalMode("create");
    setSelectedPatient(null);
    setIsModalOpen(true);
  };

  const handleEditPatient = (patient: Patient) => {
    setModalMode("edit");
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const handleViewPatient = (patient: Patient) => {
    setModalMode("view");
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Gestion des Patients</h1>
          <button
            onClick={handleCreatePatient}
            className="flex items-center gap-2 px-4 py-2 text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Nouveau Patient
          </button>
        </div>

        <div>
          <Card>
            <CardHeader>
              <div className="relative">
                <Search className="absolute w-4 h-4 text-gray-400 transform -translate-y-1/2 left-3 top-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher un patient..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </CardHeader>

            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">Patient</th>
                      <th className="px-6 py-3 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">Contact</th>
                      <th className="px-6 py-3 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">Prochain RDV</th>
                      <th className="px-6 py-3 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">Box</th>
                      <th className="px-6 py-3 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">État</th>
                      <th className="px-6 py-3 text-sm font-medium tracking-wider text-left text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredPatients.map((patient) => (
                      <tr key={patient.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {patient.prenom} {patient.nom}
                            </div>
                            <div className="text-sm text-gray-500">
                              Né(e) le {patient.dateNaissance.toLocaleDateString("fr-FR")}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">{patient.telephone}</div>
                          <div className="text-sm text-gray-500">{patient.email}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {patient.prochainRendezVous?.toLocaleDateString("fr-FR")}
                          </div>
                          <div className="text-sm text-gray-500">
                            {patient.prochainRendezVous?.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-900">{patient.boxAssignee || "Non assigné"}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(patient.etatActuel)}`}>
                            {getStatusText(patient.etatActuel)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewPatient(patient)}
                              className="p-1 text-gray-500 rounded hover:text-blue-600 hover:bg-blue-50"
                              title="Voir détails"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleEditPatient(patient)}
                              className="p-1 text-gray-500 rounded hover:text-green-600 hover:bg-green-50"
                              title="Modifier"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              className="p-1 text-gray-500 rounded hover:text-orange-600 hover:bg-orange-50"
                              title="Programmer séance"
                            >
                              <Calendar className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeletePatient(patient.id)}
                              className="p-1 text-gray-500 rounded hover:text-red-600 hover:bg-red-50"
                              title="Supprimer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* ⚡ Intégration du modal */}
      <PatientModal
        patient={selectedPatient}
        mode={modalMode}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
