import { DescriptionInfo } from "./DescriptionInfo";

/**
 * catInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CatInfo {
    /** descriptionInfo */
    descriptionInfo?: DescriptionInfo;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    processIndicator?: string;
}
