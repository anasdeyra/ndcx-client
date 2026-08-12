import { BeginDateTime4 } from "./BeginDateTime4";
import { Frequency1 } from "./Frequency1";

/**
 * openingHours
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OpeningHours {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeMode?: string;
    /** beginDateTime */
    beginDateTime?: BeginDateTime4;
    /** endDateTime */
    endDateTime?: BeginDateTime4;
    /** frequency */
    frequency?: Frequency1;
}
