import axios from 'axios';
import { getAuthParams, links } from '../configs/autentication';


export async function getCharacters(name?: string, offset: number = 0) {
	try {
		const auth = getAuthParams();
		let url = `${links().BASE_URL}/characters?limit=20&offset=${offset}&${auth}`;

		if (name) {
			url += `&nameStartsWith=${name}`;
		}

		const response = await axios.get(url);
		console.log('response: ', response)
		return response.data.data;
	} catch (error) {
		console.error('Erro ao buscar personagens:', error);
		throw error;
	}
}

export async function getCharacterDetails(characterId: number) {
	try {
		const auth = getAuthParams();
		const url = `${links().BASE_URL}/characters/${characterId}?${auth}`;
		const response = await axios.get(url);
		return response.data.data.results[0]; 
	} catch (error) {
		console.error('Erro ao buscar detalhes do personagem:', error);
		throw error;
	}
}

export async function getThumbnailComic(resourceURI:string){
	try {
		const auth = getAuthParams();
		const url = `${resourceURI}?${auth}`;
		const response = await axios.get(url);
		return response; 
	} catch (error) {
		console.error('Erro ao buscar detalhes do personagem:', error);
		throw error;
	}
}