import { useEffect, useState } from 'react';
import { getCharacters } from '../services/marvelAPI'
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import { Grid, Box, TextField } from '@mui/material';
import type { Character } from '../types/character';
import { CardChar } from './card-character';
import { DetailsModal } from './detail-character';

export function CharacterList() {
	const [characters, setCharacters] = useState<[]>([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [offset, setOffSet] = useState(0);
	const limit = 20
	const [page, setPage] = useState(1);
	const [count, setCount] = useState(0);
	const [nameSearched, setNameSearched] = useState('');
	const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
	const [openModal, setOpenModal] = useState(false);

	const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
		setPage(value);
		if (value == 1) {
			setOffSet(0)
		} else {
			setOffSet((value - 1) * limit)
		}
	};

	const handleOpenModal = (character: Character) => {
		setSelectedCharacter(character);
		setOpenModal(true);
	};

	const handleCloseModal = () => {
		setOpenModal(false);
		setSelectedCharacter(null); // Limpa o estado do personagem
	};

	const handleNameChange = (event:any) => {
    setNameSearched(event.target.value);
  };

	useEffect(() => {
		async function fetchCharacters() {
			setLoading(true);
			try {
				const infos = await getCharacters(nameSearched, offset);
				const data = infos.results;
				setCharacters(data);
				setCount(Math.ceil(infos.total / limit))
				console.log('dados: ', data)
				setError(null);
			} catch (err: any) {
				console.log('erro>', err)
				setError(err.message);
			} finally {
				setLoading(false);
			}
		}
		fetchCharacters();
	}, [nameSearched, offset]);

	if (loading) return <div>Carregando...</div>;
	if (error) return <div>Erro: {error}</div>;

	return (
		<>
			<div>
				<Grid container spacing={2} sx={{ mb: 2, bgcolor:'white', alignItems:'center', padding:1, borderRadius:1 }}>
					<Grid
						size={{ xs: 12, sm: 12, md: 8, lg: 9 }}
						key={'pagination_key'}>
						<Stack>
							<Pagination count={count} page={page} onChange={handleChange} />
						</Stack>
					</Grid>
					<Grid size={{ xs: 12, sm: 12, md: 4, lg: 3 }} key={'search_key'}>
						<TextField id="nameChar" label="Nome" variant="outlined" value={nameSearched} onChange={handleNameChange} />
					</Grid>
				</Grid>

				<Box sx={{ flexGrow: 1 }}>
					<Grid container spacing={2}>
						{characters.map((character: Character) => (
							<Grid
								size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
								key={character.id}>
								<CardChar character={character} onClick={() => { handleOpenModal(character) }} />
							</Grid>
						))}
					</Grid>
				</Box>

				<DetailsModal
					open={openModal}
					onClose={handleCloseModal}
					character={selectedCharacter!}
				/>
			</div>
		</>
	);
}