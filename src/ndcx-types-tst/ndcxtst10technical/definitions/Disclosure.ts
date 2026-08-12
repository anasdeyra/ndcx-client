import { FreeTextDetails } from "./FreeTextDetails";

/**
 * disclosure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface Disclosure {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: string;
}
