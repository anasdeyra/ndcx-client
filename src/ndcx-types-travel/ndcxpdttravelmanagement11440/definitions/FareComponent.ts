import { Parameters } from "./Parameters";
import { Price } from "./Price";
import { FareBasis } from "./FareBasis";
import { FareRules } from "./FareRules";
import { SegmentRefs } from "./SegmentRefs";

/**
 * FareComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FareComponent {
    /** Parameters */
    Parameters?: Parameters;
    /** Price */
    Price?: Price;
    /** FareBasis */
    FareBasis?: FareBasis;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    TicketDesig?: string;
    /** FareRules */
    FareRules?: FareRules;
    /** xsd:token */
    PriceClassRef?: string;
    /** SegmentRefs[] */
    SegmentRefs?: Array<SegmentRefs>;
}
