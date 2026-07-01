import React, { useEffect, useState } from "react";

// Valores iniciais usados no formulário de ticket.
const defaultData = {
  title: "",
  description: "",
  assigned: "",
  dueDate: "",
  priority: "high",
  type: "issue",
  status: "todo",
};

const validPriorities = ["low", "medium", "high"];
const validTypes = ["task", "bug", "issue", "improvement", "feature"];
const validStatuses = ["todo", "in-progress", "review", "done"];

const normalizeText = (value) => (value || "").trim().toLowerCase();

// Helpers simples para validar campos do formulário.
const isValidDateString = (value) => {
  if (!value) return false;
  const date = new Date(value);
  return !Number.isNaN(date.valueOf()) && /^\d{4}-\d{2}-\d{2}$/.test(value);
};
const isPastDate = (value) => {
  if (!value) return false;
  const target = new Date(value);
  target.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return target < today;
};

const TicketForm = ({
  tickets = [],
  addTicket,
  onClose,
  setshowForm,
  editTicket,
  editingTicket,
  setEditingTicket,
}) => {
  const [data, setData] = useState(defaultData);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const isEditing = Boolean(editingTicket);
  const isDone = editingTicket?.status === "done";

  // Quando o ticket em edição mudar, atualiza o formulário.
  useEffect(() => {
    if (editingTicket) {
      setData({ ...defaultData, ...editingTicket });
      setErrors({});
      setStatusMessage(null);
    } else {
      setData(defaultData);
      setErrors({});
      setStatusMessage(null);
    }
  }, [editingTicket]);

  // Verifica se os dados do formulário estão corretos.
  const validate = (formData) => {
    const validation = {};
    const titleValue = (formData.title || "").trim();
    const descriptionValue = (formData.description || "").trim();

    if (!titleValue) {
      validation.title = "Título obrigatório.";
    } else if (titleValue.length < 5) {
      validation.title = "Mínimo de 5 caracteres.";
    } else if (titleValue.length > 100) {
      validation.title = "Máximo de 100 caracteres.";
    } else if (
      tickets.some(
        (ticket) =>
          ticket.id !== editingTicket?.id &&
          normalizeText(ticket.title) === normalizeText(titleValue),
      )
    ) {
      validation.title = "Já existe um ticket com esse título.";
    }

    if (!descriptionValue) {
      validation.description = "Descrição obrigatória.";
    } else if (descriptionValue.length < 10) {
      validation.description = "Mínimo de 10 caracteres.";
    } else if (descriptionValue.length > 1000) {
      validation.description = "Máximo de 1000 caracteres.";
    }

    if (!validPriorities.includes(formData.priority)) {
      validation.priority = "Prioridade inválida.";
    }

    if (!validTypes.includes(formData.type)) {
      validation.type = "Tipo inválido.";
    }

    if (!validStatuses.includes(formData.status)) {
      validation.status = "Status inválido.";
    }

    if (formData.dueDate) {
      if (!isValidDateString(formData.dueDate)) {
        validation.dueDate = "Data inválida.";
      } else if (isPastDate(formData.dueDate)) {
        validation.dueDate =
          "Data de vencimento não pode ser anterior à data atual.";
      }
    }

    return validation;
  };

  const handleChange = (field) => (event) => {
    if (isDone && field !== "status") return;
    const value = event.target.value;
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // Cria o payload final do ticket antes de enviar para adicionar/editar.
  const createTicketPayload = (formData) => ({
    ...formData,
    priority: formData.priority.toLowerCase(),
    type: formData.type.toLowerCase(),
    status: formData.status.toLowerCase(),
    title: formData.title.trim(),
    description: formData.description.trim(),
    assigned: formData.assigned.trim() || "Não atribuído",
    dueDate: formData.dueDate || "",
    updatedAt: new Date().toISOString(),
  });

  // Lida com o envio do formulário, validando e salvando o ticket.
  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validate(data);

    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setStatusMessage({
        type: "error",
        text: "Corrija os erros antes de salvar.",
      });
      return;
    }

    const payload = createTicketPayload(data);

    if (isEditing) {
      editTicket(editingTicket.id, {
        ...payload,
        createdAt: editingTicket.createdAt || new Date().toISOString(),
      });
      setStatusMessage({
        type: "success",
        text: "Ticket atualizado com sucesso.",
      });
    } else {
      addTicket({
        id: Date.now(),
        ...payload,
        createdAt: new Date().toISOString(),
      });
      setStatusMessage({ type: "success", text: "Ticket criado com sucesso." });
      setData(defaultData);
    }

    setTimeout(() => {
      setshowForm(false);
      setEditingTicket(null);
    }, 500);
  };

  const titleCount = data.title.trim().length;
  const descriptionCount = data.description.trim().length;

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-700">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-3 mb-8 sm:flex-row sm:items-center sm:justify-between text-sm">
          <button
            type="button"
            className="text-slate-500 hover:text-slate-700 dark:text-slate-300 dark:hover:text-slate-100 flex items-center gap-1 transition-colors"
            onClick={onClose}
          >
            <span>&larr;</span> Voltar
          </button>
          <div className="space-y-1 text-right">
            <div className="text-slate-500 dark:text-slate-400">
              Ticket:{" "}
              <span className="font-medium text-slate-900 dark:text-slate-100">
                {editingTicket?.id ?? "Novo"}
              </span>
            </div>
            {isDone && (
              <div className="text-xs text-amber-600">
                Este ticket está concluído. Apenas o status pode ser alterado.
              </div>
            )}
          </div>
          <button
            type="submit"
            className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm"
          >
            Salvar
          </button>
        </div>

        {statusMessage && (
          <div
            className={`mb-6 rounded-2xl px-4 py-3 text-sm ${
              statusMessage.type === "success"
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-100"
                : "bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-100"
            } border ${statusMessage.type === "success" ? "border-emerald-100 dark:border-emerald-700" : "border-rose-100 dark:border-rose-700"}`}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-grow flex flex-col gap-6">
            <div className="relative">
              <label
                htmlFor="title"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500 font-medium dark:bg-slate-900 dark:text-slate-400"
              >
                Título
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={data.title}
                placeholder="Ex: Corrigir falha no login"
                disabled={isDone}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all disabled:cursor-not-allowed disabled:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:disabled:bg-slate-700"
                onChange={handleChange("title")}
              />
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>{errors.title || ""}</span>
                <span>{titleCount}/100</span>
              </div>
            </div>

            <div className="relative flex-grow flex flex-col">
              <label
                htmlFor="description"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500 font-medium dark:bg-slate-900 dark:text-slate-400"
              >
                Descrição
              </label>
              <textarea
                id="description"
                name="description"
                value={data.description}
                placeholder="Descreva o problema ou objetivo da tarefa"
                disabled={isDone}
                className="w-full flex-grow rounded border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all min-h-[200px] resize-y disabled:cursor-not-allowed disabled:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:disabled:bg-slate-700"
                onChange={handleChange("description")}
              />
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span>{errors.description || ""}</span>
                <span>{descriptionCount}/1000</span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-72 flex flex-col gap-5">
            <div className="relative">
              <label
                htmlFor="assignee"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500 font-medium z-10 dark:bg-slate-900 dark:text-slate-400"
              >
                Responsável
              </label>
              <input
                type="text"
                id="assignee"
                name="assignee"
                value={data.assigned}
                placeholder="Ana, João ou Não atribuído"
                disabled={isDone}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 text-slate-900 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all disabled:cursor-not-allowed disabled:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:disabled:bg-slate-700"
                onChange={handleChange("assigned")}
              />
              <div className="mt-2 text-[11px] text-slate-500">
                Opcional. Use &quot;Não atribuído&quot; para manter livre.
              </div>
            </div>

            <div className="relative">
              <label
                htmlFor="due-date"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500 font-medium z-10 dark:bg-slate-900 dark:text-slate-400"
              >
                Data de vencimento
              </label>
              <input
                type="date"
                id="due-date"
                name="due-date"
                value={data.dueDate}
                disabled={isDone}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:disabled:bg-slate-700"
                onChange={(e) => handleChange("dueDate")(e)}
              />
              <div className="mt-2 text-[11px] text-rose-600">
                {errors.dueDate || ""}
              </div>
            </div>

            <div className="relative">
              <label
                htmlFor="priority"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500 font-medium z-10 dark:bg-slate-900 dark:text-slate-400"
              >
                Prioridade
              </label>
              <select
                id="priority"
                name="priority"
                value={data.priority}
                disabled={isDone}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:disabled:bg-slate-700"
                onChange={handleChange("priority")}
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <div className="mt-2 text-[11px] text-rose-600">
                {errors.priority || ""}
              </div>
            </div>

            <div className="relative">
              <label
                htmlFor="type"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-slate-500 font-medium z-10 dark:bg-slate-900 dark:text-slate-400"
              >
                Tipo
              </label>
              <select
                id="type"
                name="type"
                value={data.type}
                disabled={isDone}
                className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm bg-gray-50 text-slate-900 focus:bg-white focus:border-blue-500 outline-none transition-all cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-100 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:focus:bg-slate-900 dark:disabled:bg-slate-700"
                onChange={handleChange("type")}
              >
                <option value="issue">Issue</option>
                <option value="bug">Bug</option>
                <option value="improvement">Improvement</option>
                <option value="task">Task</option>
                <option value="feature">Feature</option>
              </select>
              <div className="mt-2 text-[11px] text-rose-600">
                {errors.type || ""}
              </div>
            </div>

            <div className="relative mt-2">
              <label
                htmlFor="status"
                className="absolute -top-2 left-3 bg-white px-1 text-xs text-blue-600 font-medium z-10 dark:bg-slate-900"
              >
                Status
              </label>
              <select
                id="status"
                name="status"
                value={data.status}
                className="w-full rounded border-2 border-blue-600 px-3 py-2.5 text-sm text-blue-700 bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 transition-all cursor-pointer font-medium dark:bg-slate-800 dark:text-blue-200"
                onChange={handleChange("status")}
              >
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
              <div className="mt-2 text-[11px] text-rose-600">
                {errors.status || ""}
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TicketForm;
