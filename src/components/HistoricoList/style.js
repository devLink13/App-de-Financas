import styled from "styled-components/native";

export const Container = styled.View`
margin-top: 5px;
padding: 10px;
background-color: rgba(0,0,0,0.05);
border-radius: 8px;
margin-left: 4px;
margin-right: 4px;
`;

export const Tipo = styled.View`
flex-direction: row;
`;

export const IconView = styled.View`
flex-direction: row;
background-color: ${({color}) => color};
padding-top: 5px;
padding-bottom: 3px;
padding-left: 8px;
padding-right: 8px;
border-radius: 3px;
`;

export const TipoText = styled.Text`
color: #fff;
font-size: 16px;
font-style: italic;
padding-left: 5px;
padding-right: 5px;
`;

export const ValorText = styled.Text`
margin-top: 5px;
font-size: 22px;
font-weight: 700;
`;


