import { Parameters8 } from "./Parameters8";
import { Price7 } from "./Price7";
import { FareBasis6 } from "./FareBasis6";
import { FareRules4 } from "./FareRules4";
import { SegmentRefs4 } from "./SegmentRefs4";

/**
 * FareComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FareComponent5 {
    /** Parameters */
    Parameters?: Parameters8;
    /** Price */
    Price?: Price7;
    /** FareBasis */
    FareBasis?: FareBasis6;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    TicketDesig?: string;
    /** FareRules */
    FareRules?: FareRules4;
    /** xs:token */
    PriceClassRef?: string;
    /** SegmentRefs[] */
    SegmentRefs?: Array<SegmentRefs4>;
}
