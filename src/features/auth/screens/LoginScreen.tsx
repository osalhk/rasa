import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Banner } from '../../../components/Banner';
import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import type { LoginScreenProps } from '../../../navigation/types';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { touchTarget } from '../../../theme/tokens';
import { useTheme } from '../../../theme/useTheme';
import { loginErrorCleared, loginRequested } from '../authSlice';
import { loginSchema, type LoginValues } from '../validation';
import { AuthLayout } from './AuthLayout';

export function LoginScreen({ navigation, route }: LoginScreenProps) {
  const dispatch = useAppDispatch();
  const { colors } = useTheme();
  const { loginPending, loginError } = useAppSelector((state) => state.auth);
  const registeredName = route.params?.registeredName;

  const { control, handleSubmit, setFocus } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  // Don't show an old error when the user comes back to this screen.
  useEffect(() => {
    dispatch(loginErrorCleared());
  }, [dispatch]);

  const onSubmit = handleSubmit((values) => {
    dispatch(loginRequested(values));
  });

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to discover and save recipes.">
      {registeredName ? (
        <Banner
          tone="info"
          message={`Account created for ${registeredName}. DummyJSON does not save new users, so sign in with a demo account such as emilys / emilyspass.`}
        />
      ) : null}
      {loginError ? <Banner message={loginError} /> : null}

      <Controller
        control={control}
        name="username"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            label="Username"
            icon="user"
            placeholder="emilys"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            returnKeyType="next"
            onSubmitEditing={() => setFocus('password')}
            textContentType="username"
            testID="login-username"
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            label="Password"
            icon="lock"
            secure
            placeholder="••••••••"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            returnKeyType="go"
            onSubmitEditing={() => onSubmit()}
            textContentType="password"
            testID="login-password"
          />
        )}
      />

      <Button
        label="Sign in"
        icon="log-in"
        onPress={() => onSubmit()}
        loading={loginPending}
        testID="login-submit"
      />
      <Pressable
        accessibilityRole="link"
        onPress={() => navigation.navigate('Register')}
        style={styles.link}
      >
        <AppText color={colors.primary} variant="bodyStrong">
          New here? Create an account
        </AppText>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  link: { minHeight: touchTarget, alignItems: 'center', justifyContent: 'center' },
});
