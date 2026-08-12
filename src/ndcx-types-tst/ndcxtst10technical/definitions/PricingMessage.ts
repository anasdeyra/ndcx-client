import { FreeTextQualification } from "./FreeTextQualification";

/**
 * pricingMessage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface PricingMessage {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification;
    /** AlphaNumericString_Length1To500|xs:string|minLength,maxLength */
    description?: Array<string>;
}
