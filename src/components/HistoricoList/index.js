import React from 'react';

// importando os estilos
import { Container, Tipo, IconView, TipoText, ValorText } from './style';

// importar os icones
import Icon from '@expo/vector-icons/Ionicons';

export default function HistoricoList({ data }) {

    const arrowName = data.tipo === 'receita' ? 'arrow-up' : 'arrow-down';
    const arrowColor = data.tipo === 'receita' ? '#049301' : '#f12';

    return (
        <Container>
            <Tipo>
                <IconView color={arrowColor}>
                    <Icon name={arrowName} color={'#fff'} size={20} />
                    <TipoText>{data.tipo}</TipoText>
                </IconView>
            </Tipo>
            <ValorText>
                R$ {(data.valor).toFixed(2)}
            </ValorText>
        </Container>
    );
}