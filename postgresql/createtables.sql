-- DROP TABLES (dependency-safe)
DROP TABLE IF EXISTS public.usersroles CASCADE;
DROP TABLE IF EXISTS public.accounts CASCADE;
DROP TABLE IF EXISTS public.sessions CASCADE;
DROP TABLE IF EXISTS public.verifications CASCADE;
DROP TABLE IF EXISTS public.roles CASCADE;
DROP TABLE IF EXISTS public.users CASCADE;

-- 1. Users
CREATE TABLE public.users (
    id TEXT PRIMARY KEY, 
    name VARCHAR(100) NOT NULL,
    fullname VARCHAR(255),
    email TEXT NOT NULL UNIQUE,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    image TEXT,
    password TEXT,
    active BOOLEAN DEFAULT true,
    birthdate DATE,
    gender VARCHAR,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT users_name_unique UNIQUE (name)
);

-- 2. Sessions
CREATE TABLE public.sessions (
    id TEXT PRIMARY KEY,
    "expiresAt" TIMESTAMP NOT NULL,
    token TEXT NOT NULL UNIQUE,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "userId" TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE
);

-- 3. Accounts
CREATE TABLE public.accounts (
    id TEXT PRIMARY KEY,
    "accountId" TEXT NOT NULL,
    "providerId" TEXT NOT NULL,
    "userId" TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    "accessToken" TEXT,
    "refreshToken" TEXT,
    "idToken" TEXT,
    "accessTokenExpiresAt" TIMESTAMP,
    "refreshTokenExpiresAt" TIMESTAMP,
    "scope" TEXT,
    "password" TEXT,
    "createdAt" TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt" TIMESTAMP NOT NULL DEFAULT NOW()
);

-- 4. Verifications
CREATE TABLE public.verifications (
    id TEXT PRIMARY KEY,
    identifier TEXT NOT NULL,
    value TEXT NOT NULL,
    "expiresAt" TIMESTAMP NOT NULL,
    "createdAt" TIMESTAMP DEFAULT NOW(),
    "updatedAt" TIMESTAMP DEFAULT NOW()
);

-- 5. Roles
CREATE TABLE public.roles (
    id TEXT PRIMARY KEY,
    description VARCHAR(200)
);

-- 6. UsersRoles Join Table
CREATE TABLE public.usersroles (
    id TEXT PRIMARY KEY,
    "userId" TEXT NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    "roleId" TEXT NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE
);

-- GRANTS
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO reactuser;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO reactuser;
