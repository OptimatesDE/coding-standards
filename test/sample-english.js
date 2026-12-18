// Without an own due date the project deadline counts.
const isRedirect = true;
export function allDatesFixed(dates) {
    const label = 'Termin wählen';
    return dates.length > 0 && isRedirect ? label : `Kein Termin für ${dates.length} Einträge`;
}
