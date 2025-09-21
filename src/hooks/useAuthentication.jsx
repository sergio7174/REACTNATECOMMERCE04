// src/hooks/useAuthentication.jsx
import { auth } from "../firebase/firebaseConfig"
import { doc, setDoc } from 'firebase/firestore';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { Alert } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { useState } from "react"
import useStorage from "./useStorage"
import { db } from "../firebase/firebaseConfig"
import AsyncStorage from "@react-native-async-storage/async-storage";


export default function useAuthentication() {
    const navigation = useNavigation();
    const { storeData } = useStorage()
    const [loading, setLoading] = useState(false)

    //const db = getFirestore(app)

    const register = async (name, email, password) => {
        try {
            setLoading(true)
            const userCredentials = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredentials.user;
            const userId = user.uid
            alert("useAuthentication - Line 25 - userId: "+userId);
            // Assuming 'uid' is the user's ID
        const userDocRef = doc(db, "users", userId);
        await setDoc(userDocRef, {    
            password: password,
            email: email,
            // Add other user-specific data
        });
        //alert("useAuthentication - Line 34 - User data added successfully!, userDocRef.id: "+userDocRef.id);
            await storeData("isLoggedIn", user.uid)
            navigation.reset({
                index: 0,
                routes: [{ name: 'Tabs' }]
            });
            setLoading(false)
        } catch (error) {
            Alert.alert(
                "Error",
                error.code,
                [
                    { text: "OK" }
                ],
                { cancelable: false }
            );
            setLoading(false)
        }
    }

    const logout = async () => {
        try {
            setLoading(true)
            await auth.signOut();
            await AsyncStorage.removeItem("isLoggedIn")
            navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }]
            });
            setLoading(false)
        } catch (error) {
            Alert.alert(
                "Error",
                error.code,
                [
                    { text: "OK" }
                ],
                { cancelable: false }
            );
            setLoading(false)
        }
    }

    const login = async (email, password) => {
        try {
            setLoading(true)
            const userCredentials = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredentials.user;
            console.log(user)
            await storeData("isLoggedIn", user.uid)
            navigation.reset({
                index: 0,
                routes: [{ name: 'Tabs' }]
            });
            setLoading(false)
        } catch (error) {
            Alert.alert(
                "Error",
                error.code,
                [
                    { text: "OK" }
                ],
                { cancelable: false }
            );
            setLoading(false)
        }
    }

    return { register, loading, login, logout }
}