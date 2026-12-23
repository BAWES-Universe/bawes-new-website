import { alternatesFor } from '@/lib/alternates'
import { SOCIAL_IMAGE } from '@/lib/site'
import type { Metadata } from 'next'
import OidcAuthPageContent from './OidcAuthContent'

export const metadata: Metadata = {
  alternates: alternatesFor('/features/oidc-auth'),
  title: 'OIDC Authentication',
  description: 'OpenID Connect authentication. Connect your existing SSO: Google, Microsoft, or custom OIDC providers. GitHub and other social logins work through an identity server such as Keycloak or Authentik.',
  openGraph: {
    title: 'OIDC Authentication',
    description: 'OpenID Connect authentication. Connect your existing SSO: Google, Microsoft, or custom OIDC providers. GitHub and other social logins work through an identity server such as Keycloak or Authentik.',
    type: 'website',
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    title: 'OIDC Authentication',
    description: 'OpenID Connect authentication. Connect your existing SSO: Google, Microsoft, or custom OIDC providers. GitHub and other social logins work through an identity server such as Keycloak or Authentik.',
    card: 'summary_large_image',
    images: [SOCIAL_IMAGE],
  },
}

export default function OidcAuthPage() {
  return <OidcAuthPageContent />
}
