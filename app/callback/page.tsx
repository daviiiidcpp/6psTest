'use client';
import { useHandleSignInCallback } from '@logto/react';
import { useRouter } from 'next/navigation';

export default function Callback ()
 {
    const router = useRouter();
  const { isLoading } = useHandleSignInCallback(() => {
    router.replace('/');

    
 });

  // When it's working in progress
  if (isLoading) {
    return <div>Redirecting...</div>;
  }

  return null;
};