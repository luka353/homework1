export async function fetchAndLog(url) {
try {
const res = await fetch(url);
if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
const data = await res.json();
console.log('Fetched data from', url, ':', data);
return data;
} catch (err) {
console.error('Fetch error for', url, err);
throw err;
}
}