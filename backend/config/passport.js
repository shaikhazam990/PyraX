// ─────────────────────────────────────────────────────────
//  Passport — Google OAuth 2.0 Strategy
// ─────────────────────────────────────────────────────────
const passport      = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;

passport.use(new GoogleStrategy(
  {
    clientID:     process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL:  `${process.env.BACKEND_URL || 'http://localhost:4000'}/auth/google/callback`,
  },
  (accessToken, refreshToken, profile, done) => {
    // Build a clean user object from Google profile
    const user = {
      id:      profile.id,
      name:    profile.displayName,
      email:   profile.emails?.[0]?.value || '',
      picture: profile.photos?.[0]?.value || '',
      provider: 'google',
    };
    return done(null, user);
  }
));

// Serialize/deserialize for session
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));
