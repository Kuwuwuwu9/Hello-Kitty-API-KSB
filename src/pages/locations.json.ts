import datos from '../data/locations.json';

export function GET() {
	return new Response(JSON.stringify(datos), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
}
