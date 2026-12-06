/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

import type { Product } from './data/mockData';

declare global {
  interface Window {
    __NISMARA_PRODUCTS__?: Product[];
  }
}
