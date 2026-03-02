import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Mypage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/membership/dashboard');
  }, [router]);

  return null;
}
