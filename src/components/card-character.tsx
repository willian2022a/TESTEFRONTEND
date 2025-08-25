import { Card, CardActionArea, CardContent, CardMedia } from "@mui/material";
import type { Character } from "../types/character";

export function CardChar({ character, onClick }: { character: Character, onClick: () => void }){
  return (
    <>
      <Card sx={{ height:'55dvh' }} onClick={onClick}>
        <CardActionArea sx={{ height:'100%', paddingBottom:'1vw'}}>
          <CardMedia
            component="img"
            sx={{
              padding:1,
              width: '100%',
              height: '80%',
              objectFit: 'contain',
            }}
            image={`${character.thumbnail.path}.${character.thumbnail.extension}`}
            alt={character.description}
          />
          <CardContent>
            {character.name}
          </CardContent>
        </CardActionArea>
      </Card>
    </>
  )
}