import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Signin from '../pages/Signin';
import SignUp from '../pages/SignUp';

const AuthStack = createStackNavigator();


function AuthRoutes() {
    return (
        <AuthStack.Navigator>
            <AuthStack.Screen name={'Signin'} component={Signin} options={{ headerShown: false }} />
            <AuthStack.Screen name={'Signup'} component={SignUp} 
            options={{
                headerStyle : {
                    backgroundColor: '#131313',
                    borderBottomWidth: 1,
                    borderBottomColor: '#00b94a'
                },
                headerTintColor: '#fff',
                headerBackTitle: false,
                headerTitle: 'Voltar',
                headerTitleAlign: 'left' 
            }} 
            />
        </AuthStack.Navigator>
    );
}

export default AuthRoutes;