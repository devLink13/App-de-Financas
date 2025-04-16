import React, { useContext } from 'react';

// importando o contexto
import { AuthContext } from '../../contexts/auth';

// importando o use navigation
import { useNavigation } from '@react-navigation/native';

// importando componentes
import Header from '../../components/Header';

import {
    Container, BoxUser, UserImage, UserName, BoxButton, ButtonRegister,
    TextButton, ButtonLogOff, BoxImage
} from './styles';

export default function Profile() {

    // instanciando o contexto
    const { logoff, user } = useContext(AuthContext);

    // instanciando a navegação
    const navigation = useNavigation();

    return (
        <Container>
            <Header />
            <BoxUser>
                <BoxImage>
                    <UserImage
                        source={require('../../assets/foto_perfil.jpg')}
                    />
                </BoxImage>

                <UserName>
                    {user.nome}
                </UserName>
            </BoxUser>

            <BoxButton>
                <ButtonRegister onPress={() => navigation.navigate('Cadastrar')}>
                    <TextButton>Registrar Gasto</TextButton>
                </ButtonRegister>

                <ButtonLogOff onPress={() => { logoff() }}>
                    <TextButton>Sair</TextButton>
                </ButtonLogOff>

            </BoxButton>
        </Container>
    );
}

