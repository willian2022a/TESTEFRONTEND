
export interface Character {
  id: number;
  name: string;
  description: string;
  thumbnail: {
    path: string;
    extension: string;
  };
  comics:{
    items:Array<{ name:string, resourceURI:string }>
  }
}