import { TstInformation } from "./TstInformation";

/**
 * pricingInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface PricingInformation {
    /** tstInformation */
    tstInformation?: TstInformation;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    fcmi?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    reportedFcmi?: string;
}
