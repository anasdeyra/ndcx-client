import { CardFields } from "./CardFields";
import { Surcharge1 } from "./Surcharge1";

/**
 * PaymentCardMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaymentCardMetadata {
    /** xsd:string */
    CardCode?: string;
    /** xsd:string */
    CardName?: string;
    /** xsd:string */
    CardType?: string;
    /** CardFields */
    CardFields?: CardFields;
    /** IATA_CodeType|xsd:string|pattern */
    CardProductType?: string;
    /** Surcharge */
    Surcharge?: Surcharge1;
}
