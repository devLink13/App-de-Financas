import React from 'react';

// importar a navegação
import { useNavigation } from '@react-navigation/native';

// importando os icons
import IonIcons from '@expo/vector-icons/Ionicons';

//importando os estilos
import { Container, ButtonMenu } from './styles';

export default function Header() {

    const navigation = useNavigation();

    return (
        <Container>
            <ButtonMenu onPress={() => { navigation.toggleDrawer() }} >
                <IonIcons name='menu' color={'#fff'} size={30} />
            </ButtonMenu>
        </Container>
    );
}