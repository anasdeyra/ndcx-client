import { CardFields2 } from "./CardFields2";
import { Surcharge13 } from "./Surcharge13";

/**
 * PaymentCardMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PaymentCardMetadata2 {
    /** xs:string */
    CardCode?: string;
    /** xs:string */
    CardName?: string;
    /** xs:string */
    CardType?: string;
    /** CardFields */
    CardFields?: CardFields2;
    /** IATA_CodeType|xs:string|pattern */
    CardProductType?: string;
    /** Surcharge */
    Surcharge?: Surcharge13;
}
