import { redirect } from 'next/navigation';

export default function RootPage() {
  // Redirect to login page immediately when visiting root
  redirect('/login');
}
