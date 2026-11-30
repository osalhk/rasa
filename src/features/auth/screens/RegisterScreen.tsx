import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Banner } from '../../../components/Banner';
import { Button } from '../../../components/Button';
import { TextField } from '../../../components/TextField';
import type { RegisterScreenProps } from '../../../navigation/types';
import { spacing, touchTarget } from '../../../theme/tokens';
import { useTheme } from '../../../theme/useTheme';
import { AuthError, register } from '../services/authService';
import { registerSchema, type RegisterValues } from '../validation';
import { AuthLayout } from './AuthLayout';

type FieldName = keyof RegisterValues;

const fields: {
  name: FieldName;
  label: string;
  icon: 'user' | 'at-sign' | 'mail' | 'lock';
  secure?: boolean;
  keyboardType?: 'email-address';
  autoCapitalize?: 'words';
}[] = [
  { name: 'firstName', label: 'First name', icon: 'user', autoCapitalize: 'words' },
  { name: 'lastName', label: 'Last name', icon: 'user', autoCapitalize: 'words' },
  { name: 'username', label: 'Username', icon: 'at-sign' },
  { name: 'email', label: 'Email', icon: 'mail', keyboardType: 'email-address' },
  { name: 'password', label: 'Password', icon: 'lock', secure: true },
  { name: 'confirmPassword', label: 'Confirm password', icon: 'lock', secure: true },
];

export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const { colors } = useTheme();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setFocus,
    formState: { isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const user = await register(values);
      // Registration is simulated by DummyJSON, so send the user back to login.
      navigation.navigate('Login', { registeredName: user.firstName });
    } catch (error) {
      setSubmitError(error instanceof AuthError ? error.message : 'Registration failed');
    }
  });

  return (
    <AuthLayout title="Create account" subtitle="Join Rasa to save your favourite recipes.">
      {submitError ? <Banner message={submitError} /> : null}
      <View style={styles.fields}>
        {fields.map((config, index) => {
          const next = fields[index + 1];
          return (
            <Controller
              key={config.name}
              control={control}
              name={config.name}
              render={({ field, fieldState }) => (
                <TextField
                  ref={field.ref}
                  label={config.label}
                  icon={config.icon}
                  secure={config.secure}
                  keyboardType={config.keyboardType}
                  autoCapitalize={config.autoCapitalize ?? 'none'}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={fieldState.error?.message}
                  returnKeyType={next ? 'next' : 'done'}
                  onSubmitEditing={() => (next ? setFocus(next.name) : onSubmit())}
                  testID={`register-${config.name}`}
                />
              )}
            />
          );
        })}
      </View>
      <Button
        label="Create account"
        icon="user-plus"
        onPress={() => onSubmit()}
        loading={isSubmitting}
        testID="register-submit"
      />
      <Pressable accessibilityRole="link" onPress={() => navigation.goBack()} style={styles.link}>
        <AppText color={colors.primary} variant="bodyStrong">
          Already have an account? Sign in
        </AppText>
      </Pressable>
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  fields: { gap: spacing.lg },
  link: { minHeight: touchTarget, alignItems: 'center', justifyContent: 'center' },
});
