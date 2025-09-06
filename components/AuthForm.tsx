import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { registerFoodPartner, login, isLoggedIn } from '../lib/api';

interface AuthFormProps {
  onLogin: (partner: any) => void;
}

export function AuthForm({ onLogin }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form state
  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  /** 🔹 Login handler */
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      console.log('🔐 Attempting login for:', loginEmail);

      const response = await login({
        email: loginEmail,
        password: loginPassword,
      });

      const partnerData = {
        id: response.partner?.id || response.id || Date.now().toString(),
        name: response.partner?.name || response.name || 'Partner',
        email: response.partner?.email || response.email || loginEmail,
        status: response.partner?.status || 'active',
      };

      console.log('✅ Login successful:', partnerData);
      onLogin(partnerData);
    } catch (err: any) {
      const errorMessage = err.message || 'Login failed. Please try again.';
      console.error('❌ Login failed:', errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  /** 🔹 Register handler */
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // ✅ Match backend payload
      const registerData = {
        name,
        email: regEmail,
        phone,
        password: regPassword,
      };

      console.log('🔍 Form State Debug:', {
        name,
        phone,
        regEmail,
        regPassword,
        registerData,
      });

      const response = await registerFoodPartner(registerData);

      // Check if registration was successful
      if (response.token || response.success || response.id) {
        const partnerData = {
          id: response.id || response.partner?.id || Date.now().toString(),
          name: response.name || response.partner?.name || name,
          email: response.email || response.partner?.email || regEmail,
          status: response.status || response.partner?.status || 'active',
        };

        console.log('✅ Registration successful:', partnerData);
        onLogin(partnerData);
      } else {
        console.log('⚠️ Registration response:', response);
        setError(
          'Registration completed but could not log in automatically. Please try logging in.'
        );
      }
    } catch (err: any) {
      let errorMessage = 'Registration failed. Please try again.';

      // Handle specific error cases
      if (err.message) {
        if (err.message.includes('User already exists')) {
          errorMessage =
            'This email is already registered. Please try logging in instead.';
        } else if (err.message.includes('400')) {
          errorMessage =
            'Invalid registration data. Please check your information and try again.';
        } else {
          errorMessage = err.message;
        }
      }

      console.error('❌ Registration failed:', errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl text-orange-600">
            FoodPartner
          </CardTitle>
          <CardDescription>
            Partner portal for restaurants and delivery services
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert className="mb-4 border-red-200 bg-red-50">
              <AlertDescription className="text-red-700">
                {error}
              </AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>

            {/* 🔹 Login Form */}
            <TabsContent value="login">
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="loginEmail">Email</Label>
                  <Input
                    id="loginEmail"
                    type="email"
                    placeholder="Enter your email"
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="loginPassword">Password</Label>
                  <Input
                    id="loginPassword"
                    type="password"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>
            </TabsContent>

            {/* 🔹 Register Form */}
            <TabsContent value="register">
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={e => {
                      console.log('🔍 Name input changed:', e.target.value);
                      setName(e.target.value);
                    }}
                    required
                  />
                  {/* Debug: Show current name value */}
                  <small className="text-gray-500">
                    Debug: name = "{name}"
                  </small>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="regEmail">Email</Label>
                  <Input
                    id="regEmail"
                    type="email"
                    placeholder="Enter your email"
                    value={regEmail}
                    onChange={e => setRegEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="regPassword">Password</Label>
                  <Input
                    id="regPassword"
                    type="password"
                    placeholder="Create a password"
                    value={regPassword}
                    onChange={e => setRegPassword(e.target.value)}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-orange-600 hover:bg-orange-700"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Account...' : 'Create Account'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
