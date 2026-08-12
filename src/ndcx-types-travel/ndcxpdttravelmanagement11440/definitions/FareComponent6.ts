import { Parameters9 } from "./Parameters9";
import { Price8 } from "./Price8";
import { FareBasis8 } from "./FareBasis8";
import { FareRules5 } from "./FareRules5";
import { SegmentRefs5 } from "./SegmentRefs5";

/**
 * FareComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface FareComponent6 {
    /** Parameters */
    Parameters?: Parameters9;
    /** Price */
    Price?: Price8;
    /** FareBasis */
    FareBasis?: FareBasis8;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    TicketDesig?: string;
    /** FareRules */
    FareRules?: FareRules5;
    /** xs:token */
    PriceClassRef?: string;
    /** SegmentRefs[] */
    SegmentRefs?: Array<SegmentRefs5>;
}
