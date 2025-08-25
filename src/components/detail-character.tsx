import { Box, CardContent, CardMedia, Link, Modal, Typography } from "@mui/material";
import { useEffect } from "react";
import { useState } from "react";
import type { Character } from "../types/character";
import { getThumbnailComic } from "../services/marvelAPI";

interface ChildModalProps {
  character: Character;
  open: boolean;
  onClose: () => void;
}

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  borderRadius: '5px',
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
  height: {
    xs: '80%',
    sm: '80%',
    md: '80%',
    lg: '80%',
  },
  width: {
    xs: '90%',
    sm: '70%',
    md: '50%',
    lg: '40%',
  }
};

export function DetailsModal({ character, open, onClose }: ChildModalProps) {
  const [comicsData, setComicsData] = useState<Array<any>>([]);

  useEffect(() => {
    async function fetchComicDetails() {
      if (character && character.comics.items.length) {
        try {
          const promises = character.comics.items.map(async (comic) => {
            const response = await getThumbnailComic(comic.resourceURI);
            const comicInfo = response.data.data.results[0];

            console.log('comicInfo ', comicInfo.urls[0].url)

            return {
              url: comicInfo.urls[0].url,
              title: comicInfo.title,
              thumbnailUrl: `${comicInfo.thumbnail.path}.${comicInfo.thumbnail.extension}`,
            };
          });

          const results = await Promise.allSettled(promises);
          const fetchedComics = results.filter(result => result.status === 'fulfilled').map(result => {
            const comicInfo = (result as PromiseFulfilledResult<any>).value;
            return {
              url:comicInfo.url,
              title: comicInfo.title,
              thumbnailUrl: comicInfo.thumbnailUrl
            };
          });

          setComicsData(fetchedComics);

        } catch (error) {
          console.error('Erro ao buscar dados da HQ:', error);
          setComicsData([]);
        }
      } else {
        setComicsData([]); 
      }
    }
    fetchComicDetails();
  }, [character]);

  if (!character) {
    return null;
  }

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <CardMedia
          component="img"
          sx={{
            pb: 1,
            width: '100%',
            height: '70%',
            objectFit: 'cover',
          }}
          image={`${character.thumbnail.path}.${character.thumbnail.extension}`}
          alt={character.description}
        />
        <CardContent sx={{ maxHeight: '30%', overflowY: 'auto' }}>
          <Typography variant="h5" component="div">
            {character.name}
          </Typography>
          <Typography variant="body2" component="p">
            {character.description || 'Não há descrição cadastrada'}
          </Typography>
          <Typography variant="h6" component="p" sx={{ mt: 2 }}>
            {character.comics.items.length > 0 ? (<> HQ's relacionadas: </>) : (
              <> Não há HQ's relacionados com esse personagem </>)}
          </Typography>

          <Box sx={{ mt: 2 }}>
            {comicsData.map((comic, index) => (
              <Box
                key={`${comic.title}_${index}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  mb: 2, 
                  borderBottom: '1px solid #eee', 
                  pb: 1,
                }}>

                <Box sx={{ flexGrow: 1, pr: 2 }}>
                  <Typography variant="body1">
                    <a href={comic.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'inherit' }}>
                      {comic.title}
                    </a>
                  </Typography>
                </Box>

                <Box sx={{ flexShrink: 0, width: 60, height: 90 }}>
                  <Link href={comic.url}>
                    <img
                      src={comic.thumbnailUrl}
                      alt={comic.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        borderRadius: '4px',
                      }}
                    />
                  </Link>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Box>
    </Modal>
  );
}