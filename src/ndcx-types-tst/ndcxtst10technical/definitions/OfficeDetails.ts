import { OriginIdentification6 } from "./OriginIdentification6";

/**
 * officeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface OfficeDetails {
    /** originIdentification */
    originIdentification?: OriginIdentification6;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    originatorTypeCode?: string;
}
