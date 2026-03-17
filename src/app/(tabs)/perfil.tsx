import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Perfil() {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <Text style={styles.perfil}>Perfil</Text>
            
            <View style={styles.perfilContainer}>
                <Image
                    style={styles.avatar}
                    resizeMode="cover"
                    source={require("../../../assets/images/punpun.jpg")} 
                />
                
                <Text style={styles.text}>Nome: Punpun</Text>
                <Text style={styles.text}>Email: boanoite.punpun@gmail.com</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.replace("/")}
                >
                    <Text style={styles.btnTitle}>Sair</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#19244B",
        alignItems: "center",
        paddingTop: 60,
    },
    perfil: {
        color: "#fff",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 40,
    },
    perfilContainer: {
        alignItems: "center",
        width: "100%",
        paddingHorizontal: 20,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: "#fff",
    },
    text: {
        color: "#fff",
        fontSize: 16,
        marginBottom: 8,
    },
    button: {
        backgroundColor: "#fff",
        width: "100%",
        height: 45,
        borderRadius: 8,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 40,
    },
    btnTitle: {
        color: "#000",
        fontSize: 16,
        fontWeight: "500",
    },
});