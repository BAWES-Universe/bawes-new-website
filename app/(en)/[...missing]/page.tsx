import { notFound } from 'next/navigation'

/* Each language has its own root layout, so an unknown address needs a page inside this one to get the menu and footer. */
export default function Missing() {
  notFound()
}
