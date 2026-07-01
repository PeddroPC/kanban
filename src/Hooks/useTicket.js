import { useState, useEffect, useMemo } from "react";
import mockTickets from "../Mock/MockTickets";
import normalizeText from "../Utils/normalizeText";

// Hook customizado para gerenciar tickets.
// Ele carrega os tickets do localStorage ou usa dados mockados,
// oferece funções para adicionar, editar e excluir, e calcula a lista filtrada.
export const useTicket = () => {
  const [tickets, setTickets] = useState(() => {
    const storedTickets = localStorage.getItem("tickets");
    return storedTickets ? JSON.parse(storedTickets) : mockTickets;
  });

  const [editingTicket, setEditingTicket] = useState(null);

  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);


  const ensureTicketDates = (ticket) => {
    return {
      ...ticket,
      createdAt: ticket.createdAt ?? new Date().toISOString(),
      updatedAt: ticket.updatedAt ?? new Date().toISOString(),
      dueDate: ticket.dueDate ?? new Date().toISOString(),
    };
  };

  const addTicket = (newTicket) => {
    setTickets((prev) => [...prev, ensureTicketDates(newTicket)]);
  };

  const editTicket = (id, updatedTicket) => {
    setTickets((prev) =>
      prev.map((ticket) =>
        ticket.id === id
          ? {
            ...ticket,
            ...updatedTicket,
            createdAt: ticket.createdAt ?? new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
          : ticket,
      ),
    );
  };

  const deleteTicket = (id) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
  };

  const [searchQuery, setSearchQuery] = useState("");

  // Retorna somente os tickets que combinam com a busca.
  const filteredTickets = useMemo(() => {
    if (!searchQuery) return tickets;

    const normalizedSearch = normalizeText(searchQuery);
    return tickets.filter((ticket) =>
      normalizeText(ticket.title).includes(normalizedSearch) ||
      normalizeText(ticket.description).includes(normalizedSearch) ||
      normalizeText(ticket.assigned).includes(normalizedSearch),
    );
  }, [tickets, searchQuery]);

  return {
    tickets,
    addTicket,
    editTicket,
    deleteTicket,
    editingTicket,
    setEditingTicket,
    filteredTickets,
    searchQuery,
    setSearchQuery,
  };
};