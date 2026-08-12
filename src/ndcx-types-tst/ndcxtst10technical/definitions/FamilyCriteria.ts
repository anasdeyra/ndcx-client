import { FareFamilyInfo } from "./FareFamilyInfo";
import { FareProductDetail } from "./FareProductDetail";
import { CorporateInfo } from "./CorporateInfo";
import { CabinProduct } from "./CabinProduct";
import { DateTimeDetails } from "./DateTimeDetails";
import { OtherCriteria } from "./OtherCriteria";

/**
 * familyCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FamilyCriteria {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    carrierId?: Array<string>;
    /** AlphaString_Length1To2|xs:string|minLength,maxLength */
    rdb?: Array<string>;
    /** fareFamilyInfo */
    fareFamilyInfo?: FareFamilyInfo;
    /** fareProductDetail[] */
    fareProductDetail?: Array<FareProductDetail>;
    /** corporateInfo[] */
    corporateInfo?: Array<CorporateInfo>;
    /** cabinProduct[] */
    cabinProduct?: Array<CabinProduct>;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    cabinProcessingIdentifier?: string;
    /** dateTimeDetails[] */
    dateTimeDetails?: Array<DateTimeDetails>;
    /** otherCriteria[] */
    otherCriteria?: Array<OtherCriteria>;
}
