import Link from 'next/link';
import Image from 'next/image';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image 
        src="/images/logo/mx_logo.jpg" 
        alt="沐睎科技Logo" 
        width={40} 
        height={40} 
        className="rounded-lg object-contain"
      />
      <span className="font-bold text-xl text-foreground">杭州沐睎网络科技</span>
    </Link>
  );
}