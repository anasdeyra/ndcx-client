import { Parameters3 } from "./Parameters3";
import { Price3 } from "./Price3";
import { FareBasis3 } from "./FareBasis3";
import { FareRules1 } from "./FareRules1";
import { SegmentRefs1 } from "./SegmentRefs1";

/**
 * FareComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface FareComponent2 {
    /** Parameters */
    Parameters?: Parameters3;
    /** Price */
    Price?: Price3;
    /** FareBasis */
    FareBasis?: FareBasis3;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    TicketDesig?: string;
    /** FareRules */
    FareRules?: FareRules1;
    /** xs:token */
    PriceClassRef?: string;
    /** SegmentRefs[] */
    SegmentRefs?: Array<SegmentRefs1>;
}
