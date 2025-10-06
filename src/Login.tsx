// AstrotalkLogin.tsx
import React, { useState } from "react";
import {
  View,
  StyleSheet,
  Image,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import { TextInput, Button, Checkbox } from "react-native-paper";
import CountryPicker from "react-native-country-picker-modal";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";

const Login: React.FC = () => {
  const [countryCode, setCountryCode] = useState<string>("IN");
  const [callingCode, setCallingCode] = useState<string>("91");
  const [phone, setPhone] = useState<string>("");
  const [checked, setChecked] = useState<boolean>(true);

  const onSelect = (country: any) => {
    setCountryCode(country.cca2);
    setCallingCode(country.callingCode[0]);
  };

  const handleSendOtp = () => {
    if (!checked) {
      Alert.alert("Please agree to Terms and Conditions");
      return;
    }
    Alert.alert(`OTP sent to +${callingCode} ${phone}`);
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image
        source={require("./assets/logo/logo.png")}
        style={styles.logo}
      />

      {/* Title */}
      <Text style={styles.title}>MyVastuAstro Hiring</Text>

      {/* Phone Input */}
      <View style={styles.inputCard}>
        <View style={styles.phoneRow}>
          <CountryPicker
            countryCode={countryCode}
            withFlag
            withCallingCode
            withFilter
            onSelect={onSelect}
          />
          <Text style={styles.callingCode}>+{callingCode}</Text>
          <TextInput
            mode="flat"
            placeholder="Enter phone number"
            style={styles.phoneInput}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            underlineColor="transparent"
          />
        </View>
      </View>

      {/* Terms */}
      <View style={styles.checkboxRow}>
        <Checkbox
          status={checked ? "checked" : "unchecked"}
          onPress={() => setChecked(!checked)}
          color="#4a3fc5"
        />
        <Text style={styles.termsText}>
          I agree to the{" "}
          <Text style={styles.link}>Terms and Conditions</Text>
        </Text>
      </View>

      {/* Send OTP */}
      <Button
        mode="contained"
        style={styles.otpButton}
        contentStyle={{ paddingVertical: 6 }}
        onPress={handleSendOtp}
        labelStyle={{ fontSize: 16, fontWeight: "600" }}
      >
        SEND OTP
      </Button>

      {/* OR Divider */}
      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR</Text>
        <View style={styles.line} />
      </View>

      {/* Truecaller Button */}
      <TouchableOpacity style={styles.truecallerBtn}>
        <Icon name="phone" size={20} color="#0072ff" style={{ marginRight: 8 }} />
        <Text style={styles.truecallerText}>Login with Truecaller</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9fb",
    alignItems: "center",
    padding: 20,
  },
  logo: {
    width: 150,
    height: 150,
    marginTop: 30,
    resizeMode: "contain",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginVertical: 20,
    color: "#4a3fc5",
  },
  inputCard: {
    width: "100%",
    borderRadius: 12,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginVertical: 12,
    elevation: 2, // Android shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  callingCode: {
    marginHorizontal: 6,
    fontSize: 16,
    fontWeight: "500",
  },
  phoneInput: {
    flex: 1,
    backgroundColor: "transparent",
  },
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    width: "100%",
  },
  termsText: {
    flex: 1,
    fontSize: 14,
    color: "#444",
  },
  link: {
    color: "#4a3fc5",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  otpButton: {
    marginTop: 18,
    width: "100%",
    borderRadius: 10,
    backgroundColor: "#4a3fc5",
  },
  orRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
    width: "100%",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#ccc",
  },
  orText: {
    marginHorizontal: 10,
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  truecallerBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e9f2ff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#0072ff",
  },
  truecallerText: {
    color: "#0072ff",
    fontSize: 16,
    fontWeight: "600",
  },
});

// // AstrotalkLogin.tsx
// import React, { useState } from "react";
// import {
//   View,
//   StyleSheet,
//   Image,
//   Text,
//   TouchableOpacity,
//   Alert,
// } from "react-native";
// import { TextInput, Button, Checkbox } from "react-native-paper";
// import CountryPicker from "react-native-country-picker-modal";
// import Icon from "react-native-vector-icons";

// const Login: React.FC = () => {
//   const [countryCode, setCountryCode] = useState<string>("IN");
//   const [callingCode, setCallingCode] = useState<string>("91");
//   const [phone, setPhone] = useState<string>("");
//   const [checked, setChecked] = useState<boolean>(true);

//   const onSelect = (country: any) => {
//     setCountryCode(country.cca2);
//     setCallingCode(country.callingCode[0]);
//   };

//   const handleSendOtp = () => {
//     if (!checked) {
//       Alert.alert("Please agree to Terms and Conditions");
//       return;
//     }
//     Alert.alert(`OTP sent to +${callingCode} ${phone}`);
//   };

//   return (
//     <View style={styles.container}>
//       {/* Logo */}
//       <Image
//         source={require("./assets/logo/logo.png")}
//         style={styles.logo}
//       />

//       {/* Title */}
//       <Text style={styles.title}>Astrotalk Hiring</Text>

//       {/* Phone Input with Country Picker */}
//       <View style={styles.inputCard}>
//         <View style={styles.phoneRow}>
//           <CountryPicker
//             countryCode={countryCode}
//             withFlag
//             withCallingCode
//             withFilter
//             onSelect={onSelect}
//           />
//           <Text style={styles.callingCode}>+{callingCode}</Text>
//           <TextInput
//             mode="flat"
//             placeholder="Enter phone number"
//             style={styles.phoneInput}
//             value={phone}
//             onChangeText={setPhone}
//             keyboardType="phone-pad"
//             underlineColor="transparent"
//           />
//         </View>
//       </View>

//       {/* Terms Checkbox */}
//       <View style={styles.checkboxRow}>
//         <Checkbox
//           status={checked ? "checked" : "unchecked"}
//           onPress={() => setChecked(!checked)}
//           color="#4a3fc5"
//         />
//         <Text style={styles.termsText}>
//           I agree to the{" "}
//           <Text style={styles.link}>Terms and Conditions</Text>
//         </Text>
//       </View>

//       {/* Send OTP */}
//       <Button
//         mode="contained"
//         style={styles.otpButton}
//         contentStyle={{ paddingVertical: 6 }}
//         onPress={handleSendOtp}
//         labelStyle={{ fontSize: 16, fontWeight: "600" }}
//       >
//         SEND OTP
//       </Button>

//       {/* OR Divider */}
//       <View style={styles.orRow}>
//         <View style={styles.line} />
//         <Text style={styles.orText}>OR</Text>
//         <View style={styles.line} />
//       </View>

//       {/* Truecaller Button */}
//       <TouchableOpacity style={styles.truecallerBtn}>
//         <Icon name="phone" size={20} color="#0072ff" style={{ marginRight: 8 }} />
//         <Text style={styles.truecallerText}>Login with Truecaller</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default Login;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f9f9fb",
//     alignItems: "center",
//     padding: 20,
//   },
//   logo: {
//     width: 120,
//     height: 120,
//     marginTop: 50,
//     resizeMode: "contain",
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: "700",
//     marginVertical: 20,
//     color: "#4a3fc5",
//   },
//   inputCard: {
//     width: "100%",
//     borderRadius: 12,
//     backgroundColor: "#fff",
//     paddingHorizontal: 12,
//     paddingVertical: 8,
//     marginVertical: 12,
//     elevation: 2, // Android shadow
//     shadowColor: "#000", // iOS shadow
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },
//   phoneRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     width: "100%",
//   },
//   callingCode: {
//     marginHorizontal: 6,
//     fontSize: 16,
//     fontWeight: "500",
//   },
//   phoneInput: {
//     flex: 1,
//     backgroundColor: "transparent",
//   },
//   checkboxRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: 8,
//     width: "100%",
//   },
//   termsText: {
//     flex: 1,
//     fontSize: 14,
//     color: "#444",
//   },
//   link: {
//     color: "#4a3fc5",
//     fontWeight: "600",
//     textDecorationLine: "underline",
//   },
//   otpButton: {
//     marginTop: 18,
//     width: "100%",
//     borderRadius: 10,
//     backgroundColor: "#4a3fc5",
//   },
//   orRow: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginVertical: 25,
//     width: "100%",
//   },
//   line: {
//     flex: 1,
//     height: 1,
//     backgroundColor: "#ccc",
//   },
//   orText: {
//     marginHorizontal: 10,
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#666",
//   },
//   truecallerBtn: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#e9f2ff",
//     paddingVertical: 12,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: "#0072ff",
//   },
//   truecallerText: {
//     color: "#0072ff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });
