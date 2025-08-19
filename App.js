import { Button, Text, TextInput, View, StyleSheet } from "react-native";
import { useState } from "react";

export default function App() {
    const [numero1, setNumero1] = useState(0);
    const [numero2, setNumero2] = useState(0);
    const [resultado, setResultado] = useState(0);

    const somar = () => {
        setResultado(parseInt(numero1) + parseInt(numero2));
    };

    const subtrair = () => {
        setResultado(parseInt(numero1) - parseInt(numero2));
    };

    const multiplicar = () => {
        setResultado(parseInt(numero1) * parseInt(numero2));
    };

    const dividir = () => {
        parseInt(numero2) === 0
            ? setResultado("Erro: divisão inválida")
            : setResultado(parseInt(numero1) / parseInt(numero2));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Calculadora Simples</Text>

            <TextInput style={styles.input} placeholder="Informe o primeiro número" onChangeText={setNumero1}/>

            <TextInput style={styles.input} placeholder="Informe o segundo número" onChangeText={setNumero2}/>

            <Text style={styles.info}>Número 1: {numero1}</Text>
            <Text style={styles.info}>Número 2: {numero2}</Text>

            <View style={styles.botoesContainer}>
                <View style={styles.botao}>
                    <Button title="Somar" onPress={somar} color="#4CAF50" />
                </View>
                <View style={styles.botao}>
                    <Button title="Subtrair" onPress={subtrair} color="#F44336" />
                </View>
                <View style={styles.botao}>
                    <Button title="Multiplicar" onPress={multiplicar} color="#2196F3" />
                </View>
                <View style={styles.botao}>
                    <Button title="Dividir" onPress={dividir} color="#FF9800" />
                </View>
            </View>

            <Text style={styles.resultado}>Resultado: {resultado}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f5f5f5",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20,
        color: "#333",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        marginVertical: 8,
        width: "80%",
        backgroundColor: "#fff",
        fontSize: 16,
    },
    info: {
        fontSize: 16,
        marginTop: 5,
        color: "#555",
    },
    botoesContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "center",
        marginTop: 20,
    },
    botao: {
        margin: 5,
        width: "40%",
    },
    resultado: {
        marginTop: 30,
        fontSize: 22,
        fontWeight: "bold",
        color: "#000",
    },
});
