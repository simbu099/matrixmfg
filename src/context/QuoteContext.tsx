import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import QuoteModal from '../components/QuoteModal';

interface QuoteContextValue {
  openQuote: (subject?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  openQuote: () => {},
});

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [subject, setSubject] = useState('quote');

  const openQuote = (nextSubject = 'quote') => {
    setSubject(nextSubject);
    setOpen(true);
  };

  return (
    <QuoteContext.Provider value={{ openQuote }}>
      {children}
      <QuoteModal
        open={open}
        defaultSubject={subject}
        onClose={() => setOpen(false)}
      />
    </QuoteContext.Provider>
  );
}

export function useQuote() {
  return useContext(QuoteContext);
}
