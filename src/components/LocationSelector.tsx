import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONTS, NIGERIAN_STATES, SAMPLE_LGAS } from '../constants';
import { Location } from '../types';

interface LocationSelectorProps {
  visible: boolean;
  onClose: () => void;
  onLocationSelect: (location: Location) => void;
  initialLocation?: Location;
}

export default function LocationSelector({ 
  visible, 
  onClose, 
  onLocationSelect, 
  initialLocation 
}: LocationSelectorProps) {
  const [step, setStep] = useState(0);
  const [selectedState, setSelectedState] = useState(initialLocation?.state || '');
  const [selectedLGA, setSelectedLGA] = useState(initialLocation?.lga || '');
  const [selectedWard, setSelectedWard] = useState(initialLocation?.ward || '');
  const [pollingUnit, setPollingUnit] = useState(initialLocation?.pollingUnit || '');
  const [searchQuery, setSearchQuery] = useState('');

  const steps = ['State', 'LGA', 'Ward', 'Polling Unit'];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    if (!selectedState || !selectedLGA || !selectedWard) {
      Alert.alert('Incomplete Selection', 'Please select State, LGA, and Ward');
      return;
    }

    const location: Location = {
      country: 'Nigeria',
      state: selectedState,
      lga: selectedLGA,
      ward: selectedWard,
      pollingUnit: pollingUnit || undefined,
    };

    onLocationSelect(location);
    onClose();
  };

  const getStepData = () => {
    switch (step) {
      case 0:
        return NIGERIAN_STATES.filter(state => 
          state.toLowerCase().includes(searchQuery.toLowerCase())
        );
      case 1:
        return SAMPLE_LGAS[selectedState as keyof typeof SAMPLE_LGAS] || [];
      case 2:
        // Mock ward data - in real app would fetch from API
        return Array.from({ length: 15 }, (_, index) => 
          `Ward ${(index + 1).toString().padStart(2, '0')} - ${selectedLGA} ${String.fromCharCode(65 + index)}`
        );
      case 3:
        // Mock polling units - in real app would fetch from API
        return Array.from({ length: 20 }, (_, index) => 
          `PU ${(index + 1).toString().padStart(3, '0')}`
        );
      default:
        return [];
    }
  };

  const handleSelection = (item: string) => {
    switch (step) {
      case 0:
        setSelectedState(item);
        setSelectedLGA('');
        setSelectedWard('');
        setPollingUnit('');
        break;
      case 1:
        setSelectedLGA(item);
        setSelectedWard('');
        setPollingUnit('');
        break;
      case 2:
        setSelectedWard(item);
        setPollingUnit('');
        break;
      case 3:
        setPollingUnit(item);
        break;
    }
    
    if (step < 3) {
      handleNext();
    }
  };

  const getCurrentSelection = () => {
    switch (step) {
      case 0: return selectedState;
      case 1: return selectedLGA;
      case 2: return selectedWard;
      case 3: return pollingUnit;
      default: return '';
    }
  };

  const canProceed = () => {
    switch (step) {
      case 0: return selectedState !== '';
      case 1: return selectedLGA !== '';
      case 2: return selectedWard !== '';
      case 3: return true; // Polling unit is optional
      default: return false;
    }
  };

  useEffect(() => {
    if (visible) {
      setSearchQuery('');
    }
  }, [visible, step]);

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Ionicons name="close" size={24} color={COLORS.text} />
            </TouchableOpacity>
            <Text style={styles.title}>Select Your Location</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            {steps.map((stepName, index) => (
              <View key={index} style={styles.progressStep}>
                <View style={[
                  styles.progressDot,
                  index <= step && styles.progressDotActive,
                  index < step && styles.progressDotCompleted
                ]}>
                  {index < step ? (
                    <Ionicons name="checkmark" size={12} color={COLORS.background} />
                  ) : (
                    <Text style={styles.progressNumber}>{index + 1}</Text>
                  )}
                </View>
                <Text style={[
                  styles.progressLabel,
                  index === step && styles.progressLabelActive
                ]}>
                  {stepName}
                </Text>
              </View>
            ))}
          </View>

          {/* Current Selection Display */}
          <View style={styles.selectionDisplay}>
            <Text style={styles.selectionTitle}>Current Selection:</Text>
            <Text style={styles.selectionText}>
              {selectedState && `${selectedState}`}
              {selectedLGA && ` > ${selectedLGA}`}
              {selectedWard && ` > ${selectedWard}`}
              {pollingUnit && ` > ${pollingUnit}`}
            </Text>
          </View>

          {/* Search Bar */}
          {(step === 0 || step === 1) && (
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={16} color={COLORS.textSecondary} />
              <TextInput
                style={styles.searchInput}
                placeholder={`Search ${steps[step].toLowerCase()}...`}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor={COLORS.textSecondary}
              />
            </View>
          )}

          {/* Selection List */}
          <ScrollView style={styles.selectionList}>
            <Text style={styles.stepTitle}>
              Select {steps[step]}
              {step === 3 && ' (Optional)'}
            </Text>
            {getStepData().map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.selectionItem,
                  getCurrentSelection() === item && styles.selectedItem
                ]}
                onPress={() => handleSelection(item)}
              >
                <Text style={[
                  styles.selectionItemText,
                  getCurrentSelection() === item && styles.selectedItemText
                ]}>
                  {item}
                </Text>
                {getCurrentSelection() === item && (
                  <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Navigation Buttons */}
          <View style={styles.navigationButtons}>
            <TouchableOpacity
              style={[styles.navButton, styles.backButton]}
              onPress={step > 0 ? handleBack : onClose}
            >
              <Text style={styles.backButtonText}>
                {step > 0 ? 'Back' : 'Cancel'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.navButton,
                styles.nextButton,
                !canProceed() && styles.disabledButton
              ]}
              onPress={step === 3 ? handleComplete : handleNext}
              disabled={!canProceed() && step < 3}
            >
              <Text style={styles.nextButtonText}>
                {step === 3 ? 'Complete' : 'Next'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    width: '90%',
    maxHeight: '80%',
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },
  closeButton: {
    padding: SPACING.xs,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  placeholder: {
    width: 32,
  },
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
    paddingHorizontal: SPACING.sm,
  },
  progressStep: {
    alignItems: 'center',
    flex: 1,
  },
  progressDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.xs,
  },
  progressDotActive: {
    backgroundColor: COLORS.primary,
  },
  progressDotCompleted: {
    backgroundColor: COLORS.accent,
  },
  progressNumber: {
    fontSize: FONTS.sizes.sm,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  progressLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textLight,
    textAlign: 'center',
  },
  progressLabelActive: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  selectionDisplay: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },
  selectionTitle: {
    fontSize: FONTS.sizes.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  selectionText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    paddingLeft: SPACING.sm,
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
  selectionList: {
    flex: 1,
    marginBottom: SPACING.lg,
  },
  stepTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  selectionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: 12,
    marginBottom: SPACING.xs,
    backgroundColor: COLORS.surface,
  },
  selectedItem: {
    backgroundColor: COLORS.primaryLight + '20',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  selectionItemText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    flex: 1,
  },
  selectedItemText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  navButton: {
    flex: 1,
    padding: SPACING.lg,
    borderRadius: 12,
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: COLORS.surface,
    marginRight: SPACING.sm,
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    marginLeft: SPACING.sm,
  },
  disabledButton: {
    backgroundColor: COLORS.textLight,
  },
  backButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: '600',
    color: COLORS.text,
  },
  nextButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.background,
  },
});