import React, { useEffect } from "react";
import { useState } from "react";

// Hook customizado para gerenciar o tema da aplicação.
// Ele decide se o app deve usar tema claro ou escuro, salva a preferência
// e aplica a classe `dark` no elemento HTML raiz.
export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    // Em ambientes fora do navegador (SSR / testes), considera claro.
    if (typeof window === "undefined") {
      return "light";
    }

    // Lê o tema salvo no localStorage, se existir.
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === "dark" || storedTheme === "light") {
      return storedTheme;
    }

    // Se não houver preferência salva, usa a preferência do sistema.
    return window.matchMedia?.("(prefers-color-scheme: dark)")?.matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    const html = document.documentElement;

    // Aplica a classe `dark` no elemento raiz do HTML quando o tema for escuro.
    // Tailwind usa essa classe para ativar estilos `dark:*`.
    html.classList.toggle("dark", theme === "dark");

    // Salva a preferência atual do tema no localStorage.
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Alterna entre temas claro e escuro.
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return { theme, toggleTheme };
};