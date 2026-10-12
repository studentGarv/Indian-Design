# Design Document: Indian Context Website Framework

## Overview

The Indian Context Website Framework is a comprehensive, production-ready Next.js application framework specifically designed for Indian digital contexts. It provides a complete implementation foundation addressing mobile-first access, multilingual support, low-bandwidth resilience, diverse digital literacy levels, and accessibility compliance (WCAG 2.2 AA).

### Core Design Principles

1. **Token-Driven Consistency**: All visual decisions flow from a hierarchical design token system (global → semantic → component-specific), ensuring maintainability and traceability
2. **Mobile-First Progressive Enhancement**: Core functionality works on 2G networks with low-end Android devices, enhanced progressively for better capabilities
3. **Language Parity**: Complete feature parity across all supported languages (English, Hindi, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Punjabi, Odia), never English-only features
4. **Accessibility Foundation**: WCAG 2.2 AA compliance built into every component, pattern, and template from the start
5. **Verifiable Trust**: Trust indicators backed by typed schemas requiring verification URLs and review dates, preventing unsubstantiated claims
6. **Performance Budget Discipline**: Hard bundle size limits (150KB initial JS per route), enforced via CI with no override without explicit approval
7. **Server-First Rendering**: Default to Server Components and static generation, isolating Client Components to small interactive islands
8. **Goal-Oriented Navigation**: Route structure follows user tasks, not organizational hierarchy

### Technology Stack

- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript 5+ (strict mode)
- **Styling**: Tailwind CSS 3+ with token-based theme extension
- **Component Library**: shadcn/ui (Radix UI primitives)
- **Internationalization**: next-intl with locale routing
- **Form Management**: React Hook Form + Zod validation
- **Authentication**: NextAuth/Auth.js (server-verified sessions)
- **State Management**: Server Components + URL state + React Query (client islands only)
- **Testing**: Vitest, React Testing Library, Playwright, axe-core
- **Build**: Next.js compiler, ESLint, Prettier, Husky

### Architecture Diagram

```mermaid
graph TB
    subgraph "User Layer"
        Browser[Browser/Device]
    end
    
    subgraph "CDN Layer"
        CDN[CDN/Edge]
    end
    
    subgraph "Next.js Application"
        Middleware[Middleware<br/>Locale Detection]
        AppRouter[App Router<br/>[locale] Routing]
        ServerComponents[Server Components<br/>Data Fetching]
        ClientIslands[Client Islands<br/>Interactivity]
    end
    
    subgraph "Data Layer"
        CMS[CMS/Content API]
        AuthService[Auth Service]
        UserDB[User Database]
        SearchAPI[Search API]
    end
    
    subgraph "Design System"
        Tokens[Design Tokens<br/>JSON → CSS]
        Primitives[UI Primitives<br/>shadcn/ui]
        Patterns[Pattern Components]
        Templates[Page Templates]
    end
    
    Browser --> CDN
    CDN --> Middleware
    Middleware --> AppRouter
    AppRouter --> ServerComponents
    AppRouter --> ClientIslands
    ServerComponents --> CMS
    ServerComponents --> AuthService
    ServerComponents --> UserDB
    ClientIslands --> SearchAPI
    ClientIslands --> AuthService
    
    ServerComponents --> Templates
    ClientIslands --> Templates
    Templates --> Patterns
    Patterns --> Primitives
    Primitives --> Tokens
```



## Architecture

### Token System Architecture

The design token system implements a three-tier hierarchy ensuring consistency, maintainability, and design-development alignment.

#### Token Hierarchy

```
Global Tokens (Raw Values)
    ↓
Semantic Tokens (Purpose-Based Aliases)
    ↓
Component Consumption (Via Tailwind/CSS Variables)
```

**Global Tokens** define raw values:
- Colors: Primary (navy), secondary (teal), accents (berry, amber, violet, sky), neutrals (0-950 scale), status (success, warning, error, info, pending)
- Typography: Font families (multi-script support), sizes (xs-4xl), weights (regular-bold), line heights, letter spacing
- Spacing: 4px-based scale (0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20)
- Radius: none, sm, md, lg, xl, full
- Shadows: sm, md, lg, xl
- Motion: duration (fast, normal, slow), easing (ease-in, ease-out, ease-in-out)
- Breakpoints: xs (0), sm (480px), md (768px), lg (1024px), xl (1280px)
- Z-index: base (0), dropdown (10), sticky (20), overlay (30), modal (40), toast (50)

**Semantic Tokens** provide purpose-based aliases:
```typescript
// Example semantic token structure
{
  "color": {
    "text": {
      "primary": "var(--color-neutral-950)",
      "secondary": "var(--color-neutral-700)",
      "inverse": "var(--color-neutral-0)"
    },
    "action": {
      "primary": {
        "bg": "var(--color-primary-600)",
        "bgHover": "var(--color-primary-700)",
        "text": "var(--color-neutral-0)"
      }
    },
    "surface": {
      "base": "var(--color-neutral-0)",
      "elevated": "var(--color-neutral-50)"
    }
  }
}
```

**Theme Support**: Light and dark themes via CSS custom properties:
```css
:root {
  --color-text-primary: var(--color-neutral-950);
  --color-surface-base: var(--color-neutral-0);
}

[data-theme="dark"] {
  --color-text-primary: var(--color-neutral-50);
  --color-surface-base: var(--color-neutral-900);
}
```

#### Token Build Pipeline

```
/tokens/
  colors.json
  typography.json
  spacing.json
  ...
    ↓ (scripts/build-tokens.ts)
/styles/tokens.css (generated)
    ↓ (import in app/layout.tsx)
Tailwind config extends theme
    ↓
Components consume via Tailwind classes
```

**Build Script Requirements**:
- Read JSON token files from `/tokens` directory
- Generate CSS custom properties in `/styles/tokens.css`
- Support theme variants (light/dark)
- Validate token references (prevent dangling references)
- Run automatically in build pipeline before Next.js build

**Component Consumption Rules**:
- Components MUST consume only semantic tokens, never raw global values
- Use Tailwind classes referencing extended theme: `bg-action-primary-bg`
- Direct CSS variable usage only when Tailwind class unavailable: `style={{ color: 'var(--color-text-primary)' }}`

#### Contrast Compliance

All token combinations MUST meet WCAG 2.2 AA contrast requirements:
- Normal text (< 18px / 14px bold): 4.5:1 minimum
- Large text (≥ 18px / 14px bold): 3:1 minimum
- UI components and graphics: 3:1 minimum
- Automated validation via contrast-check script on any token value change

### Next.js App Router Structure

#### Route Organization

```
app/
  [locale]/                    # Dynamic locale segment
    layout.tsx                 # Root layout with locale provider
    page.tsx                   # Homepage
    
    (marketing)/               # Route group: marketing layout
      about/page.tsx
      pricing/page.tsx
    
    tasks/                     # Task directory listing
      page.tsx
      [taskId]/page.tsx
    
    search/                    # Search functionality
      page.tsx
    
    help/                      # Help center
      page.tsx
      [articleId]/page.tsx
    
    trust/                     # Trust/verification info
      page.tsx
    
    account/                   # Account dashboard (protected)
      layout.tsx               # Account navigation
      page.tsx                 # Overview
      activity/page.tsx
      security/page.tsx
      privacy/page.tsx
      preferences/page.tsx
      support/page.tsx
    
    (auth)/                    # Route group: auth layout
      sign-in/page.tsx
      sign-up/page.tsx
      reset-password/page.tsx
    
    error.tsx                  # Error boundary
    not-found.tsx              # 404 page
    loading.tsx                # Loading UI
    
  api/                         # API routes (no locale segment)
    auth/[...nextauth]/route.ts
    search/route.ts
    health/route.ts
    
  sitemap.ts                   # Sitemap generation
  robots.txt                   # Robots.txt generation
  global-error.tsx             # Global error boundary
  
middleware.ts                  # Locale detection/redirect
```

#### Rendering Strategy by Route Type

| Route Type | Strategy | Rationale |
|------------|----------|-----------|
| Homepage, Content Pages | ISR (revalidate: 3600s) | Static with periodic updates |
| Help Articles, Trust Pages | Static | Rarely change, pre-render all |
| Account Pages | Dynamic | User-specific, always fresh |
| Search Results | Dynamic | Query-dependent, personalized |
| Auth Pages | Static | Form UI doesn't change |
| Task Forms | Dynamic (ISR hybrid) | Form UI static, prefill data dynamic |

#### Middleware: Locale Detection

```typescript
// middleware.ts architecture
export function middleware(request: NextRequest) {
  // 1. Check for locale in URL path
  const pathnameLocale = extractLocaleFromPathname(request.nextUrl.pathname);
  if (pathnameLocale) return NextResponse.next();
  
  // 2. Check for locale in cookie
  const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value;
  
  // 3. Check Accept-Language header
  const headerLocale = negotiateLocale(request.headers.get('accept-language'));
  
  // 4. Fallback to default locale
  const locale = cookieLocale || headerLocale || defaultLocale;
  
  // 5. Redirect to localized path
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${url.pathname}`;
  return NextResponse.redirect(url);
}
```

**Locale Preservation Rules**:
- Store locale preference in HTTP-only cookie with 1-year expiration
- Preserve route path when switching languages: `/en/help/article-5` → `/hi/help/article-5`
- Preserve safe query parameters: pagination, filters, sort order
- Do NOT preserve: authentication tokens, sensitive form data in URLs
- Redirect to authenticated route after sign-in with preserved return URL and safe state

### Component Architecture

#### Component Hierarchy

```
Templates (Page-Level Compositions)
    ↓ compose
Patterns (Domain-Specific Components)
    ↓ compose
Primitives (UI Building Blocks)
    ↓ consume
Design Tokens (Visual Decisions)
```

#### Primitive Components (components/ui/)

Primitives wrap shadcn/ui components with token-based styling and accessibility enhancements:

**Button Component Design**:
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'icon';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  // ... standard button props
}

// Token-based styling
const variants = {
  primary: 'bg-action-primary-bg hover:bg-action-primary-bgHover text-action-primary-text',
  secondary: 'bg-action-secondary-bg hover:bg-action-secondary-bgHover text-action-secondary-text',
  // ...
};

const sizes = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-12 px-6 text-lg',
};

// Accessibility requirements
- Minimum height 44px (touch target)
- Visible focus ring: ring-2 ring-focus ring-offset-2
- Disabled state: aria-disabled, reduced opacity, pointer-events-none
- Loading state: aria-busy, spinner icon, disabled interaction
```

**Input Component Design**:
```typescript
interface InputProps {
  type: 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'search';
  label: string;          // Required, never placeholder-only
  helpText?: string;
  errorMessage?: string;
  required?: boolean;
  prefix?: React.ReactNode;  // Icon or text prefix
  suffix?: React.ReactNode;  // Icon or text suffix
  // ... standard input props
}

// Accessibility requirements
- label with htmlFor matching input id
- aria-describedby connecting helpText and errorMessage
- aria-invalid when errorMessage present
- aria-required when required
- Visible focus ring
- Password type: show/hide toggle with aria-label
```

**Select Component Design**:
- Default: Native `<select>` for performance and accessibility
- Searchable variant: shadcn Command + Popover for lists > 15 options
- Mobile: Native select with large touch target
- Keyboard: Arrow keys, type-ahead, Enter to select, Escape to close
- Accessibility: Proper label association, aria-expanded, aria-controls

#### Pattern Components (components/patterns/)

Pattern components solve domain-specific problems by composing primitives:

**Header Component Design**:
```typescript
interface HeaderProps {
  variant: 'default' | 'authenticated' | 'task-focused' | 'compact-sticky';
  user?: User;  // Present when authenticated
  currentLocale: string;
  onLocaleChange: (locale: string) => void;
}

// Variants
- default: Logo, navigation, language, help, account/sign-in
- authenticated: Same + user menu with account dropdown
- task-focused: Logo, back/cancel, help only (minimal distraction)
- compact-sticky: Compressed version on scroll

// Accessibility requirements
- <header> landmark
- Skip to content link (first focusable element)
- Navigation with aria-current="page" on active route
- Dropdown menus: aria-expanded, aria-controls, keyboard navigation
- Mobile menu: focus trap, Escape to close, return focus to trigger
```

**Mobile_Nav Component Design**:
```typescript
interface MobileNavProps {
  items: Array<{
    label: string;
    href: string;
    icon: React.ComponentType;
  }>;  // 3-5 items max
  currentPath: string;
}

// Layout
- position: fixed bottom-0
- Safe area insets: padding-bottom: env(safe-area-inset-bottom)
- Height: 64px + safe area
- Background: elevated surface with top border
- Grid layout: equal width items

// Accessibility requirements
- <nav> with aria-label="Primary"
- Items: icon + text label (never icon-only)
- Current: aria-current="page" + visual treatment
- Touch targets: 44px minimum height
```

**Trust_Indicator Component Design**:
```typescript
interface TrustIndicatorProps {
  operator: {
    name: string;
    logo?: string;
    affiliation?: string;
  };
  verification: {
    url: string;              // Required: Verifiable source
    lastReviewed: Date;       // Required: Freshness indicator
  };
  regulatory?: {
    body: string;
    license: string;
    verificationUrl: string;
  };
  contact: {
    phone?: string;
    email?: string;
    availability?: string;
  };
}

// Schema Enforcement
- TypeScript interface enforces required verification fields
- Runtime validation via Zod schema
- Build-time validation: no render without verification URL + date
- Display: Operator name, verification link, last reviewed date
- Never: Generic security badges, unverifiable claims, decorative trust elements
```

**Form_Field Wrapper Design**:
```typescript
interface FormFieldProps {
  name: string;
  label: string;
  required?: boolean;
  helpText?: string;
  children: React.ReactElement;  // Input, Select, Textarea, etc.
  // React Hook Form integration
  control: Control<any>;
  rules?: RegisterOptions;
}

// Automatically wires
- <label htmlFor={id}>{label}{required && ' *'}</label>
- aria-describedby={`${id}-help ${id}-error`}
- aria-invalid={!!error}
- aria-required={required}
- Help text with id={`${id}-help`}
- Error message with id={`${id}-error`} role="alert"

// Usage
<FormField name="email" label="Email Address" required helpText="We'll send confirmation here" control={control}>
  <Input type="email" />
</FormField>
```

#### Page Templates (components/templates/)

Templates compose patterns and primitives into complete page layouts:

**Form_Template Design**:
```typescript
interface FormTemplateProps {
  title: string;
  purpose: string;                    // Plain-language explanation
  dataUseExplanation: string;         // What happens with submitted data
  steps?: Array<{ label: string }>;   // Multi-step indicator
  currentStep?: number;
  onSubmit: (data: any) => Promise<void>;
  onCancel: () => void;
  children: React.ReactNode;          // Form fields
}

// Structure
<PageShell variant="task-focused">
  <main id="main-content">
    <Container size="reading" className="py-8">
      {/* Title and purpose */}
      <h1>{title}</h1>
      <p className="text-secondary">{purpose}</p>
      
      {/* Data use explanation */}
      <Alert variant="info">
        <InfoIcon />
        <p>{dataUseExplanation}</p>
      </Alert>
      
      {/* Multi-step indicator */}
      {steps && <FormStepper steps={steps} current={currentStep} />}
      
      {/* Form content */}
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Error summary (appears on submit if errors) */}
        <ErrorSummary errors={errors} />
        
        {/* Form fields from children */}
        {children}
        
        {/* Actions */}
        <div className="flex gap-3">
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {isLastStep ? 'Submit' : 'Continue'}
          </Button>
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Container>
  </main>
</PageShell>
```

**Listing_Template Design**:
```typescript
interface ListingTemplateProps {
  title: string;
  items: Array<any>;
  renderItem: (item: any) => React.ReactNode;
  filters?: React.ReactNode;
  emptyState: React.ReactNode;
  pagination?: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
  };
}

// Layout (responsive)
<PageShell>
  <main id="main-content">
    <Container>
      <h1>{title}</h1>
      
      {/* Desktop: Sidebar filters, Mobile: Sheet drawer */}
      <div className="lg:grid lg:grid-cols-[240px_1fr] gap-6">
        {/* Filters */}
        <aside className="hidden lg:block">
          {filters}
        </aside>
        
        {/* Mobile filters trigger */}
        <div className="lg:hidden">
          <Button onClick={openFiltersSheet}>
            <FilterIcon /> Filters
          </Button>
        </div>
        
        {/* Results */}
        <div>
          {items.length > 0 ? (
            <>
              {/* Result count (announced to screen readers) */}
              <div aria-live="polite" aria-atomic="true">
                {items.length} results
              </div>
              
              {/* Item list */}
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={item.id}>{renderItem(item)}</li>
                ))}
              </ul>
              
              {/* Pagination */}
              {pagination && <Pagination {...pagination} />}
            </>
          ) : (
            emptyState
          )}
        </div>
      </div>
    </Container>
  </main>
</PageShell>
```



## Data Models

### Design Token Schema

```typescript
// Global Token Structure
interface GlobalTokens {
  colors: {
    primary: Record<number, string>;      // 50-950 scale
    secondary: Record<number, string>;
    accents: {
      berry: Record<number, string>;
      amber: Record<number, string>;
      violet: Record<number, string>;
      sky: Record<number, string>;
    };
    neutral: Record<number, string>;      // 0-950 scale
    status: {
      success: Record<number, string>;
      warning: Record<number, string>;
      error: Record<number, string>;
      info: Record<number, string>;
      pending: Record<number, string>;
    };
  };
  typography: {
    fontFamily: {
      base: string;
      mono: string;
    };
    fontSize: Record<string, string>;     // xs, sm, base, lg, xl, 2xl, 3xl, 4xl
    fontWeight: Record<string, number>;   // regular: 400, medium: 500, semibold: 600, bold: 700
    lineHeight: Record<string, number>;   // tight, normal, relaxed, loose
    letterSpacing: Record<string, string>;
  };
  spacing: Record<number, string>;        // 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20
  radius: Record<string, string>;         // none, sm, md, lg, xl, full
  shadow: Record<string, string>;         // sm, md, lg, xl
  motion: {
    duration: Record<string, string>;     // fast, normal, slow
    easing: Record<string, string>;       // ease-in, ease-out, ease-in-out
  };
  breakpoint: Record<string, string>;     // xs, sm, md, lg, xl
  zIndex: Record<string, number>;         // base, dropdown, sticky, overlay, modal, toast
}

// Semantic Token Structure
interface SemanticTokens {
  color: {
    text: {
      primary: string;
      secondary: string;
      tertiary: string;
      inverse: string;
      disabled: string;
      link: string;
      linkHover: string;
    };
    action: {
      primary: { bg: string; bgHover: string; text: string; border: string; };
      secondary: { bg: string; bgHover: string; text: string; border: string; };
      tertiary: { bg: string; bgHover: string; text: string; border: string; };
      destructive: { bg: string; bgHover: string; text: string; border: string; };
    };
    surface: {
      base: string;
      elevated: string;
      overlay: string;
      inverse: string;
    };
    border: {
      default: string;
      subtle: string;
      emphasis: string;
    };
    status: {
      success: { bg: string; text: string; border: string; };
      warning: { bg: string; text: string; border: string; };
      error: { bg: string; text: string; border: string; };
      info: { bg: string; text: string; border: string; };
      pending: { bg: string; text: string; border: string; };
    };
    focus: string;
  };
}
```

### Route Schema

```typescript
// Route Configuration
interface Route {
  path: string;
  localized: boolean;               // Includes [locale] segment
  protected: boolean;               // Requires authentication
  renderStrategy: 'static' | 'isr' | 'dynamic';
  revalidate?: number;              // Seconds (ISR only)
  metadata: {
    title: string;                  // Internationalized
    description: string;            // Internationalized
    robots?: 'index' | 'noindex';
  };
}

// Locale Configuration
interface LocaleConfig {
  code: string;                     // 'en', 'hi', 'ta', etc.
  name: string;                     // 'English', 'हिंदी', 'தமிழ்'
  nativeName: string;               // Self-referential name
  direction: 'ltr' | 'rtl';
  fontSubset: string[];             // Required font subsets
  dateFormat: string;               // Locale-specific format
  currencyFormat: string;
}
```

### Component Props Schema

```typescript
// Trust Indicator Schema (enforced)
interface TrustIndicatorData {
  operator: {
    name: string;
    logo?: string;
    affiliation?: string;
  };
  verification: {
    url: string;                    // REQUIRED: Verifiable source
    lastReviewed: Date;             // REQUIRED: Freshness indicator
  };
  regulatory?: {
    body: string;
    license: string;
    verificationUrl: string;
  };
  contact: {
    phone?: string;
    email?: string;
    availability?: string;
  };
}

// Pricing Block Schema (enforced)
interface PricingData {
  amount: number;
  currency: string;                 // ISO 4217 code
  taxNote: string;                  // REQUIRED: Tax disclosure
  termsUrl: string;                 // REQUIRED: Terms and conditions link
  eligibility?: string;             // Eligibility criteria
  breakdown?: Array<{
    label: string;
    amount: number;
  }>;
}

// Form Field Schema
interface FormFieldConfig {
  name: string;
  type: 'text' | 'email' | 'password' | 'tel' | 'number' | 'date' | 'select' | 'checkbox' | 'radio' | 'textarea';
  label: string;                    // REQUIRED: Never placeholder-only
  required: boolean;
  helpText?: string;
  validation: {
    pattern?: RegExp;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
    custom?: (value: any) => boolean | string;
  };
  conditional?: {
    dependsOn: string;              // Another field name
    condition: (value: any) => boolean;
  };
}

// Multi-Step Form Schema
interface FormStepConfig {
  id: string;
  label: string;
  fields: FormFieldConfig[];
  validation: ZodSchema;
}

interface FormState {
  currentStep: number;
  data: Record<string, any>;
  errors: Record<string, string[]>;
  touched: Record<string, boolean>;
  isDraft: boolean;
  draftId?: string;                 // Server-side draft reference
}
```

### User and Session Schema

```typescript
// User Model
interface User {
  id: string;
  email: string;
  name?: string;
  locale: string;                   // Preferred language
  createdAt: Date;
  lastLoginAt: Date;
  preferences: {
    notifications: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
    accessibility: {
      reducedMotion: boolean;
      highContrast: boolean;
      textSize: 'default' | 'large' | 'xlarge';
    };
  };
}

// Session Model
interface Session {
  user: User;
  accessToken: string;
  expiresAt: Date;
}

// Authentication State
interface AuthState {
  status: 'loading' | 'authenticated' | 'unauthenticated';
  session: Session | null;
}
```

### Search Schema

```typescript
// Search Query
interface SearchQuery {
  query: string;
  locale: string;
  filters?: {
    type?: Array<'task' | 'help' | 'trust' | 'content'>;
    language?: string[];
    dateRange?: { start: Date; end: Date; };
  };
  pagination: {
    page: number;
    pageSize: number;
  };
}

// Search Result
interface SearchResult {
  id: string;
  type: 'task' | 'help' | 'trust' | 'content';
  title: string;
  excerpt: string;
  url: string;
  language: string;
  relevance: number;
  metadata?: {
    category?: string;
    lastUpdated?: Date;
  };
}

// Search Response
interface SearchResponse {
  results: SearchResult[];
  total: number;
  page: number;
  pageSize: number;
  suggestions?: string[];           // Alternative queries (zero-result recovery)
}
```

### Help and Support Schema

```typescript
// Help Article
interface HelpArticle {
  id: string;
  title: string;
  content: string;                  // Markdown content
  category: string;
  locale: string;
  availableLocales: string[];
  keywords: string[];
  lastUpdated: Date;
  views: number;
}

// Support Case
interface SupportCase {
  id: string;
  userId: string;
  subject: string;
  description: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  channel: 'chat' | 'phone' | 'email';
  createdAt: Date;
  updatedAt: Date;
  messages: Array<{
    id: string;
    sender: 'user' | 'agent';
    content: string;
    timestamp: Date;
  }>;
  context?: {                       // Preserved with user consent
    page: string;
    error?: string;
    userAgent: string;
  };
}
```

## Error Handling

### Error Classification

The framework categorizes errors into recoverable and non-recoverable types with appropriate user feedback and recovery paths.

#### Error Types and Handling Strategy

| Error Type | Severity | User Experience | Recovery Action | Logging |
|------------|----------|-----------------|-----------------|---------|
| Network Timeout | Recoverable | Toast notification, retry button | Automatic retry (3 attempts), then manual | Info |
| Validation Error | Recoverable | Inline field error, error summary | User corrects input | Warning |
| Authentication Expired | Recoverable | Modal explaining session expired | Redirect to sign-in with return URL | Info |
| Permission Denied | Semi-recoverable | Error page with explanation | Contact support, sign in with correct account | Warning |
| Server Error (500) | Recoverable | Error page with retry | Retry action, preserved context | Error |
| Not Found (404) | Non-recoverable | Not found page with navigation | Suggested alternatives, search, home link | Info |
| Client Error (JS Exception) | Potentially recoverable | Error boundary fallback UI | Reload page, report error | Error |
| Form Submission Failed | Recoverable | Error summary, preserved data | Review errors, retry submission | Warning |

### Error Boundary Implementation

```typescript
// Error Boundary Strategy
// 1. Global Error Boundary (app/global-error.tsx)
//    - Catches all unhandled errors
//    - Displays full-page error UI
//    - Provides reload and home navigation
//    - Reports to error tracking service

// 2. Route Error Boundary (app/[locale]/error.tsx)
//    - Catches errors within localized routes
//    - Preserves header/footer navigation
//    - Displays error explanation
//    - Provides retry and navigation options

// 3. Component Error Boundary (custom)
//    - Wraps critical interactive islands
//    - Fails gracefully without breaking page
//    - Displays inline error state
//    - Logs error details

// Error UI Requirements
interface ErrorStateProps {
  title: string;                    // "Something went wrong"
  message: string;                  // Specific, non-blaming explanation
  errorCode?: string;               // Reference number for support
  recoveryActions: Array<{
    label: string;
    onClick: () => void;
  }>;
  showContactSupport: boolean;
  preservedContext?: {              // Disclosed to user
    page: string;
    timestamp: Date;
    errorMessage: string;
  };
}
```

### Form Error Handling

```typescript
// Form Validation Error Flow
// 1. Client-side validation (immediate feedback)
//    - On blur: validate individual field
//    - Show checkmark (valid) or error message (invalid)
//    - Bind error via aria-describedby

// 2. Submit validation (comprehensive check)
//    - Validate all fields via Zod schema
//    - Collect all errors
//    - Display error summary at top of form
//    - Focus error summary
//    - Link each error to corresponding field
//    - Set aria-invalid on invalid fields

// 3. Server-side validation (authoritative)
//    - Server validates submitted data
//    - Returns validation errors
//    - Client displays errors same as (2)
//    - Server errors override client validation

// Error Message Requirements
- Specific: "Email address is required" not "Invalid input"
- Non-blaming: "Date must be in future" not "You entered wrong date"
- Actionable: "Password must be at least 8 characters" not "Invalid password"
- Localized: Error messages in user's selected language
```

### Network Error Handling

```typescript
// Network Error Strategy
interface NetworkErrorHandling {
  timeout: number;                  // 10 seconds for API calls
  retryAttempts: number;           // 3 automatic retries
  retryDelay: number;              // 1 second between retries (exponential backoff)
  fallbackUI: React.ReactNode;     // Display after retry exhaustion
  offlineDetection: boolean;       // Navigator.onLine check
}

// Implementation
async function fetchWithRetry(url: string, options: RequestInit) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);
      
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      
      clearTimeout(timeout);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      if (attempt === 3) {
        // Final attempt failed
        throw error;
      }
      // Exponential backoff
      await sleep(1000 * Math.pow(2, attempt - 1));
    }
  }
}

// User Feedback
- Attempt 1-3: Loading spinner, no message
- After attempt 3: "Connection is slow. Still trying..." (toast)
- After timeout: Error state with "Retry" button
- Offline: "You appear to be offline. Changes will sync when reconnected."
```

### Draft Persistence for Data Loss Prevention

```typescript
// Form Draft Persistence Strategy
// Goal: Prevent data loss on connection drop, session expiration, or accidental navigation

// Authenticated Users
// - Save draft to server on field blur (debounced 1s)
// - Encrypt sensitive fields server-side
// - Associate draft with user ID and form ID
// - Resume draft on return to form
// - Expire drafts after 30 days

// Guest Users
// - Save non-sensitive fields to sessionStorage
// - Clear on successful submission
// - Clear on session end
// - Never persist: passwords, payment info, identity numbers

interface FormDraft {
  formId: string;
  userId?: string;                  // Present if authenticated
  data: Record<string, any>;        // Form field values
  step: number;                     // Multi-step forms
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
}

// Draft Resume Flow
// 1. User returns to form
// 2. Check for draft (server if authenticated, sessionStorage if guest)
// 3. If found: Display "Resume your progress?" prompt
// 4. User confirms: Restore field values, navigate to last step
// 5. User declines: Start fresh form
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Applicability of Property-Based Testing

This framework is **primarily an infrastructure and UI project**, consisting of:
- Design token system (configuration)
- Next.js routing and page templates (UI rendering)
- Component library (React UI components)
- Build tooling and configuration

According to property-based testing best practices, **PBT is NOT appropriate** for:
- **UI rendering and layout** (React components, HTML templates) → Use snapshot tests and visual regression tests
- **Infrastructure configuration** (Next.js config, routing setup) → Use integration tests and smoke tests
- **Build tooling** (token generation, bundle analysis) → Use integration tests verifying build outputs
- **Component documentation** (TypeScript interfaces) → Use type checking and documentation audits

**PBT IS appropriate** for only a small subset of this framework: pure logic functions with universal properties. After systematic analysis of all 21 requirement areas, only **2 areas** have clear property test applicability.

### Property 1: URL State Serialization Round-Trip

*For any* valid filter/sort/pagination state object, serializing to URL searchParams and then parsing back SHALL produce an equivalent state object.

**Validates: Requirements 16.5**

**Rationale**: URL state encoding/decoding is pure transformation logic independent of framework concerns. Round-trip property ensures no data loss in the serialization process.

**Test Strategy**:
- Generate random state objects: `{ filters: {...}, sort: {...}, page: number }`
- Serialize to URLSearchParams
- Parse back to state object
- Assert deep equality with original state
- Run 100 iterations with varying state structures

### Property 2: Sensitive Data Filtering in Draft Persistence

*For any* form data object containing both sensitive and non-sensitive fields, client-side draft persistence SHALL exclude all fields matching the sensitive field criteria (passwords, payment details, identity numbers).

**Validates: Requirements 16.11**

**Rationale**: Draft persistence must never store sensitive data client-side. Universal property ensures filtering logic correctly identifies and excludes sensitive fields regardless of form structure.

**Test Strategy**:
- Define sensitive field patterns: `password`, `paymentCard`, `identityNumber`, etc.
- Generate random form data objects with mix of field types
- Run client-side persistence filter
- Assert no sensitive fields present in persisted data
- Assert non-sensitive fields preserved
- Run 100 iterations with varying form structures

### Testing Strategy for Non-PBT Requirements

Since PBT applies to only 2 requirements, the framework requires **alternative testing strategies**:

**UI Components** (Requirements 7, 8, 9):
- Snapshot tests for all primitives, patterns, and templates
- Visual regression tests using Storybook + Chromatic
- Accessibility tests using axe-core (automated)
- Manual screen reader testing (VoiceOver, NVDA)
- Keyboard navigation tests using Playwright

**Configuration and Infrastructure** (Requirements 1, 2, 18, 20):
- Integration tests for token build pipeline (JSON → CSS generation)
- Integration tests for locale middleware with representative examples
- Bundle size analysis in CI with hard limits
- Environment variable validation tests with valid/invalid configs
- Build failure tests (verify pipeline fails on errors)

**Internationalization** (Requirements 4, 13):
- Pseudo-locale tests for text expansion/clipping
- Font subset loading verification per locale
- Translation completeness tests (no missing keys)
- Locale switching integration tests with preserved state
- Date/currency/number formatting tests per locale

**Forms** (Requirements 10):
- React Hook Form integration tests with Zod schemas
- Validation error tests (client-side and server-side)
- Draft persistence integration tests (sessionStorage and API)
- Multi-step form state machine tests
- Keyboard navigation E2E tests

**Accessibility** (Requirements 3):
- Automated axe-core tests on all pages (zero critical/serious violations)
- Color contrast validation on all token combinations (WCAG 2.2 AA)
- Focus indicator presence tests
- Semantic HTML structure tests (landmarks, headings)
- ARIA attribute correctness tests
- Manual testing with assistive technologies

**Performance** (Requirements 6):
- Lighthouse CI in pipeline (Performance ≥80, Accessibility ≥95)
- Bundle size budget enforcement per route
- Image optimization verification (next/image usage)
- Font loading performance tests (subsetting, display: swap)
- Slow-3G network simulation tests for critical flows

**Trust and Security** (Requirements 11):
- Schema validation tests for Trust_Indicator (requires verification URL + date)
- Schema validation tests for Pricing_Block (requires tax note + terms URL)
- Session management security tests (HTTP-only cookies, CSRF protection)
- Authentication flow integration tests (sign-in, sign-out, session expiry)

**Help and Support** (Requirements 12):
- Search functionality integration tests (multilingual, fuzzy matching)
- Help article rendering tests
- Support case state management tests
- Context preservation tests (with user consent)

**Routing and Navigation** (Requirements 2, 15):
- Route protection tests (authentication required)
- Breadcrumb generation tests
- Skip-to-content link presence tests
- Mobile/desktop navigation rendering tests
- Current page indication tests (aria-current)

**State Management** (Requirements 16):
- Server Component data fetching tests (cache directives)
- React Query integration tests for client islands
- Form state persistence tests (authenticated vs guest)
- Locale state preservation tests
- Error boundary tests

### Test Coverage Requirements

The framework SHALL achieve:
- **Unit test coverage**: ≥80% for utility functions and hooks
- **Component test coverage**: 100% of primitives, patterns, and templates rendered with variants
- **Accessibility test coverage**: 100% of pages run through axe-core with zero critical/serious violations
- **Integration test coverage**: All critical user flows (sign-up, authentication, form submission, language switching)
- **E2E test coverage**: Smoke tests for all page templates, critical flows in multiple locales
- **Visual regression coverage**: All components in Storybook with light/dark theme variants



## Testing Strategy

### Testing Philosophy

The framework implements a **multi-layered testing strategy** appropriate for infrastructure and UI projects:

1. **Type Safety** (compile-time): TypeScript strict mode catches type errors before runtime
2. **Unit Tests** (logic isolation): Pure functions and utilities tested in isolation
3. **Component Tests** (rendering verification): Components tested with props, variants, and accessibility
4. **Integration Tests** (system interaction): Multi-component flows and API interactions
5. **E2E Tests** (user flows): Critical paths tested in realistic browser environment
6. **Visual Regression** (UI consistency): Screenshot comparison for design system stability
7. **Performance Tests** (budget enforcement): Lighthouse CI and bundle analysis
8. **Accessibility Tests** (WCAG compliance): Automated axe-core and manual screen reader testing

### Test Pyramid for This Framework

```
                 E2E Tests
               (10-15 tests)
          Manual Accessibility
            Testing (ongoing)
              
         Integration Tests
           (50-70 tests)
          Visual Regression
           (per component)
              
       Component Tests
         (200-300 tests)
     Accessibility (axe-core)
       
    Unit Tests + Type Checking
       (100-150 tests)
```

### Unit Testing

**Scope**: Pure utility functions, hooks, formatters, validators

**Tools**: Vitest, @testing-library/react

**Examples**:
- Token contrast calculator: `calculateContrast(color1, color2) => number`
- Locale negotiation: `negotiateLocale(acceptLanguage, supportedLocales) => string`
- URL state serialization: `serializeFilters(state) => URLSearchParams`
- Sensitive field detection: `isSensitiveField(fieldName) => boolean`
- Date/currency formatting wrappers around Intl APIs

**Coverage Target**: ≥80% line coverage

**Naming Convention**: `{functionName}.test.ts`

### Component Testing

**Scope**: All primitives (components/ui/), patterns (components/patterns/), and key compositions

**Tools**: Vitest, @testing-library/react, jest-axe

**Test Categories**:

1. **Render Tests**: Component renders without errors with required props
2. **Variant Tests**: All variant/size/state combinations render correctly
3. **Prop Tests**: Props control appearance and behavior as expected
4. **Accessibility Tests**: 
   - Automated axe-core scan (zero violations)
   - Keyboard navigation (Tab, Enter, Escape, Arrows)
   - Screen reader text (aria-labels, roles, live regions)
   - Focus management (focus trap, focus return)
5. **Interaction Tests**: User events trigger expected callbacks
6. **Token Integration**: Components use correct semantic tokens

**Example Test Structure**:
```typescript
// Button.test.tsx
describe('Button', () => {
  describe('Rendering', () => {
    it('renders with required props', () => {
      render(<Button>Click me</Button>);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });
  
  describe('Variants', () => {
    it.each(['primary', 'secondary', 'tertiary', 'destructive'])
      ('renders %s variant with correct styles', (variant) => {
        render(<Button variant={variant}>Test</Button>);
        const button = screen.getByRole('button');
        expect(button).toHaveClass(`variant-${variant}`);
      });
  });
  
  describe('Accessibility', () => {
    it('has no axe violations', async () => {
      const { container } = render(<Button>Accessible</Button>);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
    
    it('has visible focus indicator', () => {
      render(<Button>Focus me</Button>);
      const button = screen.getByRole('button');
      button.focus();
      expect(button).toHaveClass('ring-2', 'ring-focus');
    });
    
    it('announces loading state to screen readers', () => {
      render(<Button loading>Loading</Button>);
      expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
    });
  });
  
  describe('Interactions', () => {
    it('calls onClick when clicked', async () => {
      const onClick = vi.fn();
      render(<Button onClick={onClick}>Click</Button>);
      await userEvent.click(screen.getByRole('button'));
      expect(onClick).toHaveBeenCalledOnce();
    });
    
    it('does not call onClick when disabled', async () => {
      const onClick = vi.fn();
      render(<Button onClick={onClick} disabled>Disabled</Button>);
      await userEvent.click(screen.getByRole('button'));
      expect(onClick).not.toHaveBeenCalled();
    });
  });
});
```

**Coverage Target**: 100% of primitives and patterns tested with all variants

### Integration Testing

**Scope**: Multi-component interactions, API integration, middleware behavior

**Tools**: Vitest, MSW (Mock Service Worker) for API mocking

**Test Categories**:

1. **Locale Middleware**: Cookie/header detection, redirection logic
2. **Authentication Flow**: Sign-in, session management, protected routes
3. **Form Submission**: Validation, error handling, draft persistence
4. **Search**: Query processing, result rendering, zero-result recovery
5. **Language Switching**: Route preservation, draft persistence, font loading
6. **Draft Persistence**: Save to sessionStorage/API, restore on return
7. **Token Build Pipeline**: JSON → CSS generation, theme switching
8. **Error Boundaries**: Error catching, fallback UI rendering

**Example Test Structure**:
```typescript
// locale-middleware.test.ts
describe('Locale Middleware', () => {
  it('redirects to locale from cookie when present', () => {
    const request = new NextRequest('http://localhost/about', {
      cookies: { NEXT_LOCALE: 'hi' }
    });
    const response = middleware(request);
    expect(response.url).toContain('/hi/about');
  });
  
  it('falls back to Accept-Language when no cookie', () => {
    const request = new NextRequest('http://localhost/about', {
      headers: { 'Accept-Language': 'ta-IN,ta;q=0.9' }
    });
    const response = middleware(request);
    expect(response.url).toContain('/ta/about');
  });
  
  it('uses default locale when no cookie or header', () => {
    const request = new NextRequest('http://localhost/about');
    const response = middleware(request);
    expect(response.url).toContain('/en/about');
  });
  
  it('preserves query parameters during redirect', () => {
    const request = new NextRequest('http://localhost/search?q=test&page=2');
    const response = middleware(request);
    expect(response.url).toContain('?q=test&page=2');
  });
});
```

### End-to-End Testing

**Scope**: Critical user flows in realistic browser environment

**Tools**: Playwright

**Critical Flows**:
1. **Homepage → Task Form → Submission**: Complete task flow start to finish
2. **Authentication**: Sign-up, sign-in, password reset, sign-out
3. **Language Switching**: Change language on various pages, verify persistence
4. **Search**: Search query → results → detail page navigation
5. **Help**: Browse help center, search articles, contact support
6. **Account Dashboard**: View activity, change preferences, manage security
7. **Form Drafts**: Enter partial form, navigate away, return, resume draft
8. **Error Recovery**: Trigger error, use recovery actions

**Test Structure**:
```typescript
// task-submission.spec.ts
test('user can complete task form and receive confirmation', async ({ page }) => {
  // Navigate to homepage
  await page.goto('/en');
  
  // Click primary task button
  await page.click('text=Apply for Service');
  
  // Fill form fields
  await page.fill('input[name="name"]', 'Test User');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="phone"]', '9876543210');
  
  // Submit form
  await page.click('button[type="submit"]');
  
  // Verify success message
  await expect(page.locator('text=Application submitted successfully')).toBeVisible();
  
  // Verify reference number displayed
  await expect(page.locator('[data-testid="reference-number"]')).toBeVisible();
});

test('form preserves draft on navigation away', async ({ page }) => {
  await page.goto('/en/apply');
  
  // Fill partial form
  await page.fill('input[name="name"]', 'Draft User');
  await page.fill('input[name="email"]', 'draft@example.com');
  
  // Navigate away
  await page.goto('/en');
  
  // Return to form
  await page.goto('/en/apply');
  
  // Verify draft resume prompt
  await expect(page.locator('text=Resume your progress?')).toBeVisible();
  
  // Resume draft
  await page.click('text=Resume');
  
  // Verify fields restored
  await expect(page.locator('input[name="name"]')).toHaveValue('Draft User');
  await expect(page.locator('input[name="email"]')).toHaveValue('draft@example.com');
});
```

**Test Execution**:
- Run on Chromium, Firefox, WebKit (Playwright browsers)
- Run on desktop (1280x720) and mobile (375x667) viewports
- Run in multiple locales (en, hi, ta)
- Run in CI on every pull request

### Visual Regression Testing

**Scope**: All components in design system

**Tools**: Storybook + Chromatic (or Percy)

**Approach**:
1. Create Storybook stories for every component with all variants
2. Capture baseline screenshots in light and dark themes
3. On code changes, capture new screenshots and compare
4. Flag visual differences for manual review
5. Approve intentional changes, reject regressions

**Story Structure**:
```typescript
// Button.stories.tsx
export default {
  title: 'Primitives/Button',
  component: Button,
  parameters: {
    theme: ['light', 'dark'], // Chromatic captures both
  },
};

export const AllVariants = () => (
  <div className="space-y-4">
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="tertiary">Tertiary</Button>
    <Button variant="destructive">Destructive</Button>
    <Button variant="primary" disabled>Disabled</Button>
    <Button variant="primary" loading>Loading</Button>
  </div>
);

export const AllSizes = () => (
  <div className="space-y-4">
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </div>
);
```

### Performance Testing

**Scope**: Bundle size, page load metrics, Core Web Vitals

**Tools**: Lighthouse CI, @next/bundle-analyzer, web-vitals library

**Metrics and Budgets**:

| Metric | Budget | Measurement |
|--------|--------|-------------|
| Initial JS (per route) | ≤150KB gzipped | Bundle analyzer |
| Lighthouse Performance | ≥80 | Lighthouse CI (mobile) |
| Lighthouse Accessibility | ≥95 | Lighthouse CI |
| LCP (Largest Contentful Paint) | ≤2.5s | Lighthouse, RUM |
| FID (First Input Delay) | ≤100ms | Lighthouse, RUM |
| CLS (Cumulative Layout Shift) | ≤0.1 | Lighthouse, RUM |
| TBT (Total Blocking Time) | ≤300ms | Lighthouse |

**CI Integration**:
```yaml
# .github/workflows/ci.yml
- name: Run Lighthouse CI
  uses: treosh/lighthouse-ci-action@v9
  with:
    urls: |
      http://localhost:3000/en
      http://localhost:3000/en/tasks
      http://localhost:3000/en/search
      http://localhost:3000/en/account
    budgetPath: ./lighthouserc.json
    uploadArtifacts: true
    
- name: Analyze Bundle Size
  run: npm run analyze
  
- name: Check Bundle Budget
  run: npm run check-bundle-size
```

**Bundle Budget Enforcement**:
- Fail build if any route exceeds 150KB initial JS
- Require explicit approval comment on PR to override budget
- Track bundle size trends over time

### Accessibility Testing

**Scope**: WCAG 2.2 Level AA compliance across all pages and components

**Tools**: axe-core (automated), VoiceOver (macOS), NVDA (Windows)

**Automated Testing**:
```typescript
// Every component test includes
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

it('has no accessibility violations', async () => {
  const { container } = render(<Component />);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});
```

**Manual Testing Checklist**:

**Keyboard Navigation**:
- [ ] Tab through all interactive elements
- [ ] Visible focus indicator on all elements
- [ ] Logical tab order
- [ ] Enter activates buttons and links
- [ ] Escape closes modals and dismisses overlays
- [ ] Arrow keys navigate lists, tabs, dropdowns

**Screen Reader Testing**:
- [ ] Page title announced on navigation
- [ ] Landmarks identified correctly (header, nav, main, footer)
- [ ] Headings create logical outline
- [ ] Form labels associated with inputs
- [ ] Error messages announced
- [ ] Loading states announced (aria-live)
- [ ] Button purposes clear from text or aria-label
- [ ] Images have alt text or are marked decorative

**Visual Accessibility**:
- [ ] All text meets contrast ratios (4.5:1 normal, 3:1 large)
- [ ] Color not sole indicator of information
- [ ] Focus indicators meet 2px ring, 2px offset minimum
- [ ] Touch targets ≥44px for mobile
- [ ] Content readable at 200% zoom (no horizontal scroll)
- [ ] Text readable at 400% text size

**Testing Procedures**:
1. Run automated axe-core tests on every component (unit tests)
2. Run Lighthouse accessibility audit on every page (CI)
3. Manual keyboard testing on new interactive components (PR review)
4. Manual screen reader testing on new page templates (VoiceOver + NVDA)
5. Manual zoom/reflow testing on responsive layouts (200%, 400%)
6. Color contrast verification on any token changes (automated script)

### Property-Based Testing

**Scope**: Only 2 areas identified as suitable for PBT

**Tools**: fast-check (JavaScript PBT library)

**Property 1: URL State Serialization Round-Trip**:
```typescript
// url-state.property.test.ts
import fc from 'fast-check';
import { serializeState, parseState } from './url-state';

test('URL state serialization round-trip preserves data', () => {
  fc.assert(
    fc.property(
      fc.record({
        filters: fc.record({
          category: fc.option(fc.string()),
          status: fc.option(fc.constantFrom('active', 'pending', 'completed')),
        }),
        sort: fc.record({
          field: fc.constantFrom('name', 'date', 'status'),
          order: fc.constantFrom('asc', 'desc'),
        }),
        page: fc.nat(100),
        pageSize: fc.constantFrom(10, 25, 50),
      }),
      (state) => {
        const searchParams = serializeState(state);
        const parsed = parseState(searchParams);
        expect(parsed).toEqual(state);
      }
    ),
    { numRuns: 100 }
  );
});
```

**Property 2: Sensitive Data Filtering**:
```typescript
// draft-persistence.property.test.ts
import fc from 'fast-check';
import { filterSensitiveFields } from './draft-persistence';

const sensitiveFieldNames = fc.constantFrom(
  'password',
  'passwordConfirm',
  'paymentCardNumber',
  'paymentCardCvv',
  'identityNumber',
  'ssn',
  'accountNumber'
);

const nonSensitiveFieldNames = fc.constantFrom(
  'name',
  'email',
  'phone',
  'address',
  'city',
  'state',
  'comments'
);

test('sensitive field filtering excludes all sensitive fields', () => {
  fc.assert(
    fc.property(
      fc.dictionary(
        fc.oneof(sensitiveFieldNames, nonSensitiveFieldNames),
        fc.anything()
      ),
      (formData) => {
        const filtered = filterSensitiveFields(formData);
        
        // Assert no sensitive fields in filtered result
        const filteredKeys = Object.keys(filtered);
        const hasSensitiveField = filteredKeys.some(key =>
          ['password', 'payment', 'identity', 'ssn', 'account'].some(pattern =>
            key.toLowerCase().includes(pattern)
          )
        );
        expect(hasSensitiveField).toBe(false);
        
        // Assert non-sensitive fields preserved
        Object.keys(formData).forEach(key => {
          const isSensitive = ['password', 'payment', 'identity', 'ssn', 'account']
            .some(pattern => key.toLowerCase().includes(pattern));
          if (!isSensitive) {
            expect(filtered[key]).toEqual(formData[key]);
          }
        });
      }
    ),
    { numRuns: 100 }
  );
});
```

**Configuration**: Minimum 100 iterations per property test due to randomization

### Test Organization

```
__tests__/
  unit/
    utils/
      contrast.test.ts
      locale.test.ts
      url-state.test.ts
    hooks/
      useFormPersistence.test.ts
  
  integration/
    middleware/
      locale-detection.test.ts
    auth/
      session-management.test.ts
    forms/
      draft-persistence.test.ts
  
  property/
    url-state.property.test.ts
    draft-persistence.property.test.ts

components/
  ui/
    Button.test.tsx
    Input.test.tsx
    Select.test.tsx
  
  patterns/
    Header.test.tsx
    MobileNav.test.tsx
    TrustIndicator.test.tsx

e2e/
  task-submission.spec.ts
  authentication.spec.ts
  language-switching.spec.ts
  search.spec.ts
```

### CI Pipeline Testing

```yaml
# .github/workflows/ci.yml
name: CI

on: [pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      # Type checking
      - name: Type Check
        run: npm run type-check
      
      # Linting
      - name: Lint
        run: npm run lint
      
      # Unit + Integration + Property tests
      - name: Run Tests
        run: npm run test:ci
      
      # Build tokens
      - name: Build Tokens
        run: npm run build-tokens
      
      # Build application
      - name: Build
        run: npm run build
      
      # Bundle analysis
      - name: Analyze Bundle
        run: npm run analyze
      
      # Check bundle budgets
      - name: Check Bundle Size
        run: npm run check-bundle-size
      
      # Lighthouse CI
      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v9
        with:
          urls: |
            http://localhost:3000/en
            http://localhost:3000/en/tasks
            http://localhost:3000/en/search
          budgetPath: ./lighthouserc.json
      
      # E2E tests
      - name: Run E2E Tests
        run: npm run test:e2e
      
      # Accessibility audit
      - name: Accessibility Audit
        run: npm run test:a11y
```

**Build Failure Conditions**:
- TypeScript errors
- ESLint errors
- Test failures (unit, integration, property, E2E)
- Accessibility violations (critical or serious)
- Bundle size budget exceeded
- Lighthouse scores below thresholds

