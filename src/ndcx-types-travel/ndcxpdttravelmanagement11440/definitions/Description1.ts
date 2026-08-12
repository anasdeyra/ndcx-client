import { Media2 } from "./Media2";

/**
 * Description
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Description1 {
    /** DescriptionSimpleType|xsd:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    MarkupStyle?: string;
    /** xsd:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media2>;
}
