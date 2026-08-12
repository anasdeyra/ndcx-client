import { CardFields1 } from "./CardFields1";
import { Surcharge10 } from "./Surcharge10";

/**
 * PaymentCardMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaymentCardMetadata1 {
    /** xs:string */
    CardCode?: string;
    /** xs:string */
    CardName?: string;
    /** xs:string */
    CardType?: string;
    /** CardFields */
    CardFields?: CardFields1;
    /** IATA_CodeType|xs:string|pattern */
    CardProductType?: string;
    /** Surcharge */
    Surcharge?: Surcharge10;
}
