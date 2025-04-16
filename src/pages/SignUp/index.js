import React, { useState, useContext } from 'react';
import { Platform } from 'react-native';

import {
    BackGround, Container, Logo, AreaInput, Input, SubmitButton, SubmitText,
    Link, LinkText
} from './styles';

import { AuthContext } from '../../contexts/auth'; // importando o contexto


export default function Sigin() {

    const { signUp } = useContext(AuthContext);

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleSignUp() {
        signUp(email, password, nome);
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
                        placeholder='Nome'
                        value={nome}
                        onChangeText={(value) => setNome(value)}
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
                    onPress={handleSignUp}
                >
                    <SubmitText>Cadastrar</SubmitText>
                </SubmitButton>

            </Container>
        </BackGround>
    );
}