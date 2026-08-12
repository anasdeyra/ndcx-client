import { OriginIdentification } from "./OriginIdentification";

/**
 * sbrUserIdentificationOwn
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SbrUserIdentificationOwn {
    /** originIdentification */
    originIdentification?: OriginIdentification;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    originatorTypeCode?: string;
}
