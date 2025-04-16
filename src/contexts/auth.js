import React, { createContext, useState, useEffect } from "react";

// Importações do firebase
import { auth, database } from '../services/firebaseConnection';
import { ref, set, get } from 'firebase/database'; // funções do database do firebase
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth'; // funções de auth do firebase (opção de email e senha)

// Importações do AssyncStorage
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext({});

function AuthProvider({ children }) {

    // states
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // useEffect para verificar se possui usuário no asyncStorage
    useEffect(() => {

        async function loadUser() {
            try {
                const storageUser = await AsyncStorage.getItem('Auth_user');

                if (storageUser) {
                    setUser(JSON.parse(storageUser));
                }
            }
            catch (error) {
                console.log('erro ao carregar usuário: ', error);
            }
        }

        loadUser(); // chamando a função de verificação de usuário na memória

        setTimeout(() => { // espera dois segundos para carregar tudo
            setLoading(false);
        }, 300);

    }, []);

    // cadastrar usuário
    async function signUp(email, password, nome) {

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password, nome); // cria um usuário
            const userUid = userCredential.user.uid; // pegar a uid de usuário criado

            const refUser = ref(database, `users/${userUid}`); // pega o nó do novo user
            await set(refUser, { // seta os valores iniciais ao nó gerado
                nome: nome,
                saldo: 0
            });

            const data = {
                nome: nome,
                uid: userUid,
                email: userCredential.user.email
            };

            setUser(data);
            storageUser(JSON.stringify(data)); // armazena o user no asyncStorage

            console.log('usuario criado com sucesso: ', data);
        }
        catch (error) {
            console.log('Erro ao cadastrar novo usuário: ', error);
        }
    }

    // logar usuário
    async function login(email, password) {

        try {

            const userSignedCredential = await signInWithEmailAndPassword(auth, email, password); // tentativa de login do usuario
            const userSignedUid = userSignedCredential.user.uid; // pegando o UID do usuário logado

            const refSignedUser = ref(database, `users/${userSignedUid}`);

            const userSnapshot = await get(refSignedUser); // faz um snpashot dos dados do nó deste user

            if (userSnapshot.exists()) {

                const userData = userSnapshot.val();

                const data = {
                    nome: userData.nome,
                    email: userSignedCredential.user.email,
                    uid: userSignedUid
                }

                setUser(data); // atualiza a state
                storageUser(JSON.stringify(data)); // armazena o user no asyncStorage
                console.log('usuario logado com sucesso: ', data);
            }
            else {
                console.log('Nenhum dado encontrado para este user.');
            }

        }
        catch (error) {
            console.log('Ocorreu um erro ao logar o usuario: ', error);
        }
    }

    // gravar usuário no asyncstorage
    async function storageUser(data) {
        try {
            await AsyncStorage.setItem('Auth_user', data);
        }
        catch (error) {
            console.log('erro ao armazenar user no asyncStorage: ', error);
        }

    }

    // deslogar usuario
    async function logoff() {
        try {
            await signOut(auth);
            await AsyncStorage.removeItem('Auth_user');

            setUser(null);
        }
        catch (error) {
            console.log('erro ao deslogar o usuário: ', error);
        }
    }


    return (
        <AuthContext.Provider value={{ signed: !!user, user, signUp, login, loading, logoff }} >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;