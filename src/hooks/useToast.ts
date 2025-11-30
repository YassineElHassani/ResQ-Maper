import { useCallback } from 'react';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

export const useToast = () => {
  const toast = useCallback((options: ToastOptions) => {
    // Simple console-based toast for now
    // In production, this would trigger a toast UI component
    const prefix = options.variant === 'destructive' ? '❌' : '✅';
    console.log(`${prefix} ${options.title}`);
    if (options.description) {
      console.log(`   ${options.description}`);
    }
    
    // You can enhance this with a proper toast library like sonner or react-hot-toast
    // For now, using browser alert for important notifications
    if (options.variant === 'destructive') {
      // Only show alert for errors
      alert(`${options.title}\n${options.description || ''}`);
    }
  }, []);

  return { toast };
};
