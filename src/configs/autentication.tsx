import md5 from "md5";

const PUBLIC_KEY = '5d693ea596b33e90cd3fc0f7a669c677';
const PRIVATE_KEY = '9b2adde4638ef20ae6bcda4b7f9a1c658edc82ba';
const BASE_URL = 'https://gateway.marvel.com/v1/public';


export function getAuthParams() {
	const ts = new Date().getTime();
	const hash = md5(ts + PRIVATE_KEY + PUBLIC_KEY);
	return `ts=${ts}&apikey=${PUBLIC_KEY}&hash=${hash}`;
}

export function links(){
  return { BASE_URL }
}