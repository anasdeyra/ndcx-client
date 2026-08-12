import { DateTime8 } from "./DateTime8";
import { TimeZoneInfo } from "./TimeZoneInfo";

/**
 * localDateTime
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface LocalDateTime {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeMode?: string;
    /** dateTime */
    dateTime?: DateTime8;
    /** timeZoneInfo */
    timeZoneInfo?: TimeZoneInfo;
}
