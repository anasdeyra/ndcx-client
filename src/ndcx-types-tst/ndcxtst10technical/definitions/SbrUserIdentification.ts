import { OriginIdentification3 } from "./OriginIdentification3";

/**
 * sbrUserIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SbrUserIdentification {
    /** originIdentification */
    originIdentification?: OriginIdentification3;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    originatorTypeCode?: string;
}
