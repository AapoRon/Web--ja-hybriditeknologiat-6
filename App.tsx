import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import {
  CameraView,
  useCameraPermissions,
  type BarcodeScanningResult,
  type BarcodeType,
} from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [barcode, setBarcode] = useState<string | null>(null);

  const barcodeTypes: BarcodeType[] = ["ean13", "ean8"];

  if (!permission) return <View style={{ flex: 1 }} />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Tarvitaan kameran lupa.</Text>
        <Button title="Anna lupa" onPress={requestPermission} />
      </View>
    );
  }

  const onBarcodeScanned = (result: BarcodeScanningResult) => {
    if (scanned) return;
    setScanned(true);
    setBarcode(result.data);
  };

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={{ flex: 1 }}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes }}
        onBarcodeScanned={scanned ? undefined : onBarcodeScanned}
      />

      <View style={styles.overlay}>
        <Text style={{ color: "white" }}>
          {barcode ? `Barcode: ${barcode}` : "Skannaa EAN…"}
        </Text>

        {scanned && (
          <Button
            title="SCAN AGAIN"
            onPress={() => {
              setScanned(false);
              setBarcode(null);
            }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 12,
    borderRadius: 12,
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
});
