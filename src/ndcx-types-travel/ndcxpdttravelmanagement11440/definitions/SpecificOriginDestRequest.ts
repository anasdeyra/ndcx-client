import { PaxJourney1 } from "./PaxJourney1";

/** SpecificOriginDestRequest */
export interface SpecificOriginDestRequest {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    OriginStationCode?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    DestStationCode?: string;
    /** PaxJourney */
    PaxJourney?: PaxJourney1;
}
