import React, { createContext, useContext, useState, useEffect } from 'react';
import { Location, User } from '../types';

interface PoliticalHierarchyContextType {
  currentUser: User | null;
  userLocation: Location | null;
  hierarchyData: {
    representatives: any[];
    wardLeaders: any[];
    lgaOfficials: any[];
    stateOfficials: any[];
    nationalOfficials: any[];
  };
  updateUserLocation: (location: Location) => void;
  getTargetedContent: (contentScope: any) => boolean;
  getMembersInScope: (scope: string, location?: string) => Promise<User[]>;
}

const PoliticalHierarchyContext = createContext<PoliticalHierarchyContextType | undefined>(undefined);

export const usePoliticalHierarchy = () => {
  const context = useContext(PoliticalHierarchyContext);
  if (!context) {
    throw new Error('usePoliticalHierarchy must be used within a PoliticalHierarchyProvider');
  }
  return context;
};

// Mock data for demonstration
const mockUser: User = {
  id: '12345',
  firstName: 'Adebayo',
  lastName: 'Johnson',
  email: 'adebayo.johnson@email.com',
  phoneNumber: '+234 801 234 5678',
  membershipId: 'APC-LG-001234',
  isVerified: true,
  joinDate: new Date('2021-03-15'),
  location: {
    country: 'Nigeria',
    state: 'Lagos',
    lga: 'Ikeja',
    ward: 'Ward 01 - Ikeja North',
    pollingUnit: 'PU 023',
    coordinates: {
      latitude: 6.5244,
      longitude: 3.3792
    }
  },
  role: 'ward_executive',
  engagementScore: 875,
  achievements: []
};

const mockHierarchyData = {
  representatives: [
    {
      id: 'rep1',
      name: 'Hon. Babajide Sanwo-Olu',
      position: 'Governor',
      level: 'state',
      constituency: 'Lagos State',
      party: 'APC',
      contactInfo: {
        email: 'governor@lagosstate.gov.ng',
        phone: '+234 900 000 0000'
      }
    },
    {
      id: 'rep2',  
      name: 'Sen. Oluremi Tinubu',
      position: 'Senator',
      level: 'federal',
      constituency: 'Lagos Central',
      party: 'APC',
      contactInfo: {
        email: 'senator.tinubu@nass.gov.ng',
        phone: '+234 900 000 0001'
      }
    }
  ],
  wardLeaders: [
    {
      id: 'ward1',
      name: 'Alhaji Mustapha Abiola',
      position: 'Ward Chairman',
      ward: 'Ward 01 - Ikeja North',
      contactInfo: {
        phone: '+234 802 123 4567'
      }
    }
  ],
  lgaOfficials: [
    {
      id: 'lga1',
      name: 'Hon. Folashade Adesoye',
      position: 'LGA Chairman',
      lga: 'Ikeja',
      contactInfo: {
        phone: '+234 803 123 4567'
      }
    }
  ],
  stateOfficials: [
    {
      id: 'state1',
      name: 'Hon. Babajide Sanwo-Olu',
      position: 'Governor',
      state: 'Lagos',
      contactInfo: {
        email: 'governor@lagosstate.gov.ng'
      }
    }
  ],
  nationalOfficials: [
    {
      id: 'nat1',
      name: 'President Bola Ahmed Tinubu',
      position: 'President',
      contactInfo: {
        email: 'president@presidency.gov.ng'
      }
    }
  ]
};

export const PoliticalHierarchyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(mockUser);
  const [userLocation, setUserLocation] = useState<Location | null>(mockUser.location);
  const [hierarchyData, setHierarchyData] = useState(mockHierarchyData);

  const updateUserLocation = (location: Location) => {
    setUserLocation(location);
    // In a real app, this would also update the user's profile
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        location
      });
    }
  };

  const getTargetedContent = (contentScope: any): boolean => {
    if (!userLocation || !contentScope) return false;

    switch (contentScope.level) {
      case 'national':
        return true; // National content is for everyone
      case 'state':
        return contentScope.targetLocations 
          ? contentScope.targetLocations.includes(userLocation.state)
          : true;
      case 'lga':
        return contentScope.targetLocations 
          ? contentScope.targetLocations.includes(userLocation.lga)
          : true;
      case 'ward':
        return contentScope.targetLocations 
          ? contentScope.targetLocations.includes(userLocation.ward)
          : true;
      default:
        return false;
    }
  };

  const getMembersInScope = async (scope: string, location?: string): Promise<User[]> => {
    // Mock implementation - in real app would fetch from API
    return new Promise((resolve) => {
      setTimeout(() => {
        // Return mock members based on scope
        const mockMembers: User[] = Array.from({ length: 10 }, (_, index) => ({
          ...mockUser,
          id: `member_${index}`,
          firstName: `Member${index}`,
          lastName: `LastName${index}`,
          email: `member${index}@example.com`,
          membershipId: `APC-${location}-${index.toString().padStart(6, '0')}`,
        }));
        resolve(mockMembers);
      }, 1000);
    });
  };

  const value: PoliticalHierarchyContextType = {
    currentUser,
    userLocation,
    hierarchyData,
    updateUserLocation,
    getTargetedContent,
    getMembersInScope,
  };

  return (
    <PoliticalHierarchyContext.Provider value={value}>
      {children}
    </PoliticalHierarchyContext.Provider>
  );
};