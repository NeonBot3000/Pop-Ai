'use client';

export function Avatar({ 
  type, 
  size = 'md' 
}: { 
  type: 'VERA' | 'KAI'; 
  size?: 'sm' | 'md' | 'lg' 
}) {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-r from-violet-600 to-purple-500 flex items-center justify-center`}>
      <span className="text-white font-bold text-xl">
        {type === 'VERA' ? 'V' : 'K'}
      </span>
    </div>
  );
}