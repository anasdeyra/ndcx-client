import { FeeInformation1 } from "./FeeInformation1";

/**
 * feeInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FeeInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    feeIdentification?: string;
    /** feeInformation */
    feeInformation?: FeeInformation1;
}
