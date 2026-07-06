// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    banner_image?: CosmicImage;
  };
}

export interface Ring extends CosmicObject {
  type: 'rings';
  metadata: {
    product_name?: string;
    description?: string;
    regular_price?: number;
    sale_price?: number;
    discount_label?: string;
    on_sale?: boolean;
    diamond_cut?: string;
    metal_options?: string;
    diamond_color_clarity?: string;
    product_image?: CosmicImage;
    gallery?: CosmicImage[];
    product_url?: string;
    category?: Category;
  };
}

export interface FAQ extends CosmicObject {
  type: 'faqs';
  metadata: {
    question?: string;
    answer?: string;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isRing(obj: CosmicObject): obj is Ring {
  return obj.type === 'rings';
}

export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}

export function isFAQ(obj: CosmicObject): obj is FAQ {
  return obj.type === 'faqs';
}