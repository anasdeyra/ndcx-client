import { CardFields3 } from "./CardFields3";
import { Surcharge16 } from "./Surcharge16";

/**
 * PaymentCardMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PaymentCardMetadata3 {
    /** xs:string */
    CardCode?: string;
    /** xs:string */
    CardName?: string;
    /** xs:string */
    CardType?: string;
    /** CardFields */
    CardFields?: CardFields3;
    /** IATA_CodeType|xs:string|pattern */
    CardProductType?: string;
    /** Surcharge */
    Surcharge?: Surcharge16;
}
