import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [recommendations, setRecommendations] = useState(null);
  const [quizData, setQuizData] = useState(null);

  return (
    <AppContext.Provider value={{ recommendations, setRecommendations, quizData, setQuizData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
