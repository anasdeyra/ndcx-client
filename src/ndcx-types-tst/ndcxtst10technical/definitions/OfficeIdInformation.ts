import { OfficeIdentification } from "./OfficeIdentification";

/**
 * officeIdInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface OfficeIdInformation {
    /** officeIdentification */
    officeIdentification?: OfficeIdentification;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    officeType?: string;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    officeCode?: string;
}
