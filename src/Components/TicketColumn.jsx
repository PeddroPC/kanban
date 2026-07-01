import React from "react";
import TicketCard from "./TicketCard";

// Cada coluna do Kanban recebe uma lista de tickets e trata o drop para alterar status.
const TicketColumn = ({
  tickets = [],
  title,
  status,
  requestDeleteTicket,
  setEditingTicket,
  setshowForm,
  setshowdetail,
  setSelectedTicket,
  handleDragStart,
  handleDrop,
}) => {
  return (
    <div
      className="bg-slate-100/90 rounded-3xl p-4 shadow-sm ring-1 ring-slate-200 flex flex-col h-max dark:bg-slate-900/80 dark:ring-slate-700"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => handleDrop(e, status)}
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between shrink-0">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {tickets.length} cards
            {tickets.length > 5 && (
              <span className="ml-2 text-amber-600">Limite recomendado: 5</span>
            )}
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700">
          {tickets.length}
        </span>
      </div>

      <div className="space-y-4">
        {tickets.length > 0 ? (
          tickets.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              requestDeleteTicket={requestDeleteTicket}
              setEditingTicket={setEditingTicket}
              setshowForm={setshowForm}
              setshowdetail={setshowdetail}
              setSelectedTicket={setSelectedTicket}
              handleDragStart={handleDragStart}
            />
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-4 text-sm text-center text-slate-500 dark:bg-slate-900/80 dark:text-slate-400 dark:border-slate-700">
            Nenhum cartão nesta coluna.
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketColumn;
