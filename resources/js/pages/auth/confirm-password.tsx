import { Form, Head } from '@inertiajs/react';
import { Lock } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/password/confirm';
import {
    index as confirmOptions,
    store as confirmStore,
} from '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController';
import PasskeyVerify from '@/components/passkey-verify';

export default function ConfirmPassword() {
    return (
        <>
            <Head title="Confirm password" />

            <PasskeyVerify
                routes={{
                    options: confirmOptions(),
                    submit: confirmStore(),
                }}
                label="Confirm with passkey"
                loadingLabel="Confirming..."
                separator="Or confirm with password"
            />

            <Form {...store.form()} resetOnSuccess={['password']}>
                {({ processing, errors }) => (
                    <div className="space-y-4">
                        <div className="space-y-1.5">
                            <Label
                                htmlFor="password"
                                className="text-xs font-bold uppercase tracking-wider text-sky-200 flex items-center gap-1.5"
                            >
                                <Lock className="w-3.5 h-3.5 text-sky-400" />
                                <span>Kata Sandi</span>
                            </Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                placeholder="••••••••"
                                autoComplete="current-password"
                                autoFocus
                                className="h-11 px-4 rounded-xl bg-[#0b1b46] border-white/20 text-white placeholder-white/35 text-sm focus-visible:border-sky-400 focus-visible:ring-sky-400/30 transition-all"
                            />

                            <InputError message={errors.password} />
                        </div>

                        <div className="pt-2">
                            <Button
                                className="w-full h-11 rounded-xl bg-white text-[#04091a] font-black text-xs uppercase tracking-wider hover:bg-sky-100 hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                                disabled={processing}
                                data-test="confirm-password-button"
                            >
                                {processing && <Spinner className="w-4 h-4 text-[#04091a]" />}
                                Konfirmasi Kata Sandi
                            </Button>
                        </div>
                    </div>
                )}
            </Form>
        </>
    );
}

ConfirmPassword.layout = {
    title: 'Konfirmasi Akses Aman',
    description: 'Ini adalah area sensitif. Harap konfirmasi kata sandi Anda sebelum melanjutkan.',
};
