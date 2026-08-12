import { Company1 } from "./Company1";
import { Account1 } from "./Account1";

/**
 * frequentTravellerVerification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface FrequentTravellerVerification {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    actionRequest?: string;
    /** company */
    company?: Company1;
    /** account */
    account?: Account1;
}
