import { CardFields4 } from "./CardFields4";
import { Surcharge18 } from "./Surcharge18";

/**
 * PaymentCardMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PaymentCardMetadata4 {
    /** xs:string */
    CardCode?: string;
    /** xs:string */
    CardName?: string;
    /** xs:string */
    CardType?: string;
    /** CardFields */
    CardFields?: CardFields4;
    /** IATA_CodeType|xs:string|pattern */
    CardProductType?: string;
    /** Surcharge */
    Surcharge?: Surcharge18;
}
