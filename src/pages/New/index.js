import React, { useState, useContext } from 'react';
import { SafeAreaView, Keyboard, TouchableWithoutFeedback, View, StyleSheet, Alert } from 'react-native';

// importar o contexto de auth
import { AuthContext } from '../../contexts/auth';

// importando o firebase
import { ref, set, get, push, update } from 'firebase/database';
import { auth, database } from '../../services/firebaseConnection';

// importando os componentes
import Header from '../../components/Header';
import DropDownPicker from 'react-native-dropdown-picker';

// importando os estilos
import { BackGround, Input, SubmitButton, SubmitText, Tittle } from './styles';

// importando componentes de navegação
import { useNavigation } from '@react-navigation/native';

// importando a date-fns para trabalhar com datas
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function New() {

    // instanciando a navegação
    const navigation = useNavigation();

    // instancia do contexto de user(auth)
    const { user } = useContext(AuthContext);
    const uid = user.uid; // pegando uid para facilitar

    // state dos inputs
    let [valor, setValor] = useState('');
    const [tipo, setTipo] = useState(null);

    // states necessários para o dropdown
    const [items, setItems] = useState([
        { label: 'Receita', value: 'receita' },
        { label: 'Despesa', value: 'despesa' },
    ]);
    const [open, setOpen] = useState(false);

    async function handleRegister() {

        if (isNaN(parseFloat(valor)) || tipo === null) {
            alert('preencha os campos corretamente.');
            return;
        }

        if (valor.includes(',')) {
            valor = valor.replace(',', '.');
        }

        Alert.alert('Novo Registro', 'Realmente deseja adicionar novo registro?', [

            {
                text: 'Cancelar',
                style: 'cancel',
                onPress: () => {
                    Keyboard.dismiss();
                    setValor('');
                    setTipo(null);
                    return;
                }
            },

            {
                text: 'Adionar Registro',
                style: 'default',
                onPress: async () => {

                    // pegar o nó de referencia
                    const refUserHistorico = ref(database, `users/${uid}/historico_de_movimentacoes`);

                    // adiciona novo registro no nó acima
                    try {

                        const refNovoRegistro = push(refUserHistorico); // pegando novo nó de registro com a key aleatória
                        await set(refNovoRegistro, {
                            tipo: tipo,
                            valor: parseFloat(valor),
                            date: format(new Date(), 'dd/MM/yyyy', { locale: ptBR })
                        });

                        console.log('Registro adicionado com sucesso:', refNovoRegistro.key);

                        // chamar a função de atualizar saldo.
                        handleUpdateSaldo(parseFloat(valor), tipo);

                        // tratamento de campos
                        Keyboard.dismiss();
                        setValor('');
                        setTipo(null);

                        // navegando para a home
                        navigation.navigate('Home');


                    }

                    catch (error) {
                        console.log('erro ao adicionar novo valor no banco de dados: ', error);
                    }
                } // arrow function do botao confirmar
            }

        ]) // final do alert.alert


    } // handleRegister

    async function handleUpdateSaldo(valor, tipo) {

        const refUserSaldo = ref(database, `users/${uid}/saldo`); // referencia do nó do saldo

        // pegar saldo neste momento
        try {
            const snapshot = await get(refUserSaldo);
            const valorSaldo = snapshot.val() || 0;

            // calculo novo saldo
            const novoSaldo = tipo === 'receita'
                ? valorSaldo + valor
                : valorSaldo - valor;

            // atualizar saldo
            try {
                await set(refUserSaldo, novoSaldo)
                console.log('saldo atualizado com sucesso, novo saldo: ', novoSaldo);
            }
            catch (error) {
                console.log('erro ao atualizar saldo: ', error);
            }

        }
        catch (error) {
            console.log('erro ao obter o saldo para realizar o update');
        }

    }


    return (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()} accessible={false}>
            <BackGround>
                <Header />
                <SafeAreaView style={{ alignItems: 'center' }}>

                    <Tittle>Novo Registro</Tittle>

                    <Input
                        placeholder='Digite um valor'
                        placeholderTextColor={'#fff'}
                        keyboardType='numeric'
                        value={valor}
                        onChangeText={(value) => setValor(value)}

                    />

                    <View>
                        <DropDownPicker
                            items={items}
                            open={open}
                            setOpen={setOpen}
                            value={tipo}
                            setValue={setTipo}
                            setItems={setItems}
                            placeholder="Selecione um tipo"
                            style={styles.dropdown}
                            dropDownContainerStyle={styles.dropDownContainer}
                            placeholderStyle={{ fontSize: 16 }}
                            textStyle={{ fontSize: 16 }}
                            arrowIconStyle={{ tintColor: '#00b94a' }}
                            listItemLabelStyle={{ color: '#fff' }}

                        />
                    </View>

                    <SubmitButton onPress={() => handleRegister()}>
                        <SubmitText>Registrar</SubmitText>
                    </SubmitButton>

                </SafeAreaView>
            </BackGround>
        </TouchableWithoutFeedback>

    );
}


const styles = StyleSheet.create({
    dropdown: {
        borderColor: 'rgba(255,255,255, 0.8)',
        backgroundColor: 'rgba(255,255,255, 0.8)',
        marginBottom: 20,
        width: '90%',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 5,

    },
    dropDownContainer: {
        backgroundColor: '#00b94a',
        width: '90%',
        marginTop: 10
    }
});