import { createContext, ReactNode, useContext, useMemo, useState } from 'react'
import { LocationChoice, PRESET_LOCATIONS } from '../constants/config'

type AppContextValue = {
    selectedLocation: LocationChoice | null;
    setSelectedLocation: (Location: LocationChoice) => void;
    locations: LocationChoice[];
}

const AppContext = createContext<AppContextValue | undefined>(undefined)

export function AppProvider({children}: {children: ReactNode}) {
    const [selectedLocation, setSelectedLocation] = useState<LocationChoice | null>(PRESET_LOCATIONS[0])

    const value = useMemo<AppContextValue>(
        () => ({
            selectedLocation,
            setSelectedLocation,
            locations: PRESET_LOCATIONS
        }),
        [selectedLocation]
    );
    
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
    const context = useContext(AppContext)
    if(!context) {
        throw new Error('useAppContext must be used inside AppProvider')
    }
    return context;
}