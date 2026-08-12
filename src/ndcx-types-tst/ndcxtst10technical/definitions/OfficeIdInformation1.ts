import { OfficeIdentification1 } from "./OfficeIdentification1";

/**
 * officeIdInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface OfficeIdInformation1 {
    /** officeIdentification */
    officeIdentification?: OfficeIdentification1;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    officeType?: string;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    officeCode?: string;
}
