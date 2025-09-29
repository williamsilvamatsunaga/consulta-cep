import { StyleSheet } from 'react-native';

 // Cores do IFRO
 const COLORS = {
   // Verde IFRO (principal)
   primary: '#00A859',
   primaryDark: '#008A47', 
   primaryLight: '#33B972',
  
   // Laranja IFRO (secundário)
   secondary: '#FF6600',
   secondaryDark: '#E55A00',
   secondaryLight: '#FF8533',
  
   // Cores neutras
   white: '#FFFFFF',
   lightGray: '#F5F5F5',
   gray: '#DDDDDD',
   darkGray: '#666666',
   black: '#333333',
  
   // Cores de status
   error: '#E53E3E',
   success: '#38A169',
   warning: '#DD6B20',
 };

export const globalStyles = StyleSheet.create({
  //// Container principal
  // container: {
  //   flex: 1,
  //   backgroundColor: COLORS.white,
  // },
  
  // // Container com scroll
  // scrollView: {
  //   flex: 1,
  // },
  
  // scrollContent: {
  //   padding: 20,
  //   paddingTop: 50,
  // },
  
  // // Títulos
  // title: {
  //   fontSize: 24,
  //   fontWeight: 'bold',
  //   textAlign: 'center',
  //   marginBottom: 30,
  //   color: COLORS.primary,
  // },
  
  // // Inputs
  // inputContainer: {
  //   marginBottom: 15,
  // },
  
  // input: {
  //   borderWidth: 1,
  //   borderColor: COLORS.gray,
  //   padding: 12,
  //   borderRadius: 8,
  //   fontSize: 16,
  //   backgroundColor: COLORS.white,
  // },
  
  // inputError: {
  //   borderColor: COLORS.error,
  // },
  
  // textArea: {
  //   height: 100,
  //   textAlignVertical: 'top',
  // },
  
  // // Botões
  // button: {
  //   backgroundColor: COLORS.primary,
  //   padding: 15,
  //   borderRadius: 8,
  //   alignItems: 'center',
  //   marginTop: 20,
  // },
  
  // buttonSecondary: {
  //   backgroundColor: COLORS.secondary,
  //   padding: 15,
  //   borderRadius: 8,
  //   alignItems: 'center',
  //   marginTop: 10,
  // },
  
  // buttonText: {
  //   color: COLORS.white,
  //   fontSize: 16,
  //   fontWeight: 'bold',
  // },
  
  // // Texto de erro
  // errorText: {
  //   color: COLORS.error,
  //   fontSize: 12,
  //   marginTop: 5,
  //   marginLeft: 5,
  // },

  // // Mostrar resultados da busca do cep

container: {
flex: 1,
justifyContent: "center",
padding: 20,
backgroundColor: "#fff",
},
title: {
fontSize: 24,
fontWeight: "bold",
marginBottom: 20,
textAlign: "center",
color: "#333",
},
input: {
borderWidth: 1,
borderColor: "#ccc",
padding: 10,
marginBottom: 10,
borderRadius: 5,
fontSize: 16,
backgroundColor: "#f9f9f9",
},
inputError: {
borderColor: "red",
},
button: {
backgroundColor: "#007BFF",
padding: 12,
borderRadius: 5,
alignItems: "center",
},
buttonText: {
color: "#fff",
fontSize: 16,
fontWeight: "bold",
},
errorText: {
color: "red",
marginTop: 15,
textAlign: "center",
fontSize: 16,
},
result: {
marginTop: 25,
padding: 15,
backgroundColor: "#f0f0f0",
borderRadius: 8,
},
resultText: {
fontSize: 16,
marginBottom: 5,
},
});

export { COLORS };