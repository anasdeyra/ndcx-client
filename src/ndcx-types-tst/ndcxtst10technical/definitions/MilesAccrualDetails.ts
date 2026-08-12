import { Program1 } from "./Program1";
import { AccrualType1 } from "./AccrualType1";

/**
 * milesAccrualDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface MilesAccrualDetails {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    paxFareNum?: Array<string>;
    /** program */
    program?: Program1;
    /** tierLevel[] */
    tierLevel?: Array<Program1>;
    /** accrualType[] */
    accrualType?: Array<AccrualType1>;
}
