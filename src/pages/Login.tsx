import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

export default function Login() {
  const [role, setRole] = useState<'customer' | 'artist'>('customer');

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4 py-12">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-xl shadow-xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center">Welcome Back</h2>

        {/* Role Selection */}
        <div className="flex justify-center gap-4">
          {['customer', 'artist'].map((r) => (
            <Button
              key={r}
              type="button"
              variant={role === r ? 'default' : 'outline'}
              className={cn('px-6 py-3 text-lg capitalize', {
                'bg-gallery-purple text-white': role === r,
              })}
              onClick={() => setRole(r as 'customer' | 'artist')}
            >
              {r}
            </Button>
          ))}
        </div>

        {/* Login Form */}
        <form className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="you@example.com" required />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="Your password" required />
          </div>
          <Button type="submit" className="w-full text-lg">
            Login as {role.charAt(0).toUpperCase() + role.slice(1)}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
