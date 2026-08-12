import { Parameters7 } from "./Parameters7";
import { Price6 } from "./Price6";
import { FareBasis5 } from "./FareBasis5";
import { FareRules3 } from "./FareRules3";
import { SegmentRefs3 } from "./SegmentRefs3";

/**
 * FareComponent
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface FareComponent4 {
    /** Parameters */
    Parameters?: Parameters7;
    /** Price */
    Price?: Price6;
    /** FareBasis */
    FareBasis?: FareBasis5;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    TicketDesig?: string;
    /** FareRules */
    FareRules?: FareRules3;
    /** xs:token */
    PriceClassRef?: string;
    /** SegmentRefs[] */
    SegmentRefs?: Array<SegmentRefs3>;
}
