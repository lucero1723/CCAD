
import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { type FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AuthLayout from '@/layouts/auth-layout';

interface LoginForm {
    email: string;
    password: string;
    remember: boolean;
}

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { data, setData, post, processing, errors, reset } =
        useForm<LoginForm>({
            email: '',
            password: '',
            remember: false,
        });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthLayout
            title="Welcome Back!"
            description="Sign in to access your management dashboard."
        >
            <Head title="Log in" />

            <form className="flex flex-col gap-6" onSubmit={submit}>
                <div className="grid gap-5">

                    {/* Email Address */}
                    <div className="grid gap-2">
                        <Label
                            htmlFor="email"
                            className="font-semibold text-slate-700"
                        >
                            Email Address
                        </Label>

                        <Input
                            id="email"
                            type="email"
                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="email"
                            value={data.email}
                            onChange={(e) =>
                                setData('email', e.target.value)
                            }
                            placeholder="Enter your email"
                            className="h-12 rounded-xl border-slate-200 bg-white focus-visible:ring-blue-600"
                        />

                        <InputError message={errors.email} />
                    </div>

                    {/* Password */}
                    <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                            <Label
                                htmlFor="password"
                                className="font-semibold text-slate-700"
                            >
                                Password
                            </Label>

                            {canResetPassword && (
                                <TextLink
                                    href={route('password.request')}
                                    className="text-sm font-medium text-blue-700 hover:text-blue-900"
                                    tabIndex={5}
                                >
                                    Forgot password?
                                </TextLink>
                            )}
                        </div>

                        <Input
                            id="password"
                            type="password"
                            required
                            tabIndex={2}
                            autoComplete="current-password"
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            placeholder="Enter your password"
                            className="h-12 rounded-xl border-slate-200 bg-white focus-visible:ring-blue-600"
                        />

                        <InputError message={errors.password} />
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center gap-3">
                        <Checkbox
                            id="remember"
                            name="remember"
                            tabIndex={3}
                            checked={data.remember}
                            onCheckedChange={(checked) =>
                                setData('remember', checked === true)
                            }
                        />

                        <Label
                            htmlFor="remember"
                            className="text-sm text-slate-600"
                        >
                            Remember me
                        </Label>
                    </div>

                    {/* Login Button */}
                    <Button
                        type="submit"
                        tabIndex={4}
                        disabled={processing}
                        className="mt-2 h-12 w-full rounded-xl bg-blue-900 font-semibold text-white shadow-md transition-colors hover:bg-blue-800"
                    >
                        {processing && (
                            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                        )}

                        {processing ? 'Signing in...' : 'Sign In'}
                    </Button>
                </div>

                {/* Register Link */}
                <div className="text-center text-sm text-slate-500">
                    Don't have an account?{' '}

                    <TextLink
                        href={route('register')}
                        tabIndex={6}
                        className="font-semibold text-blue-800 hover:text-blue-950"
                    >
                        Create Account
                    </TextLink>
                </div>
            </form>

            {/* Status Message */}
            {status && (
                <div className="mt-4 text-center text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        </AuthLayout>
    );
}
