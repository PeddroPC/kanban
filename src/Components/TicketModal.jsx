import React from "react";

// Modal para exibir os detalhes completos de um ticket.
const TicketModal = ({ ticket, onClose }) => {
  if (!ticket) return null;

  const statusData = {
    todo: { icon: "⚪", label: "To Do", classes: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100" },
    "in-progress": { icon: "🔵", label: "In Progress", classes: "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-200" },
    review: { icon: "🟣", label: "Review", classes: "bg-violet-100 text-violet-700 dark:bg-violet-900/20 dark:text-violet-200" },
    done: { icon: "🟢", label: "Done", classes: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-200" },
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-100";
      case "medium":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-100";
      case "low":
        return "bg-green-100 text-green-700 dark:bg-emerald-900/20 dark:text-emerald-100";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-100";
    }
  };

  const formatDate = (value) => {
    if (!value) return "-";
    const date = new Date(value);
    if (Number.isNaN(date.valueOf())) return "-";
    return new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeStyle: "short" }).format(date);
  };

  const status = statusData[ticket.status] || statusData.todo;

  return (
    // Fundo escuro embaçado (Overlay)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/5 dark:bg-black/40 backdrop-blur-sm p-4 transition-opacity">
      
      {/* Contêiner principal do Modal */}
      <div className="relative bg-white rounded-2xl w-full max-w-lg shadow-2xl p-6 md:p-8 animate-in fade-in zoom-in-95 duration-200 dark:bg-slate-900">
        
        {/* Botão Fechar (X) */}
        <button
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-slate-100"
          onClick={onClose}
          title="Fechar"
        >
          ✖
        </button>

        {/* Cabeçalho do Ticket */}
        <div className="mb-6 pr-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-sm font-semibold text-slate-400">
              #{ticket.id || '...'}
            </span>
            <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full capitalize ${getPriorityColor(ticket.priority)}`}>
              {ticket.priority || 'Normal'}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-tight">
            {ticket.title}
          </h2>
        </div>

        {/* Corpo do Modal */}
        <div className="space-y-6">
          
          {/* Caixa de Descrição */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
              Descrição
            </h3>
            <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 min-h-[100px] border border-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700">
              {ticket.description || "Nenhuma descrição fornecida para esta tarefa."}
            </div>
          </div>

          {/* Grid de Metadados (Responsável e Status) */}
          <div className="grid grid-cols-2 gap-4 bg-white border border-slate-200 rounded-xl p-4 dark:bg-slate-900 dark:border-slate-700">
            
            {/* Responsável */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Responsável
              </span>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold uppercase shadow-sm">
                  {/* Nota: Ajustei para checar ticket.assigned ou ticket.assignee */}
                  {(ticket.assigned || ticket.assignee) ? (ticket.assigned || ticket.assignee).charAt(0) : "?"}
                </div>
                <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                  {ticket.assigned || ticket.assignee || "Unassigned"}
                </span>
              </div>
            </div>

            {/* Status */}
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Status Atual
              </span>
              <span className="text-sm font-medium text-slate-800 capitalize mt-1">
                {/* Substitui os hífens por espaço para ficar mais bonito (ex: in-progress -> in progress) */}
                {ticket.status?.replace('-', ' ') || "Open"}
              </span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default TicketModal;