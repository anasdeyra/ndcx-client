import { CardFields5 } from "./CardFields5";
import { Surcharge21 } from "./Surcharge21";

/**
 * PaymentCardMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PaymentCardMetadata5 {
    /** xs:string */
    CardCode?: string;
    /** xs:string */
    CardName?: string;
    /** xs:string */
    CardType?: string;
    /** CardFields */
    CardFields?: CardFields5;
    /** IATA_CodeType|xs:string|pattern */
    CardProductType?: string;
    /** Surcharge */
    Surcharge?: Surcharge21;
}
