import { OriginIdentification5 } from "./OriginIdentification5";

/**
 * creatorDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface CreatorDetails {
    /** originIdentification */
    originIdentification?: OriginIdentification5;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    originatorTypeCode?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    originator?: string;
}
