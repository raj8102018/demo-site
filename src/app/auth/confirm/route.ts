import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const tokenHash = searchParams.get('token_hash');
    const type = searchParams.get('type');
    const next = searchParams.get('next') ?? '/reset-password';


    if (!tokenHash || !type) {
        return NextResponse.redirect(new URL('/login?error=invalid_reset_link', request.url));
    }

    try {
        // Create Supabase client for server-side operations
        const cookieStore = await cookies();
        const supabase = createServerClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
            {
                cookies: {
                    get(name: string) {
                        return cookieStore.get(name)?.value;
                    },
                    set(name: string, value: string, options: any) {
                        cookieStore.set({ name, value, ...options });
                    },
                    remove(name: string, options: any) {
                        cookieStore.delete({ name, ...options });
                    },
                },
            }
        );

        // Verify the OTP token_hash
        const { data, error } = await supabase.auth.verifyOtp({
            type: type as any,
            token_hash: tokenHash,
        });

        if (error) {
            return NextResponse.redirect(new URL('/login?error=token_verification_failed', request.url));
        }
        
        // Redirect to the reset password page with success
        return NextResponse.redirect(new URL(`${next}?verified=true`, request.url));

    } catch (error) {
        return NextResponse.redirect(new URL('/login?error=auth_confirm_error', request.url));
    }
}



