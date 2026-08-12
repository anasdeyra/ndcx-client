import { PaxJourney5 } from "./PaxJourney5";

/** OriginDest */
export interface OriginDest6 {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    OriginStationCode?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    DestStationCode?: string;
    /** PaxJourney */
    PaxJourney?: PaxJourney5;
}
