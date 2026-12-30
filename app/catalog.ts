export type Group = { id: string; name: string; hidden: boolean };
export type Design = {
  id: string;
  code: string;
  title: string;
  category: string;
  garment: string;
  alt: string;
  colours: string;
  pattern: string;
  combination: string;
  video: boolean;
  hidden: boolean;
  width: number;
  height: number;
  temporary: boolean;
  src: string;
};
export type Catalog = {
  categories: Group[];
  types: Group[];
  designs: Design[];
};
