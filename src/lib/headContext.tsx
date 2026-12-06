import { createContext, useContext } from 'react';

/** Head tags for one page, collected during server rendering. */
export interface HeadData {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: string;
  ogImage: string;
  ogLocale: string;
  jsonLd: string;
}

export interface HeadCollector {
  data?: HeadData;
}

export const HeadContext = createContext<HeadCollector | null>(null);

export const useHeadCollector = () => useContext(HeadContext);
