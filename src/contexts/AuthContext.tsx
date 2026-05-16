import { createContext, ReactNode, useContext, useMemo, useState, useCallback, useEffect } from 'react'
import { TokenResponse, UserResponse, getCurrentUser } from '../api/client';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
    user_id: string;
    name: string;
    email: string;
    role: string;
    location: string;
    created_at: string;
}

type AuthContextValue = {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    signIn: (tokenData: TokenResponse) => Promise<void>;
    signOut: () => Promise<void>;
    updateUser: (updates: Partial<User>) => void;
    refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({children}: {children: ReactNode}) {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            setIsLoading(true);
            try {
                console.log('[AuthContext] Loading user from storage...');
                const storedToken = await AsyncStorage.getItem('token');
                const storedUser = await AsyncStorage.getItem('user');

                console.log('[AuthContext] Stored token exists:', !!storedToken);
                console.log('[AuthContext] Stored user exists:', !!storedUser);

                if (storedToken && storedUser) {
                    const parsedUser = JSON.parse(storedUser);
                    console.log('[AuthContext] Loaded user:', parsedUser.email);
                    setToken(storedToken);
                    setUser(parsedUser);
                } else {
                    console.log('[AuthContext] No stored credentials found');
                    setToken(null);
                    setUser(null);
                }
            } catch (error) {
                console.log('[AuthContext] Failed to load user from storage:', error);
                setToken(null);
                setUser(null);
            } finally {
                setIsLoading(false);
                console.log('[AuthContext] Loading complete');
            }
        };
        loadUser();
    }, []);

    const signIn = useCallback(async (tokenData: TokenResponse) => {
        setIsLoading(true);
        try {
            setToken(tokenData.access_token);
            await AsyncStorage.setItem('token', tokenData.access_token);

            const userData: UserResponse = await getCurrentUser(tokenData.access_token);

            const userObj: User = {
                user_id: userData.user_id,
                name: userData.full_name,
                email: tokenData.user.email,
                role: userData.role,
                location: userData.location,
                created_at: userData.created_at,
            };
            setUser(userObj);
            await AsyncStorage.setItem('user', JSON.stringify(userObj));
        } catch (error) {
            console.error('Failed to fetch user data:', error);
            setToken(null);
            setUser(null);
            throw error;
        } finally {
            setIsLoading(false);
        }
    }, []);

    const refreshUser = useCallback(async () => {
        if (!token) return;

        setIsLoading(true);
        try {
            const userData: UserResponse = await getCurrentUser(token);
            const userObj: User = {
                user_id: userData.user_id,
                name: userData.full_name,
                email: user?.email || '',
                role: userData.role,
                location: userData.location,
                created_at: userData.created_at,
            };
            setUser(userObj);
            await AsyncStorage.setItem('user', JSON.stringify(userObj));
        } catch (error) {
            console.error('Failed to refresh user data:', error);
        } finally {
            setIsLoading(false);
        }
    }, [token, user?.email]);

    const updateUser = useCallback((updates: Partial<User>) => {
        if (!user) return;
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        AsyncStorage.setItem('user', JSON.stringify(updatedUser));
    }, [user]);

    const signOut = useCallback(async () => {
        try {
            setToken(null);
            setUser(null);
            await AsyncStorage.multiRemove([
                'token',
                'user',
                'activity_stats'
            ]);
        } catch (error) {
            console.error('Failed to clear storage during logout:', error);
        }
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            token,
            isLoading,
            signIn,
            signOut,
            updateUser,
            refreshUser,
        }),
        [user, token, isLoading, signIn, signOut, updateUser, refreshUser]
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext);
    if(!context) {
        throw new Error('useAuth must be used inside AuthProvider');
    }
    return context
}
