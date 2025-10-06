"use client";

import React, { useState, useEffect } from "react";
import { X, } from "lucide-react";
import { useEssentiel } from "@/components/Context/EssentielContext";
import type { Box, SeanceDialyse } from "@/types";

interface SessionDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  boxes: Box[]; 
  session: SeanceDialyse | null;
  onEdit: (updatedSession: SeanceDialyse) => void;  // ✔ inclure onEdit
  onDelete: (id: string) => void; 
}

export const SessionDetailsModal: React.FC<SessionDetailsModalProps> = ({ isOpen, onClose, session }) => {
  const { handleEditSeance, handleDeleteSeance, Boxs } = useEssentiel();

  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<SeanceDialyse | null>(null);

  useEffect(() => {
    if (session) setEditData({ ...session });
  }, [session]);

  if (!isOpen || !session || !editData) return null;

  const handleSave = () => {
    handleEditSeance(editData);
    setIsEditing(false);
    onClose();
  };

  const handleDelete = () => {
    if (confirm("Voulez-vous vraiment supprimer cette séance ?")) {
      handleDeleteSeance(session.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-900">
            {isEditing ? "Modifier la séance" : "Détails de la séance"}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* Nom et ID patient */}
          <input
            type="text"
            value={editData.patientName || ""}
            onChange={(e) => setEditData(prev => prev ? { ...prev, patientName: e.target.value } : null)}
            disabled={!isEditing}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />
          <input
            type="text"
            value={editData.patientId || ""}
            onChange={(e) => setEditData(prev => prev ? { ...prev, patientId: e.target.value } : null)}
            disabled={!isEditing}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />

          {/* Date et horaires */}
          <input
            type="date"
            value={editData.date.toISOString().split("T")[0]}
            onChange={(e) => setEditData(prev => prev ? { ...prev, date: new Date(e.target.value) } : null)}
            disabled={!isEditing}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="time"
              value={editData.startTime || ""}
              onChange={(e) => setEditData(prev => prev ? { ...prev, startTime: e.target.value } : null)}
              disabled={!isEditing}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
            <input
              type="time"
              value={editData.endTime || ""}
              onChange={(e) => setEditData(prev => prev ? { ...prev, endTime: e.target.value } : null)}
              disabled={!isEditing}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>

          {/* Box */}
          <select
            value={editData.boxNumber || ""}
            onChange={(e) => setEditData(prev => prev ? { ...prev, boxNumber: e.target.value } : null)}
            disabled={!isEditing}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            {Boxs.map(box => (
              <option key={box.id} value={box.numero}>{box.numero}</option>
            ))}
          </select>

          {/* Type */}
          <select
            value={editData.sessionType}
            onChange={(e) => setEditData(prev => prev ? { ...prev, sessionType: e.target.value as any } : null)}
            disabled={!isEditing}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="HD">HD</option>
            <option value="HDF">HDF</option>
            <option value="HF">HF</option>
          </select>

          {/* Statut */}
          <select
            value={editData.status}
            onChange={(e) => setEditData(prev => prev ? { ...prev, status: e.target.value as any } : null)}
            disabled={!isEditing}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="pending">En attente</option>
            <option value="confirmed">Confirmée</option>
            <option value="cancelled">Annulée</option>
          </select>

          {/* Notes */}
          <textarea
            value={editData.notes || ""}
            onChange={(e) => setEditData(prev => prev ? { ...prev, notes: e.target.value } : null)}
            disabled={!isEditing}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          />

          {/* Boutons */}
          <div className="flex space-x-3 pt-4">
            {!isEditing ? (
              <>
                <button onClick={() => setIsEditing(true)} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg">
                  Modifier
                </button>
                <button onClick={handleDelete} className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg">
                  Supprimer
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setIsEditing(false)} className="flex-1 px-4 py-2 border rounded-lg">
                  Annuler
                </button>
                <button onClick={handleSave} className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg">
                  Sauvegarder
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
