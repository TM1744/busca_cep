import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }){
    const [historico, setHistorico] = useState([]);

    useEffect(() => {
        carregarHistorico();
    }, []);

    async function carregarHistorico() {
        try {
            const dados = await AsyncStorage.getItem('@historico_cep');
            if (dados) {
                setHistorico(JSON.parse(dados));
            }
        } catch (error) {
            console.log('Error ao carregar histórico', error);
        }
    }

    return false;
}

export function useApp() {
    return useContext(AppContext);
}