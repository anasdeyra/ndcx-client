import { Media1 } from "./Media1";

/**
 * Description
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Description {
    /** DescriptionSimpleType|xsd:string|minLength */
    Text?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    MarkupStyle?: string;
    /** xsd:string */
    Link?: string;
    /** Media[] */
    Media?: Array<Media1>;
    /** xsd:token */
    OriginDestinationReference?: string;
}
