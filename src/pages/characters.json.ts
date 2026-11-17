import datos from '../data/characters.json';

export function GET() {
	return new Response(JSON.stringify(datos), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
}
