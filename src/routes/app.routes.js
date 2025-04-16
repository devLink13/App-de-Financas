import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

// importação das pages
import Home from '../pages/Home';
import New from '../pages/New';
import Profile from '../pages/Profile';


const AppDrawer = createDrawerNavigator();


function AppRoutes() {
    return (
        <AppDrawer.Navigator
            screenOptions={{
                drawerStyle: {
                    backgroundColor: '#171717',
                    width: '70%'
                },
                drawerLabelStyle: {
                    fontWeight: 'bold',
                    fontFamily: 'Arial',
                    fontSize: 15
                },
                drawerActiveTintColor: '#fff',
                drawerActiveBackgroundColor: '#00b94a',
                drawerInactiveTintColor: '#000',
                drawerInactiveBackgroundColor: '#ddd',
                drawerItemStyle: {
                    marginBottom: 10,
                    borderRadius: 5
                }
            }}
        >
            <AppDrawer.Screen name={'Home'} component={Home} options={{ headerShown: false }} />
            <AppDrawer.Screen name={'Cadastrar'} component={New} options={{ headerShown: false }} />
            <AppDrawer.Screen name={'Perfil'} component={Profile} options={{ headerShown: false }} />

        </AppDrawer.Navigator>
    );
}

export default AppRoutes;