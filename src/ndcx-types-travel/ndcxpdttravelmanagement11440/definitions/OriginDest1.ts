import { PaxJourney } from "./PaxJourney";

/** OriginDest */
export interface OriginDest1 {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    OriginStationCode?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    DestStationCode?: string;
    /** PaxJourney */
    PaxJourney?: PaxJourney;
}
