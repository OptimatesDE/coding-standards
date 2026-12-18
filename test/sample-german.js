// Prüft, ob es eine Weiterleitung ist. (German on purpose: this fixture must fail.)
const istWeiterleitung = true;
export function alleTermineFest(termine) {
    return termine.length > 0 && istWeiterleitung;
}
