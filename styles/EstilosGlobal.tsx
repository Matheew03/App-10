import { StyleSheet } from "react-native";

export const estiloGlobal = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: "#000000", 
        justifyContent: "center"
    },
    titulo: {
        fontSize: 34,
        fontWeight: "900",
        color: "#ffffff", 
        backgroundColor: "#dc0000", 
        fontStyle: "italic", 
        marginBottom: 25,
        textTransform: "uppercase",
        paddingHorizontal: 15,
        paddingVertical: 5,
        textAlign: "center",
        transform: [{ rotate: "-3deg" }] 
    },
    input: {
        fontSize: 18,
        backgroundColor: "#e5e5e5",
        color: "#000000", 
        marginVertical: 10,
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 0,
        borderLeftWidth: 8, 
        borderLeftColor: "#dc0000", 
        borderWidth: 2,
        borderColor: "#000000",
        transform: [{ rotate: "1deg" }] 
    },
    contenedorBoton: {
        marginVertical: 15,
        borderRadius: 0,
        backgroundColor: "#dc0000", 
        borderWidth: 2,
        borderColor: "#ffffff",
        padding: 5
    },
    enlace: {
        color: "#ffffff",
        fontSize: 16,
        textAlign: "center",
        marginTop: 20,
        textDecorationLine: "underline",
        fontStyle: "italic",
        fontWeight: "bold",
        textTransform: "uppercase"
    }
});
