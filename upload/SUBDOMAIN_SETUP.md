# Subdomain Routing Setup Guide

This guide explains how to set up subdomain routing for client websites in production.

## Development vs Production

### Development (Current)
- Client websites accessible at: `/view?subdomain=clientname`
- No DNS configuration needed
- Works immediately for testing

### Production (When Deploying)
- Client websites accessible at: `clientname.1pageco.com`
- Requires DNS and server configuration
- Professional appearance for clients

## Production Setup Steps

### 1. DNS Configuration

Add a wildcard A record to your domain:

```
Type: A
Name: *
Value: YOUR_SERVER_IP_ADDRESS
TTL: 3600
```

This allows any subdomain (client1.1pageco.com, client2.1pageco.com, etc.) to point to your server.

### 2. SSL Certificate

Get a wildcard SSL certificate for `*.1pageco.com`:

**Option A: Let's Encrypt (Free)**
```bash
certbot certonly --manual --preferred-challenges=dns \
  -d 1pageco.com -d *.1pageco.com
```

**Option B: Cloudflare (Recommended)**
- Use Cloudflare for DNS
- Enable "Full SSL" mode
- Automatic wildcard SSL certificates

### 3. Server Configuration

**If using Netlify:**
- Netlify doesn't support wildcard subdomains on free tier
- Consider upgrading or using a different host

**If using Vercel:**
- Add wildcard domain in project settings
- Vercel handles SSL automatically

**If using your own server (nginx):**
```nginx
server {
    listen 443 ssl;
    server_name *.1pageco.com;
    
    ssl_certificate /path/to/wildcard-cert.pem;
    ssl_certificate_key /path/to/wildcard-key.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### 4. Application Configuration

The application automatically detects subdomains in production. No code changes needed!

## Testing Subdomain Routing

### In Development
```
http://localhost:3000/view?subdomain=testclient
```

### In Production
```
https://testclient.1pageco.com
```

## Creating Client Subdomains

When a client signs up:
1. Their subdomain is automatically set based on business name
2. Example: "Joe's Plumbing" → subdomain: "joes-plumbing"
3. Website accessible at: `joes-plumbing.1pageco.com`

## Subdomain Naming Rules

- Lowercase only
- Alphanumeric and hyphens
- No spaces or special characters
- Must be unique across all clients
- Minimum 3 characters

## Troubleshooting

**Subdomain not working:**
1. Check DNS propagation (can take up to 48 hours)
2. Verify wildcard A record is correct
3. Check SSL certificate includes wildcard
4. Ensure server is configured to accept subdomains

**SSL errors:**
1. Verify wildcard certificate is installed
2. Check certificate includes both `1pageco.com` and `*.1pageco.com`
3. Restart web server after installing certificate

## Current Implementation

The codebase is ready for subdomain routing:
- `server/subdomainRouter.ts` - Subdomain detection logic
- Works with query parameters in development
- Automatically switches to real subdomains in production
- No code changes needed when deploying

