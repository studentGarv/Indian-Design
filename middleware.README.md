# Middleware: Locale Detection and Cookie Persistence

## Overview

This middleware implements locale detection and routing for the Indian Context Website Framework. It ensures all users are routed to an appropriate localized version of the site based on their preferences.

## Features

### 1. Locale Detection Priority Hierarchy

The middleware detects the user's preferred locale using the following priority order:

1. **Locale Cookie (`NEXT_LOCALE`)** - Highest priority
   - Persistent preference set by the user
   - Stored for 1 year
   - HttpOnly and SameSite=Strict for security

2. **Accept-Language Header** - Medium priority
   - Browser's language preferences
   - Supports quality values (q-values)
   - Matches base language codes (e.g., 'hi-IN' → 'hi')

3. **Default Locale (`en`)** - Lowest priority
   - Hard-coded fallback
   - Never inferred from IP geolocation

### 2. Supported Locales

The framework supports 10 Indian languages:

- `en` - English
- `hi` - Hindi (Devanagari)
- `ta` - Tamil
- `te` - Telugu
- `bn` - Bengali
- `gu` - Gujarati
- `kn` - Kannada
- `ml` - Malayalam
- `pa` - Punjabi (Gurmukhi)
- `or` - Odia

### 3. Cookie Security Configuration

The `NEXT_LOCALE` cookie is set with the following security flags:

```typescript
{
  httpOnly: true,          // Prevents client-side JavaScript access
  sameSite: 'strict',      // CSRF protection
  maxAge: 31536000,        // 1 year (in seconds)
  path: '/',               // Available across entire site
  secure: process.env.NODE_ENV === 'production' // HTTPS only in production
}
```

### 4. Query Parameter Handling

The middleware intelligently handles query parameters during redirects:

#### Safe Parameters (Preserved)
- `q` - Search query
- `page` - Pagination
- `pageSize` - Results per page
- `sort` - Sort order
- `filters` - Filter criteria
- `category` - Category selection

#### Sensitive Parameters (Filtered Out)
- `token` - Auth tokens
- `session` - Session identifiers
- `auth` - Auth codes
- `password` - Passwords
- `otp` - One-time passwords

## How It Works

### Flow Diagram

```
Request: /about
    ↓
Check if locale in URL? (e.g., /en/about)
    ↓ No
Check NEXT_LOCALE cookie?
    ↓ No (or invalid)
Check Accept-Language header?
    ↓ No (or no match)
Use default locale (en)
    ↓
Redirect to /{locale}/about
Set NEXT_LOCALE cookie
Preserve safe query params
```

### Example Scenarios

#### Scenario 1: First Visit with Accept-Language Header

```
Request: GET /about
Headers: Accept-Language: hi-IN,en;q=0.9

Response: 307 Redirect to /hi/about
Set-Cookie: NEXT_LOCALE=hi; HttpOnly; SameSite=Strict; Max-Age=31536000; Path=/
```

#### Scenario 2: Subsequent Visit with Cookie

```
Request: GET /contact
Cookie: NEXT_LOCALE=hi
Headers: Accept-Language: ta-IN  (different language)

Response: 307 Redirect to /hi/contact
(Cookie takes priority over Accept-Language)
```

#### Scenario 3: Already Localized URL

```
Request: GET /en/about

Response: 200 OK (pass through, no redirect)
```

#### Scenario 4: With Query Parameters

```
Request: GET /search?q=test&page=2&token=secret
Cookie: NEXT_LOCALE=hi

Response: 307 Redirect to /hi/search?q=test&page=2
(token parameter filtered out)
```

## Testing

The middleware includes comprehensive test coverage:

### Unit Tests (`tests/unit/middleware.test.ts`)
- Locale detection priority
- Cookie security flags
- Query parameter handling
- Edge cases

### Integration Tests (`tests/unit/middleware-integration.test.ts`)
- Complete cookie persistence flow
- Multi-navigation scenarios
- All supported locales
- Security flag verification

Run tests:
```bash
npm run test -- middleware
```

## Matcher Configuration

The middleware runs on all paths **except**:

- `_next/static/*` - Next.js static files
- `_next/image/*` - Image optimization
- `api/*` - API routes
- `favicon.ico`, `sitemap.xml`, `robots.txt` - Root static files
- Files with extensions (`.jpg`, `.png`, `.svg`, etc.)

## Integration with Next.js App Router

The middleware works seamlessly with the Next.js App Router structure:

```
app/
  [locale]/           ← Middleware redirects here
    layout.tsx
    page.tsx
    about/page.tsx
    contact/page.tsx
```

## Related Files

- `lib/utils/locale.ts` - Locale utility functions
  - `extractLocaleFromPathname()` - Extract locale from URL
  - `negotiateLocale()` - Parse Accept-Language header
  - `SUPPORTED_LOCALES` - List of supported locales

## Future Enhancements

Potential improvements for future iterations:

1. **RTL Language Support** - Add directionality for future RTL languages
2. **Regional Variants** - Support region-specific variants (e.g., `en-IN`, `en-US`)
3. **Dynamic Locale Loading** - Load locale configuration from database
4. **A/B Testing** - Support locale-based experiments
5. **Analytics Integration** - Track locale preferences and switches

## Troubleshooting

### Cookie Not Persisting

**Symptom**: Cookie not present in subsequent requests

**Possible Causes**:
1. Browser blocks third-party cookies
2. SameSite=Strict prevents cookie in cross-origin scenarios
3. Missing domain configuration in production

**Solutions**:
- Verify browser cookie settings
- Check that requests are same-origin
- Ensure proper domain configuration in production

### Infinite Redirect Loop

**Symptom**: Browser shows "too many redirects" error

**Possible Causes**:
1. Middleware matcher incorrectly matching localized URLs
2. `extractLocaleFromPathname()` not recognizing valid locale

**Solutions**:
- Check middleware matcher configuration
- Verify locale extraction logic in `lib/utils/locale.ts`

### Wrong Locale Selected

**Symptom**: User redirected to unexpected locale

**Debugging Steps**:
1. Check NEXT_LOCALE cookie value in browser DevTools
2. Verify Accept-Language header in Network tab
3. Check that locale is in SUPPORTED_LOCALES array
4. Review middleware priority logic

## Performance Considerations

The middleware is optimized for performance:

1. **Fast Path Detection** - Localized URLs pass through immediately
2. **No External Calls** - All logic is in-memory
3. **Minimal Processing** - Simple string operations and header parsing
4. **Cookie Reuse** - Cookie value cached by browser for 1 year

**Expected Performance**: < 1ms execution time per request

## Security Considerations

The middleware implements several security best practices:

1. **HttpOnly Cookie** - Prevents XSS attacks from stealing locale preference
2. **SameSite=Strict** - Prevents CSRF attacks
3. **Sensitive Parameter Filtering** - Prevents leaking auth tokens in redirects
4. **Secure Flag in Production** - Ensures HTTPS-only transmission
5. **Locale Validation** - Only supported locales accepted from cookie

## Compliance

The middleware supports the framework's compliance requirements:

- **WCAG 2.2 Level AA** - Respects user language preferences
- **Privacy** - No personal data stored in locale cookie
- **Security** - Follows OWASP best practices for cookies
- **Performance** - Minimal impact on page load times

## References

- [Next.js Middleware Documentation](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [HTTP Cookie Specification (RFC 6265)](https://tools.ietf.org/html/rfc6265)
- [Accept-Language Header (RFC 7231)](https://tools.ietf.org/html/rfc7231#section-5.3.5)
- [SameSite Cookie Attribute](https://web.dev/samesite-cookies-explained/)
