import styled from 'styled-components';

export const BoxImage = styled.View`
align-items: center;
justify-content: center ;
margin-top: 100px;
`;

export const Container = styled.SafeAreaView`
flex: 1;
background-color: #131313;
align-items: center;
`;

export const BoxUser = styled.View``;


export const UserImage = styled.Image`
height: 150px;
width: 150px;
border-radius: 75px;

`;

export const UserName = styled.Text`
color: #fff;
font-size: 30px;
margin-top: 15px;
text-align: center;
`;

export const BoxButton = styled.View`
justify-content: center;
align-items: center;
width: 100%;
`;

export const ButtonRegister = styled.TouchableOpacity`
background-color: #00b94a;
width: 90%;
justify-content: center;
align-items: center;
margin-top: 20px;
border-radius: 7px;
`;

export const TextButton = styled.Text`
font-size: 18px;
color: #fff;
padding: 10px;
font-weight: 500;
`;

export const ButtonLogOff = styled.TouchableOpacity`
background-color:rgb(177, 11, 11);
width: 90%;
justify-content: center;
align-items: center;
margin-top: 10px;;
border-radius: 7px;
`;

