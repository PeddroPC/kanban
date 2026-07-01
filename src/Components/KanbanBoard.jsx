import React from "react";
import TicketColumn from "./TicketColumn";

// Componente que renderiza o quadro Kanban inteiro.
// Ele mostra o cabeçalho com busca, total de tickets, tema e o botão de novo ticket.
const KanbanBoard = ({
  tickets = [],
  deleteTicket,
  setEditingTicket,
  setshowForm,
  onOpenForm,
  setshowdetail,
  setSelectedTicket,
  requestDeleteTicket,
  filteredTickets,
  searchQuery,
  setSearchQuery,
  handleDragStart,
  handleDrop,
  theme,
  toggleTheme,
}) => {
  // Definição das colunas do kanban.
  const columns = [
    { title: "To do", status: "todo" },
    { title: "In progress", status: "in-progress" },
    { title: "Review", status: "review" },
    { title: "Done", status: "done" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 p-6 pb-12 space-y-6">
      {/* Cabeçalho do Board: título, pesquisa, total, novo ticket e tema */}
      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 shrink-0 dark:bg-slate-900 dark:ring-slate-700">
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
              Kanban board
            </p>
            <h1 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100 sm:text-2xl">
              Visualização de tarefas
            </h1>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3 sm:flex-1 min-w-0">
              {/* Campo de busca para filtrar tickets */}
              <div className="relative w-full min-w-0 sm:w-auto">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base pointer-events-none">🔍</div>
                <input
                  type="text"
                  className="w-full rounded-2xl border border-gray-200 bg-slate-50 pl-9 pr-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-1 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
                  placeholder="Pesquisar"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Indicador do total de cards */}
              <div className="inline-flex w-full sm:w-auto items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:ring-slate-700">
                <span className="font-semibold">Total de cards:</span>
                <span>{tickets.length}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end w-full sm:w-auto">
              {/* Abre o formulário para criar novo ticket */}
              <button
                type="button"
                onClick={onOpenForm}
                className="w-full sm:w-auto bg-blue-600 text-white px-5 py-3 rounded-2xl hover:bg-blue-700 transition-colors font-semibold shadow-sm text-sm flex items-center justify-center gap-2"
              >
                <span>+</span> Novo Ticket
              </button>

              {/* Botão de alternância de tema claro/escuro */}
              <button
                onClick={toggleTheme}
                className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
                  theme === "dark" ? "bg-slate-700" : "bg-slate-300"
                }`}
              >
                <span
                  className={`absolute top-1 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center transition-transform duration-300 ${
                    theme === "dark" ? "translate-x-7" : "translate-x-1"
                  }`}
                >
                  {theme === "dark" ? "🌙" : "☀️"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Área das colunas do kanban. Cada coluna recebe apenas os tickets do status correspondente. */}
      <div className="grid auto-cols-[280px] grid-flow-col gap-5 overflow-x-auto pb-4">
        {columns.map((column) => (
          <TicketColumn
            key={column.status}
            title={column.title}
            status={column.status}
            tickets={filteredTickets.filter((ticket) => ticket.status === column.status)}
            requestDeleteTicket={requestDeleteTicket}
            setEditingTicket={setEditingTicket}
            setshowForm={setshowForm}
            setshowdetail={setshowdetail}
            setSelectedTicket={setSelectedTicket}
            handleDragStart={handleDragStart}
            handleDrop={handleDrop}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
