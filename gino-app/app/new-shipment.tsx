import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  primary: "#0055FF",
  background: "#FFFFFF",
  text: "#000000",
  textSecondary: "#666666",
  border: "#E0E0E0",
  inputBackground: "#F9F9F9",
  surfaceBlue: "#F0F8FF",
  danger: "#FFEBEE",
  dangerIcon: "#FF3B30",
};

export default function NewShipmentScreen() {
  const router = useRouter();
  const [destination, setDestination] = useState("Anguilla");
  const [shippingMethod, setShippingMethod] = useState("Via Ocean");
  const [shipmentName, setShipmentName] = useState("Cyber Monday Items");
  const [description, setDescription] = useState("Electronics");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New shipment</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.closeButton}
        >
          <Ionicons name="close" size={20} color={COLORS.dangerIcon} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Step 1 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>1</Text>
              </View>
              <Text style={styles.stepTitle}>Enter shipment details</Text>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>NAME YOUR SHIPMENT</Text>
              <TextInput
                style={styles.input}
                value={shipmentName}
                onChangeText={setShipmentName}
                placeholder="e.g. Summer Clothes"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>SHIPMENT DESCRIPTION</Text>
              <TextInput
                style={styles.input}
                value={description}
                onChangeText={setDescription}
                placeholder="e.g. T-shirts and shorts"
              />
            </View>
          </View>

          {/* Step 2 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>2</Text>
              </View>
              <Text style={styles.stepTitle}>
                Where is this shipment going?
              </Text>
            </View>

            <View style={styles.card}>
              <View style={styles.shipsmartBanner}>
                {/* Logo Approximation */}
                <View style={styles.logoContainer}>
                  <View style={styles.logoGrid}>
                    <Image
                      source={require("@/assets/images/shipsmart-logo.png")}
                      style={styles.logo}
                    />
                  </View>
                </View>
                <View style={styles.bannerTextContainer}>
                  <Text style={styles.bannerTitle}>Ship with Shipsmart</Text>
                  <Text style={styles.bannerSubtitle}>
                    SHIP DIRECTLY TO YOUR ISLAND
                  </Text>
                </View>
              </View>

              <View style={styles.divider} />

              <Text style={styles.sectionLabel}>Select a destination</Text>

              <DestinationOption
                label="Anguilla"
                flag={require("@/assets/images/ai.png")}
                selected={destination === "Anguilla"}
                onSelect={() => setDestination("Anguilla")}
              />
              <DestinationOption
                label="Dominica"
                flag={require("@/assets/images/dm.png")}
                selected={destination === "Dominica"}
                onSelect={() => setDestination("Dominica")}
              />
              <DestinationOption
                label="St. Lucia"
                flag={require("@/assets/images/lc.png")}
                selected={destination === "St. Lucia"}
                onSelect={() => setDestination("St. Lucia")}
              />

              <View style={[styles.divider, { marginVertical: 16 }]} />

              <Text style={styles.sectionLabel}>How do you want to ship?</Text>

              <ShippingMethodOption
                label="Via Ocean"
                icon="boat-outline"
                selected={shippingMethod === "Via Ocean"}
                onSelect={() => setShippingMethod("Via Ocean")}
              />
              <ShippingMethodOption
                label="Via Air"
                icon="airplane-outline"
                selected={shippingMethod === "Via Air"}
                onSelect={() => setShippingMethod("Via Air")}
              />
            </View>
          </View>

          {/* Step 3 */}
          <View style={styles.stepContainer}>
            <View style={styles.stepHeader}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>3</Text>
              </View>
              <Text style={styles.stepTitle}>Select delivery address</Text>
            </View>

            <TouchableOpacity style={styles.addressDropdown}>
              <View>
                <Text style={[styles.inputLabel, { marginBottom: 4 }]}>
                  My addresses
                </Text>
                <Text style={styles.placeholderText}>
                  Tap to select an address
                </Text>
              </View>
              <Ionicons name="chevron-down" size={20} color="#000" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.addAddressButton}>
              <Ionicons
                name="add-circle-outline"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.addAddressText}>ADD NEW ADDRESS</Text>
            </TouchableOpacity>
          </View>

          {/* Spacer for saved button */}
          <View style={{ height: 100 }} />
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save shipment</Text>
          <Ionicons name="chevron-forward" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function DestinationOption({
  label,
  flag,
  selected,
  onSelect,
}: {
  label: string;
  flag: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <TouchableOpacity onPress={onSelect} style={styles.optionRow}>
      <View style={styles.rowLeft}>
        <View
          style={[styles.radioOuter, selected && styles.radioOuterSelected]}
        >
          {selected && <Ionicons name="checkmark" size={14} color="#FFF" />}
        </View>
        <Text style={styles.optionLabel}>{label}</Text>
      </View>
      <Image source={flag} style={styles.flag} />
    </TouchableOpacity>
  );
}

function ShippingMethodOption({
  label,
  icon,
  selected,
  onSelect,
}: {
  label: string;
  icon: any;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <TouchableOpacity onPress={onSelect} style={styles.optionRow}>
      <View style={styles.rowLeft}>
        <View
          style={[styles.radioOuter, selected && styles.radioOuterSelected]}
        >
          {selected && <Ionicons name="checkmark" size={14} color="#FFF" />}
        </View>
        <Text style={styles.optionLabel}>{label}</Text>
      </View>
      <View style={styles.iconCircle}>
        <Ionicons name={icon} size={18} color="#000" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.danger,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  stepContainer: {
    marginBottom: 32,
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  stepNumberBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E6F0FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  stepNumberText: {
    color: COLORS.primary,
    fontWeight: "600",
    fontSize: 16,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
  inputContainer: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputLabel: {
    fontSize: 10,
    color: "#666",
    fontWeight: "600",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  input: {
    fontSize: 16,
    color: COLORS.text,
    padding: 0,
  },
  card: {
    backgroundColor: COLORS.surfaceBlue,
    borderRadius: 8,
    padding: 16,
  },
  shipsmartBanner: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  logoContainer: {
    width: 40,
    height: 40,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  logoGrid: {
    width: 32,
    height: 32,
    flexWrap: "wrap",
    flexDirection: "row",
  },
  logo: {
    width: 32,
    height: 32,
  },
  logoSquare: {
    width: 16,
    height: 16,
  },
  bannerTextContainer: {
    justifyContent: "center",
  },
  bannerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  bannerSubtitle: {
    fontSize: 10,
    color: "#666",
    fontWeight: "500",
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: "#D0D0D0",
    marginHorizontal: -16,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
    marginBottom: 12,
    marginTop: 16,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioOuter: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#666",
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  radioOuterSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
    borderWidth: 0,
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFF",
  },
  optionLabel: {
    fontSize: 16,
    color: COLORS.text,
  },
  flag: {
    width: 35,
    height: 27,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#999",
    alignItems: "center",
    justifyContent: "center",
  },
  addressDropdown: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  placeholderText: {
    fontSize: 14,
    color: "#666",
  },
  addAddressButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  addAddressText: {
    color: COLORS.primary,
    fontWeight: "600",
    fontSize: 12,
    marginLeft: 8,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.background,
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  saveButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 4,
  },
});
