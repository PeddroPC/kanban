import React from "react";
import formatDate from "../Utils/FormatDate";

const statusData = {
  todo: {
    icon: "⚪",
    label: "To Do",
    classes: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100",
  },
  "in-progress": {
    icon: "🔵",
    label: "In Progress",
    classes: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-200",
  },
  review: {
    icon: "🟣",
    label: "Review",
    classes: "bg-violet-100 text-violet-700 dark:bg-violet-900/20 dark:text-violet-200",
  },
  done: {
    icon: "🟢",
    label: "Done",
    classes: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-200",
  },
};

// Cartão individual dentro das colunas do Kanban.
// Possui arrastável, clique para abrir detalhes e ações de editar/excluir.
const TicketCard = ({
  ticket,
  requestDeleteTicket,
  setEditingTicket,
  setshowForm,
  setshowdetail,
  setSelectedTicket,
  handleDragStart,
}) => {
  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-500 text-white";
      case "medium":
        return "bg-yellow-500 text-white";
      case "low":
        return "bg-green-600 text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  const status = statusData[ticket.status] || statusData.todo;

  return (
    <div
      className="flex flex-col gap-3"
      draggable
      onDragStart={(e) => handleDragStart(e, ticket)}
    >
      <div
        onClick={() => {
          setshowdetail(true);
          setSelectedTicket(ticket);
        }}
        key={ticket.id}
        className="bg-white border border-gray-200 rounded-md p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100"
      >
        {/* Cabeçalho do Cartão: ID e prioridade */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2 text-slate-400 text-sm sm:text-base font-medium">
            <span className="text-blue-500">📝</span>
            <span>{ticket.id.toString()}</span>
          </div>
          <span
            className={`text-[11px] font-bold px-2 py-0.5 rounded-full capitalize ${getPriorityColor(ticket.priority)}`}
          >
            {ticket.priority || "Normal"}
          </span>
        </div>

        {/* Título principal do ticket */}
        <h3 className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 mb-4 line-clamp-2">
          {ticket.title}
        </h3>

        {/* Rodapé: responsável, datas e ações */}
        <div className="flex justify-between items-end mt-auto">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-700 text-white flex items-center justify-center text-[10px] sm:text-xs font-bold uppercase">
                {ticket.assigned ? ticket.assigned.charAt(0) : "?"}
              </div>
              <span className="text-xs sm:text-sm text-slate-300">
                {ticket.assigned || "Unassigned"}
              </span>
            </div>

            <span className="text-[10px] sm:text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              📅 {formatDate(ticket.createdAt)}
            </span>

            <span className="text-[10px] sm:text-xs px-2 py-1 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-200">
              ⏳ {formatDate(ticket.dueDate)}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="text-red-500 hover:text-red-700 transition-colors"
              title="Delete"
              onClick={(e) => {
                e.stopPropagation();
                requestDeleteTicket(ticket);
              }}
            >
              🗑️
            </button>
            <button
              className="text-blue-500 hover:text-blue-700 transition-colors"
              title="Edit"
              onClick={(e) => {
                e.stopPropagation();
                setEditingTicket(ticket);
                setshowForm(true);
              }}
            >
              ✏️
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;
