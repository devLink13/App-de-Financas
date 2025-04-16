import React, { useContext, useState, useEffect } from 'react';

// importando os estilos
import { BackGround, Container, Nome, Saldo, Tittle, List, BoxList } from './styles';

// importando os componentes
import Header from '../../components/Header';
import HistoricoList from '../../components/HistoricoList';

// importando os contextos
import { AuthContext } from '../../contexts/auth';


// importando o firebase
import { ref, onValue, orderByChild, query, equalTo, limitToLast } from 'firebase/database';
import { database } from '../../services/firebaseConnection';
import { format } from 'date-fns';


export default function Home() {

    // instancia do contexto de auth
    const { user } = useContext(AuthContext); // pegando o contexto da auth
    const uid = user.uid; // pegando o uid para facilitar

    // state do historico de movimentações
    const [historico, setHistorico] = useState([]);

    // states da conta
    const [saldo, setSaldo] = useState('');

    useEffect(() => {

        async function getInfos() {

            // referencia para obter saldo
            const refUser = ref(database, `users/${uid}/saldo`);

            // referencia para obter historico de movimentacoes
            const refMovimentacoes = ref(database, `users/${uid}/historico_de_movimentacoes`);


            // obter saldo em tempo real
            try {
                onValue(refUser, (snapshot) => {
                    const valorSaldo = snapshot.val();
                    setSaldo(parseFloat(valorSaldo));
                });

            }
            catch (error) {
                console.log('erro ao obter as informacoes: ', error);
            }

            // obter as ultimas movimentacoes
            try {
                const filterQuery = query(refMovimentacoes,
                    orderByChild('date'),
                    equalTo(format(new Date, 'dd/MM/yyyy')),
                    limitToLast(5)
                )

                onValue(filterQuery, (snapshot) => {
                    const movimentacoes = [];

                    snapshot.forEach((childSnapshot) => {

                        movimentacoes.push({
                            key: childSnapshot.key,
                            date: childSnapshot.val().date,
                            tipo: childSnapshot.val().tipo,
                            valor: childSnapshot.val().valor
                        });
                    });

                    console.log(movimentacoes);
                    setHistorico(movimentacoes.reverse());
                })

            }
            catch (error) {
                console.log('erro ao obter as ultimas movimentacoes: ', error);
            }

        }

        getInfos(); // obtém as ultimas informações da conta


    }, []);

    return (
        /**
         * usar user?.nome é chamado de encadeamento opcional e foi introduzido no javascript moderno, ele garante que
         * a variavel seja acessada somente se ela existir, caso não existe ele garante que um erro não seja lançado,
         * e sim a exibição de um valor 'undefined'
         */
        <BackGround>
            <Header />

            <Container>
                <Nome>Bem vinda, {user?.nome}.</Nome>
                <Saldo>R$ {(saldo || 0).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.')} </Saldo>
            </Container>

            <Tittle>Ultimas Movimentações</Tittle>

            <BoxList>
                <List
                    data={historico}
                    key={item => item.key}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => <HistoricoList data={item} />}
                />
            </BoxList>


        </BackGround>
    );
}