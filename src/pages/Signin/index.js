import React, { useState, useContext } from 'react';
import { Platform } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import {
    BackGround, Container, Logo, AreaInput, Input, SubmitButton, SubmitText,
    Link, LinkText
} from './styles';

import { AuthContext } from '../../contexts/auth'; // importando o contexto

export default function Signin() {

    const navigation = useNavigation();
    const { login } = useContext(AuthContext);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleLogin() { // faz login usando a função provida pelo contexto
        login(email, password);
    }

    return (
        <BackGround>
            <Container
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                enabled={true}
            >
                <Logo
                    source={require('../../assets/Logo.png')}
                />

                <AreaInput>
                    <Input
                        placeholder='Email'
                        autoCapitalize='none'
                        value={email}
                        onChangeText={(value) => setEmail(value)}
                        autoCorrect={false}
                    />
                </AreaInput>

                <AreaInput>
                    <Input
                        placeholder='Senha'
                        secureTextEntry={true}
                        value={password}
                        onChangeText={(value) => setPassword(value)}
                        autoCorrect={false}

                    />
                </AreaInput>

                <SubmitButton
                    onPress={handleLogin}
                >
                    <SubmitText>Entrar</SubmitText>
                </SubmitButton>

                <Link onPress={() => navigation.navigate('Signup')}>
                    <LinkText>Criar uma conta!</LinkText>
                </Link>

            </Container>
        </BackGround>
    );
}