export async function fetchNextHoliday(countryCode) {
  const res = await fetch(`https://date.nager.at/api/v3/NextPublicHolidays/${countryCode}`);
  if (!res.ok) throw new Error('Chyba při načítání');
  const data = await res.json();
  if (!data || data.length === 0) throw new Error('Žádné svátky');
  return data[0];
}