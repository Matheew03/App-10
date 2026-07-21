import { StyleSheet } from "react-native";

export const estiloGlobal = StyleSheet.create({
    contenedor: {
        flex: 1,
        backgroundColor: "#030d1a",
        padding: 25,
        justifyContent: "center"
    },
    titulo: {
        fontSize: 32,
        fontWeight: "900",
        color: "#ffffff",
        fontStyle: "italic", 
        marginBottom: 20,
        textTransform: "uppercase"
    },
    input: {
        fontSize: 20,
        backgroundColor: "#0d223d", 
        color: "#ffffff",
        marginVertical: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        borderRadius: 0, 
        borderLeftWidth: 5, 
        borderLeftColor: "#00d2ff", 
        borderWidth: 1,
        borderColor: "#1a3d66"
    },
    contenedorBoton: {
        marginVertical: 15,
        borderRadius: 0,
        backgroundColor: "#00aaff"
    },
    enlace: {
        color: "#00d2ff",
        fontSize: 16,
        textAlign: "center",
        marginTop: 15,
        textDecorationLine: "underline",
        fontStyle: "italic"
    }
});
