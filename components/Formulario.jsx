import React, { useState } from "react";
import {ScrollView, Text, View, TextInput, TouchableOpacity, Alert, ActivityIndicator} from "react-native"
import {globalStyles} from '../styles/globalStyles.js'

export default function Formulario(){
    const [cep, setCep] = useState('');
    const [cepError, setCepError] = useState('');
    const [endereco, setEndereco] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        const cepDigits = cep.replace(/\D/g, '');
        if(!cep.trim() || cepDigits.length !== 8){
            setCepError("CEP inválido");
            setEndereco(null);
            return;
        }

        setCepError("");
        setLoading(true);
        setEndereco(null);

        try{
            const response = await fetch(`https://viacep.com.br/ws/${cepDigits}/json/`);
            const data = await response.json();

            if (data.erro) {
                setCepError("CEP não encontrado");
                setEndereco(null);
            } else{
                setEndereco(data);
            }
        } catch (error){
            setCepError("Erro ao buscar o CEP. Tente novamente.");
            setEndereco(null);
        } finally{
            setLoading(false)
        }
        
    };

    return(
        <View style={globalStyles.container}>
            <ScrollView keyboardShouldPersistTaps="handled">
                <View style={globalStyles.scrollContent}>
                    <Text style={globalStyles.title}>
                        Consulta de endereço
                    </Text>
                <View style={globalStyles.inputContainer}>

                    <TextInput
                    style={[globalStyles.input, cepError && globalStyles.inputError]}
                    placeholder="CEP"
                    value={cep}
                    onChangeText={setCep}
                    />
                
                {cepError ? (
                <Text style={globalStyles.errorText}>{cepError}</Text>
                ) : null}
                

                </View>

                <TouchableOpacity style={globalStyles.button}
                    onPress={handleSubmit}>
                    <Text style={globalStyles.buttonText}>
                        Buscar
                    </Text>
                </TouchableOpacity>

                {loading && <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 16 }} />}

                {endereco && (
                    <View style={globalStyles.result}>
                        <Text style={globalStyles.resultText}>Logradouro: {endereco.logradouro}</Text>
                        <Text style={globalStyles.resultText}>Bairro: {endereco.bairro}</Text>
                        <Text style={globalStyles.resultText}>Cidade: {endereco.localidade}</Text>
                        <Text style={globalStyles.resultText}>Estado: {endereco.uf}</Text>
                    </View>
                )}

                </View>
            </ScrollView>
        </View>
    )
    
}