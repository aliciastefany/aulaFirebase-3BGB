import {View, Text, TextInput, Button, Alert} from 'react-native'
import {useState} from 'react'

export default function Login({navigation}){
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    return(
        <View>
            <Text>Login</Text>
            <TextInput
                placeholder = 'email'
                value = {email}
                onChangeText = {setEmail}
                keyboardType = 'email-adress'
                autoCapitalize = 'none'
            />
            <TextInput
                placeholder = 'senha'
                value = {senha}
                onChangeText = {setSenha}
                secureTextEntry
            />
            <Button
                title = 'Acessar'
                onPress = {()=>alert('Login em construção')}
            />
            <Button
                title = 'Criar uma conta'
                onPress = {()=>navigation.navigate('Cadastro')}
            />
        </View>
    )
}
