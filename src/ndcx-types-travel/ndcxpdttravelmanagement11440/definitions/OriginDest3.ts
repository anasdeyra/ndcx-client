import { OriginDestId } from "./OriginDestId";
import { PaxJourney3 } from "./PaxJourney3";

/**
 * OriginDest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface OriginDest3 {
    /** OriginDestID */
    OriginDestID?: OriginDestId;
    /** IATA_LocationCodeType|xs:string */
    OriginCode?: string;
    /** IATA_LocationCodeType|xs:string */
    DestCode?: string;
    /** PaxJourney[] */
    PaxJourney?: Array<PaxJourney3>;
}
