export type CityId = "florence" | "rome";

export interface CityInformation
{
    id: CityId;
    label: string;
    period: string;
    subtitle: string;
    model: string;
}

export const cities: Record<CityId, CityInformation> =
{
    florence:
    {
        id: "florence",
        label: "Florencia",
        period: "Quattrocento",
        subtitle: "Comercio, banca, república y mecenazgo de los Médici",
        model: `${import.meta.env.BASE_URL}models/florence/florence_city.glb`
    },
    rome:
    {
        id: "rome",
        label: "Roma",
        period: "Cinquecento",
        subtitle: "El papado y la recuperación de la importancia de Roma",
        model: `${import.meta.env.BASE_URL}models/rome/rome_city.glb`
    }
};
