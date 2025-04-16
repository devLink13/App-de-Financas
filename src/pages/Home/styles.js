import styled from "styled-components/native";

export const BackGround = styled.SafeAreaView`
flex: 1;
background-color: #131313;
`;

export const Container = styled.View`
margin-left: 30px;
margin-bottom: 25px;
`;

export const Nome = styled.Text`
font-size: 20px;
font-style: italic;
color: #fff;
`;

export const Saldo = styled.Text`
font-size: 30px;
margin-top: 5px;
color: #fff;
font-weight: bold;
`;

export const Tittle = styled.Text`
margin-left: 30px;
color: #00b94a;
font-size: 14px;
margin-bottom: 5px;
`;

export const List = styled.FlatList.attrs({
    marginHorizontal: 15
})`
padding-top: 15px;
background-color: #fff;
border-radius: 8px;
margin-left: 20px;
margin-right: 20px;
`;

export const BoxList = styled.View`
flex: 1;
margin-bottom: 30px;

`;
