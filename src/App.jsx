import TicketForm from "./Components/TicketForm";
import { useTicket } from "./Hooks/useTicket";
import KanbanBoard from "./Components/KanbanBoard";
import { useState } from "react";
import TicketModal from "./Components/TicketModal";
import DeleteConfirmModal from "./Components/DeleteConfirmModal";
import { useTheme } from "./Hooks/useTheme";

// Componente raiz do aplicativo.
// Ele monta o layout principal, controla modais e coordena os dados.
function App() {
  const {
    tickets,
    addTicket,
    editTicket,
    deleteTicket,
    editingTicket,
    setEditingTicket,
    filteredTickets,
    searchQuery,
    setSearchQuery,
  } = useTicket();

  // Hook que controla tema claro/escuro.
  const { theme, toggleTheme } = useTheme();

  // Controla se o formulário de criação/edição está visível.
  const [showForm, setShowForm] = useState(false);

  // Dados usados para mostrar o modal de detalhes do ticket.
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [showdetail, setshowdetail] = useState(false);

  // Ticket que foi selecionado para exclusão.
  const [deleteTicketCandidate, setDeleteTicketCandidate] = useState(null);

  // Ticket que está sendo arrastado no drag and drop.
  const [draggedTicket, setDraggedTicket] = useState(null);

  // Inicia o arraste do ticket, armazenando-o em estado temporário.
  const handleDragStart = (e, ticket) => {
    setDraggedTicket(ticket);

    if (e.dataTransfer) {
      e.dataTransfer.effectAllowed = "move";
      e.dataTransfer.setData("text/plain", String(ticket.id));
    }
  };

  // Quando o ticket é solto em outra coluna, atualiza o status.
  const handleDrop = (e, newStatus) => {
    e.preventDefault();

    if (!draggedTicket || draggedTicket.status === newStatus) {
      setDraggedTicket(null);
      return;
    }

    editTicket(draggedTicket.id, {
      ...draggedTicket,
      status: newStatus,
    });
    setDraggedTicket(null);
  };

  // Abre o formulário para criar um novo ticket.
  const handleOpenForm = () => {
    setEditingTicket(null);
    setShowForm(true);
  };

  // Marca um ticket para exclusão e abre o modal de confirmação.
  const handleRequestDelete = (ticket) => {
    setDeleteTicketCandidate(ticket);
  };

  // Confirma a exclusão do ticket selecionado.
  const confirmDelete = () => {
    if (deleteTicketCandidate) {
      deleteTicket(deleteTicketCandidate.id);
      setDeleteTicketCandidate(null);
    }
  };

  // Fecha o modal de exclusão sem apagar o ticket.
  const closeDeleteModal = () => {
    setDeleteTicketCandidate(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 py-8">
      <div className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <KanbanBoard
          tickets={tickets}
          deleteTicket={deleteTicket}
          requestDeleteTicket={handleRequestDelete}
          setEditingTicket={setEditingTicket}
          setshowForm={setShowForm}
          setshowdetail={setshowdetail}
          setSelectedTicket={setSelectedTicket}
          onOpenForm={handleOpenForm}
          filteredTickets={filteredTickets}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          handleDragStart={handleDragStart}
          handleDrop={handleDrop}
          theme={theme}
          toggleTheme={toggleTheme}
        />
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-opacity">
          <div className="relative w-full max-w-4xl max-h-[95vh] overflow-y-auto rounded-lg shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <TicketForm
              tickets={tickets}
              addTicket={addTicket}
              onClose={() => setShowForm(false)}
              setshowForm={setShowForm}
              setEditingTicket={setEditingTicket}
              editingTicket={editingTicket}
              editTicket={editTicket}
            />
          </div>
        </div>
      )}

      {showdetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 transition-opacity">
          <div className="relative w-full max-w-4xl max-h-[95vh] overflow-y-auto rounded-lg shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <TicketModal
              ticket={selectedTicket}
              onClose={() => setshowdetail(false)}
            />
          </div>
        </div>
      )}

      <DeleteConfirmModal
        ticket={deleteTicketCandidate}
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
      />
    </div>
  );
}

export default App;
