import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import PasskeyVerify from '@/components/passkey-verify';

type Props = {
    status?: string;
};

export default function Login({ status }: Props) {
    return (
        <>
            <Head title="Sign in" />

            <PasskeyVerify />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="space-y-4"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="space-y-3.5">
                            {/* Email */}
                            <div className="space-y-1.5">
                                <Label
                                    htmlFor="email"
                                    className="text-xs font-medium text-slate-300"
                                >
                                    Email address
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="admin@zidev.dev"
                                    className="h-9 px-3 rounded-lg bg-[#060d21] border-white/10 text-white placeholder-slate-500 text-sm focus-visible:border-white/30 focus-visible:ring-1 focus-visible:ring-white/20 transition-colors"
                                />
                                <InputError message={errors.email} />
                            </div>

                            {/* Password */}
                            <div className="space-y-1.5">
                                <Label
                                    htmlFor="password"
                                    className="text-xs font-medium text-slate-300"
                                >
                                    Password
                                </Label>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className="h-9 px-3 rounded-lg bg-[#060d21] border-white/10 text-white placeholder-slate-500 text-sm focus-visible:border-white/30 focus-visible:ring-1 focus-visible:ring-white/20 transition-colors"
                                />
                                <InputError message={errors.password} />
                            </div>

                            {/* Remember me */}
                            <div className="flex items-center space-x-2 pt-1">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-white/20 data-[state=checked]:bg-white data-[state=checked]:text-[#060d21] rounded"
                                />
                                <Label
                                    htmlFor="remember"
                                    className="text-xs text-slate-400 font-normal cursor-pointer select-none"
                                >
                                    Remember this device
                                </Label>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-2">
                                <Button
                                    type="submit"
                                    className="w-full h-9 rounded-lg bg-white text-[#060d21] hover:bg-slate-100 font-medium text-xs transition-colors cursor-pointer disabled:opacity-50"
                                    tabIndex={4}
                                    disabled={processing}
                                    data-test="login-button"
                                >
                                    {processing ? (
                                        <Spinner className="w-3.5 h-3.5 text-[#060d21]" />
                                    ) : (
                                        'Sign in'
                                    )}
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs text-center">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Sign in to ZIDEV',
    description: 'Enter your credentials to access the studio dashboard.',
};
