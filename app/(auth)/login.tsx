import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { supabase } from '@/utils/supabase';
import { useRouter } from 'expo-router';
import { useTheme } from '@/utils/theme';
import { MessageBanner } from '@/components/ui';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup' | 'recover'>('login');
  const [message, setMessage] = useState<{ text: string, type: 'error' | 'success' | 'info' } | null>(null);
  const router = useRouter();
  const { palette: colors } = useTheme();

  const isLogin = mode === 'login';
  const isRecover = mode === 'recover';

  const handleAuth = async () => {
    setMessage(null);
    if (isRecover) {
      if (!email) { setMessage({ text: 'Escribe tu correo', type: 'error' }); return; }
      setLoading(true);
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      setLoading(false);
      if (error) setMessage({ text: error.message, type: 'error' });
      else setMessage({ text: 'Revisa tu correo para restablecer la contraseña.', type: 'success' });
      return;
    }
    if (!email || !password || (!isLogin && !username)) {
      setMessage({ text: 'Por favor completa todos los campos requeridos', type: 'error' });
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setMessage({ text: error.message === 'Failed to fetch' ? 'Error de conexión con Supabase.' : error.message, type: 'error' });
        } else {
          setMessage({ text: 'Acceso concedido. Entrando...', type: 'success' });
          setTimeout(() => router.replace('/(tabs)'), 600);
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { username } },
        });
        if (error) {
          setMessage({ text: error.message, type: 'error' });
        } else if (data.session) {
          setMessage({ text: '¡Cuenta creada! Iniciando sesión...', type: 'success' });
          setTimeout(() => router.replace('/(tabs)'), 800);
        } else {
          setMessage({ text: 'Registro completado. Revisa tu correo para activar tu cuenta.', type: 'success' });
          setTimeout(() => setMode('login'), 3000);
        }
      }
    } catch (err: any) {
      setMessage({ text: `Error: ${err.message || 'desconocido'}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.card, { backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>Sanctuary</Text>
        <Text style={[styles.subtitle, { color: colors.textAlt }]}>
          {isRecover ? 'Recupera tu contraseña' : isLogin ? 'Bienvenido de nuevo' : 'Crea tu cuenta gratuita'}
        </Text>

        {message && <MessageBanner message={message.text} type={message.type} />}

        {!isLogin && !isRecover && (
          <>
            <View style={styles.inputContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Nombre de Usuario</Text>
              <TextInput
                style={[styles.input, { backgroundColor: colors.input, color: colors.text }]}
                placeholder="Nombre completo o alias"
                placeholderTextColor={colors.textAlt}
                value={username}
                onChangeText={setUsername}
              />
            </View>
          </>
        )}

        <View style={styles.inputContainer}>
          <Text style={[styles.label, { color: colors.text }]}>Correo electrónico</Text>
          <TextInput
            style={[styles.input, { backgroundColor: colors.input, color: colors.text }]}
            placeholder="ejemplo@correo.com"
            placeholderTextColor={colors.textAlt}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        {!isRecover && (
          <View style={styles.inputContainer}>
            <Text style={[styles.label, { color: colors.text }]}>Contraseña</Text>
            <TextInput
              style={[styles.input, { backgroundColor: colors.input, color: colors.text }]}
              placeholder="********"
              placeholderTextColor={colors.textAlt}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>
        )}

        {loading ? (
          <ActivityIndicator size="large" color={colors.accent} style={styles.loader} />
        ) : (
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: colors.accent }]} 
              onPress={handleAuth}
            >
              <Text style={styles.primaryButtonText}>
                {isRecover ? 'Enviar enlace' : isLogin ? 'Iniciar Sesión' : 'Registrarse'}
              </Text>
            </TouchableOpacity>

            {isRecover ? (
              <TouchableOpacity style={styles.toggleContainer} onPress={() => setMode('login')}>
                <Text style={[styles.toggleText, { color: colors.textAlt }]}>Volver a Iniciar Sesión</Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity 
                  style={styles.toggleContainer} 
                  onPress={() => setMode(isLogin ? 'signup' : 'login')}
                >
                  <Text style={[styles.toggleText, { color: colors.textAlt }]}>
                    {isLogin ? '¿No tienes cuenta? ' : '¿Ya tienes cuenta? '}
                    <Text style={{ color: colors.accent, fontWeight: 'bold' }}>
                      {isLogin ? 'Crear Cuenta' : 'Iniciar Sesión'}
                    </Text>
                  </Text>
                </TouchableOpacity>
                {isLogin && (
                  <TouchableOpacity onPress={() => setMode('recover')}>
                    <Text style={{ color: colors.accent, textAlign: 'center', marginTop: 4 }}>¿Olvidaste tu contraseña?</Text>
                  </TouchableOpacity>
                )}
              </>
            )}
          </View>
        )}

        <Text style={{ 
          color: colors.textAlt, 
          fontSize: 10, 
          textAlign: 'center', 
          marginTop: 20,
          opacity: 0.5 
        }}>
          v1.1.0
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  loader: {
    marginVertical: 20,
  },
  buttonContainer: {
    marginTop: 10,
    gap: 15,
  },
  button: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  toggleContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 14,
  },
  messageBox: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'transparent',
    width: '100%',
  },
  messageText: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
});
