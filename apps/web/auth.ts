import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
import Resend from 'next-auth/providers/resend';
// Auth.js abstraction: swap/add specialized IdP (Clerk/Auth0/Supabase) behind this file only.
// Secrets come from env (AUTH_SECRET, AUTH_GOOGLE_ID/SECRET, AUTH_RESEND_KEY) — never hard-code.
export const {handlers,auth,signIn,signOut}=NextAuth({providers:[Google,Resend({from:'Perfect English <no-reply@example.com>'})],session:{strategy:'jwt'}});
