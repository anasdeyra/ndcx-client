import { Parameters6 } from "./Parameters6";
import { Price5 } from "./Price5";
import { FareBasis4 } from "./FareBasis4";
import { FareRules2 } from "./FareRules2";
import { SegmentRefs2 } from "./SegmentRefs2";

/**
 * FareComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface FareComponent3 {
    /** Parameters */
    Parameters?: Parameters6;
    /** Price */
    Price?: Price5;
    /** FareBasis */
    FareBasis?: FareBasis4;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    TicketDesig?: string;
    /** FareRules */
    FareRules?: FareRules2;
    /** xs:token */
    PriceClassRef?: string;
    /** SegmentRefs[] */
    SegmentRefs?: Array<SegmentRefs2>;
}
