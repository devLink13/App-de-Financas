import styled from "styled-components/native";

export const BackGround = styled.SafeAreaView`
flex: 1;
background-color: #131313;
`;

export const Input = styled.TextInput.attrs({
    placeholderTextColor: '#222'
})`
border-width: 1px;
height: 50px;
width: 90%;
border-color: rgba(255,255,255, 0.8);
border-radius: 5px;
margin-bottom: 20px;
padding-left: 10px;
background-color: rgba(255,255,255, 0.8);
font-size: 16px;
`;

export const SubmitButton = styled.TouchableOpacity`
background-color: #00b94a;
width: 90%;
justify-content: center;
align-items: center;
height: 50px;
border-radius: 5px;
`;

export const SubmitText = styled.Text`
color: #fff;
font-size: 20px;
font-weight: 600;
`;

export const Tittle = styled.Text`
color: #fff;
font-size: 30px;
font-weight: 600;
margin-bottom: 35px;
color: #00b94a;
`;
