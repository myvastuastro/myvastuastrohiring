// SplashScreen.tsx
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  ActivityIndicator,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "./utils/types";

type SplashScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Splash"
>;

type Props = {
  navigation: SplashScreenNavigationProp;
};

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
  <ImageBackground
  source={require("./assets/bg.png")}
  style={styles.container}
  resizeMode="cover"   // ✅ correct way
>
  <LinearGradient
    colors={["rgba(255,255,255,0.5)", "rgba(240,240,255,0.5)"]}
    style={styles.overlay}
  >
    <View style={styles.center}>
      <Image
        source={require("./assets/logo/logo.png")}
        style={styles.logo}
      />
      <Text style={styles.title}>MyVastuAstro Hiring</Text>
      <ActivityIndicator size="large" color="#4a3fc5" style={styles.loader} />
    </View>
  </LinearGradient>
</ImageBackground>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
     width: "100%",
  height: "100%",
  },
  overlay: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 150,
    height: 150,
    resizeMode: "contain",
  },
  title: {
    marginTop: 20,
    fontSize: 26,
    fontWeight: "700",
    color: "#4a3fc5",
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.1)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  loader: {
    marginTop: 25,
  },
});
