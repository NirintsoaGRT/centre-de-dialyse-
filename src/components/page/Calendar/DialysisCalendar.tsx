"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Filter, Plus, Clock, MapPin } from 'lucide-react';
import { useEssentiel } from "@/components/Context/EssentielContext";
import type { SeanceDialyse } from "@/types";
import { AddSessionModal } from './AddSessionModal';
import { SessionDetailsModal } from './SessionDetailsModal';

interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  sessions: SeanceDialyse[];
}

export const DialysisCalendar: React.FC = () => {
  const { Boxs, Seances, handleEditSeance, handleDeleteSeance } = useEssentiel();
  
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedBox, setSelectedBox] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState<SeanceDialyse | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mettre à jour l'heure actuelle toutes les minutes
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Mise à jour toutes les minutes

    return () => clearInterval(timer);
  }, []);

  const filteredSessions = useMemo(() => {
    if (selectedBox === 'all') return Seances;
    return Seances.filter(session => session.boxNumber === selectedBox);
  }, [Seances, selectedBox]);

  // Fonction pour déterminer dynamiquement l'état de la séance
  const getDynamicSessionStatus = (session: SeanceDialyse): string => {
    const now = currentTime;
    const sessionDate = new Date(session.date);
    
    // Combiner la date de la séance avec les heures de début/fin
    const [startHours, startMinutes] = session.startTime.split(':').map(Number);
    const [endHours, endMinutes] = session.endTime.split(':').map(Number);
    
    const startDateTime = new Date(sessionDate);
    startDateTime.setHours(startHours, startMinutes, 0, 0);
    
    const endDateTime = new Date(sessionDate);
    endDateTime.setHours(endHours, endMinutes, 0, 0);

    // Si la séance est annulée, on retourne directement cancelled
    if (session.status === 'cancelled') {
      return 'cancelled';
    }

    // Déterminer l'état en fonction de l'heure actuelle
    if (now < startDateTime) {
      return 'pending'; // Pas encore commencé
    } else if (now >= startDateTime && now <= endDateTime) {
      return 'in-progress'; // En cours
    } else {
      return 'completed'; // Terminé
    }
  };

  // Sessions avec état dynamique
  const sessionsWithDynamicStatus = useMemo(() => {
    return filteredSessions.map(session => ({
      ...session,
      dynamicStatus: getDynamicSessionStatus(session)
    }));
  }, [filteredSessions, currentTime]);

  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    const firstDayOfCalendar = new Date(firstDayOfMonth);
    firstDayOfCalendar.setDate(firstDayOfCalendar.getDate() - firstDayOfCalendar.getDay());
    
    const days: CalendarDay[] = [];
    const currentCalendarDate = new Date(firstDayOfCalendar);
    
    for (let i = 0; i < 42; i++) {
      const dayDate = new Date(currentCalendarDate);
      const dayDateString = dayDate.toDateString();
      
      days.push({
        date: dayDate,
        isCurrentMonth: dayDate.getMonth() === month,
        sessions: sessionsWithDynamicStatus.filter(session => 
          session.date.toDateString() === dayDateString
        ),
      });
      
      currentCalendarDate.setDate(currentCalendarDate.getDate() + 1);
    }
    
    return days;
  }, [currentDate, sessionsWithDynamicStatus]);

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const handleSessionClick = (session: SeanceDialyse) => {
    setSelectedSession(session);
    setShowDetailsModal(true);
  };

  const handleEditSession = (session: SeanceDialyse) => {
    handleEditSeance(session);
    setShowDetailsModal(false);
  };

  const handleDeleteSession = (sessionId: string) => {
    handleDeleteSeance(sessionId);
    setShowDetailsModal(false);
  };

  const getSessionColor = (session: any) => {
    const status = session.dynamicStatus || session.status;
    
    switch (status) {
      case 'pending': return 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200';
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-200 hover:bg-green-200';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200 hover:bg-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-200';
    }
  };

  const getSessionTypeColor = (type: "HD" | "HDF" | "HF") => {
    switch (type) {
      case 'HD': return 'bg-indigo-500';
      case 'HDF': return 'bg-purple-500';
      case 'HF': return 'bg-teal-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusDisplayText = (status: string) => {
    switch (status) {
      case 'pending': return 'Planifiée';
      case 'confirmed': return 'Confirmée';
      case 'in-progress': return 'En cours';
      case 'completed': return 'Terminée';
      case 'cancelled': return 'Annulée';
      default: return status;
    }
  };

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  // Statistiques avec état dynamique
  const pendingCount = sessionsWithDynamicStatus.filter(s => s.dynamicStatus === 'pending').length;
  const inProgressCount = sessionsWithDynamicStatus.filter(s => s.dynamicStatus === 'in-progress').length;
  const completedCount = sessionsWithDynamicStatus.filter(s => s.dynamicStatus === 'completed').length;
  const cancelledCount = sessionsWithDynamicStatus.filter(s => s.dynamicStatus === 'cancelled').length;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {/* En-tête du calendrier */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-gray-800">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => navigateMonth('prev')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => navigateMonth('next')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Filtre par box */}
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={selectedBox}
              onChange={(e) => setSelectedBox(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Toutes les box</option>
              {Boxs.filter(box => box.statut !== "maintenance").map(box => (
                <option key={box.id} value={box.numero}>
                  {box.numero}
                </option>
              ))}
            </select>
          </div>

          {/* Bouton ajouter séance */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nouvelle séance</span>
          </button>
        </div>
      </div>

      {/* Légende des statuts */}
      <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-6">
          <span className="text-sm font-medium text-gray-700">Statuts:</span>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-xs text-gray-600">Planifiée</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-xs text-gray-600">En cours</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs text-gray-600">Terminée</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-xs text-gray-600">Annulée</span>
          </div>
        </div>
        
        <div className="text-xs text-gray-500">
          Dernière mise à jour: {currentTime.toLocaleTimeString()}
        </div>
      </div>

      {/* Grille du calendrier */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 rounded-lg overflow-hidden">
        {/* En-têtes des jours */}
        {dayNames.map(day => (
          <div
            key={day}
            className="bg-gray-50 px-3 py-2 text-center text-sm font-semibold text-gray-700"
          >
            {day}
          </div>
        ))}

        {/* Cellules du calendrier */}
        {calendarDays.map((day, index) => (
          <div
            key={index}
            className={`bg-white min-h-[160px] p-2 ${
              !day.isCurrentMonth ? 'opacity-30' : ''
            } ${
              day.date.toDateString() === new Date().toDateString()
                ? 'ring-2 ring-blue-500 ring-inset'
                : ''
            }`}
          >
            <div className={`text-sm font-medium mb-2 ${
              day.date.toDateString() === new Date().toDateString()
                ? 'text-blue-600'
                : day.isCurrentMonth
                ? 'text-gray-900'
                : 'text-gray-400'
            }`}>
              {day.date.getDate()}
            </div>

            {/* Sessions de la journée */}
            <div className="space-y-1">
              {day.sessions.slice(0, 3).map(session => (
                <div
                  key={session.id}
                  className={`text-xs p-2 rounded border cursor-pointer transition-all duration-200 ${getSessionColor(session)}`}
                  onClick={() => handleSessionClick(session)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full ${getSessionTypeColor(session.sessionType as "HD" | "HDF" | "HF")}`}></div>
                      <span className="font-medium truncate max-w-[60px]">
                        {session.patientName}
                      </span>
                    </div>
                    <span className="text-xs font-medium opacity-70">
                      {getStatusDisplayText(session.dynamicStatus || session.status)}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs opacity-80 mb-1">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span className="font-medium">
                        {session.startTime} - {session.endTime}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-xs opacity-70">
                    <MapPin className="h-3 w-3" />
                    <span className="font-medium">{session.boxNumber}</span>
                  </div>
                </div>
              ))}
              
              {day.sessions.length > 3 && (
                <div className="text-xs text-gray-500 text-center py-1 cursor-pointer hover:text-gray-700">
                  +{day.sessions.length - 3} séance{day.sessions.length - 3 > 1 ? 's' : ''}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Statistiques du mois */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <div className="text-sm text-blue-600 font-medium">Planifiées</div>
          <div className="text-2xl font-bold text-blue-800">{pendingCount}</div>
        </div>
        <div className="bg-yellow-50 p-3 rounded-lg">
          <div className="text-sm text-yellow-600 font-medium">En cours</div>
          <div className="text-2xl font-bold text-yellow-800">{inProgressCount}</div>
        </div>
        <div className="bg-gray-50 p-3 rounded-lg">
          <div className="text-sm text-gray-600 font-medium">Terminées</div>
          <div className="text-2xl font-bold text-gray-800">{completedCount}</div>
        </div>
        <div className="bg-red-50 p-3 rounded-lg">
          <div className="text-sm text-red-600 font-medium">Annulées</div>
          <div className="text-2xl font-bold text-red-800">{cancelledCount}</div>
        </div>
      </div>

      {/* Modals */}
      <AddSessionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />

      <SessionDetailsModal
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        session={selectedSession}
        boxes={Boxs}
        onEdit={handleEditSession}
        onDelete={handleDeleteSession}
      />
    </div>
  );
};