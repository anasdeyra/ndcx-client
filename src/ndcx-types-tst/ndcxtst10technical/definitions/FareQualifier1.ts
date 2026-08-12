import { FareDetails6 } from "./FareDetails6";
import { FareBasisDetails2 } from "./FareBasisDetails2";
import { ZapOffDetails } from "./ZapOffDetails";

/**
 * fareQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FareQualifier1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    movementType?: string;
    /** fareDetails */
    fareDetails?: FareDetails6;
    /** fareBasisDetails */
    fareBasisDetails?: FareBasisDetails2;
    /** zapOffDetails */
    zapOffDetails?: ZapOffDetails;
}
