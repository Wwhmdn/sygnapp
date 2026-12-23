export type Review = {
  id: number;
  coursId: number;
  userId: string;
  user: { name: string };
  // Note de 1 à 5. 
  rating: number;
  comment: string;
  createdAt: Date;
};
//les avis des cours