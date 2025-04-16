import React, { useContext } from 'react';
import { SafeAreaView, ActivityIndicator } from 'react-native';

import AuthRoutes from './auth.routes';
import AppRoutes from './app.routes';

import { AuthContext } from '../contexts/auth';

function Routes() {

    const { signed, loading } = useContext(AuthContext);

    if (loading) {
        return (
            <SafeAreaView style={{ backgroundColor: '#131313', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size={'large'} color={'#00b94a'} />
            </SafeAreaView>
        );
    }

    return (

        signed ? <AppRoutes /> : <AuthRoutes />
    );
}

export default Routes;