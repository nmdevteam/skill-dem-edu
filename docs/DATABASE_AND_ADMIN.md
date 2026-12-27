# Database & Admin Setup (Firebase)

## Grant staff access (do this before deploying the rules)

Signing in is not enough to read enquiries. Each staff member must also be on the admin list.

1. Firebase console > Authentication > Users: create the user and copy the **User UID**.
2. Realtime Database > Data: add `admins/<UID>` with the boolean value `true`.
3. Deploy the rules: `npx firebase-tools deploy --only database`.

## Recommended console settings

- Authentication > Settings > User actions: turn off "Enable create (sign-up)".
- Enable App Check (reCAPTCHA) to limit automated spam on the public enquiry form.
- Restrict the web API key to your domains in Google Cloud Console.
