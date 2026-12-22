export type Review = {
  id: number;
  coursId: number;
  author: string;
  // Note de 1 à 5. 
  rating: number;
  comment: string;
  createdAt: Date;
};
//les avis des cours